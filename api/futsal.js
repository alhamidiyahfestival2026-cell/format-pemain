// API publik (HANYA BACA) untuk halaman klasemen futsal.
// Menghitung skor, pencetak gol, WO, dan gol bunuh diri dari tabel log_pertandingan
// dengan cara yang sama seperti halaman admin, lalu mengirim ringkasannya sebagai JSON.
// Tidak butuh PIN. Yang dikirim hanya nama pemain, nomor, gol, dan kartu (tanpa data official).
const { sb, configured } = require("../lib/supabase");

// "13 Des SGH 09.30 - Tim A vs Tim B"  atau (hari Sabtu, tanpa tanggal)  "SGH 09.00 - Tim A vs Tim B"
const LAGA = /^(?:(\d{1,2} [A-Za-z]{3}) )?(SGH|WTC) (\d{2}\.\d{2}) - (.+?) vs (.+)$/;

// Supabase membatasi 1000 baris per permintaan, jadi diambil bertahap.
async function semuaBaris(path) {
  const hasil = [];
  for (let dari = 0; dari < 50000; dari += 1000) {
    const bagian = await sb(path + "&limit=1000&offset=" + dari);
    hasil.push(...bagian);
    if (bagian.length < 1000) break;
  }
  return hasil;
}

function susunHasil(log) {
  const peta = new Map();

  log.forEach(l => {
    const mentah = String(l.laga || "").trim();
    const wo = mentah.startsWith("WO|");
    const pn = mentah.startsWith("PEN|");   // pemenang adu penalti (disimpan seperti WO)
    const nama = wo ? mentah.slice(3).trim() : pn ? mentah.slice(4).trim() : mentah;
    const p = LAGA.exec(nama);
    if (!p) return;

    let e = peta.get(nama);
    if (!e) {
      e = { laga: nama, hari: p[1] || "12 Des", jam: p[3], a: p[4].trim(), b: p[5].trim(), wo: {}, pen: {}, t: {} };
      peta.set(nama, e);
    }

    // WO disimpan sebagai "gol bunuh diri" 3 milik tim yang WO (bisa dibatalkan dengan nilai minus)
    if (wo) { e.wo[l.tim] = (e.wo[l.tim] || 0) + (Number(l.bundir) || 0); return; }
    if (pn) { e.pen[l.tim] = (e.pen[l.tim] || 0) + (Number(l.bundir) || 0); return; }
    if (l.tim !== e.a && l.tim !== e.b) return;

    const t = e.t[l.tim] || (e.t[l.tim] = { gol: 0, bundir: 0, pemain: new Map() });
    t.gol += Number(l.gol) || 0;
    t.bundir += Number(l.bundir) || 0;
    if (l.nomor !== null && l.nomor !== undefined && l.nama) {
      const k = l.nomor + "|" + String(l.nama).toLowerCase();
      const x = t.pemain.get(k) || { nama: l.nama, nomor: l.nomor, gol: 0 };
      x.gol += Number(l.gol) || 0;
      t.pemain.set(k, x);
    }
  });

  const kosong = { gol: 0, bundir: 0, pemain: new Map() };
  const daftar = (t) => [...t.pemain.values()]
    .filter(x => x.gol > 0)
    .sort((x, y) => y.gol - x.gol || String(x.nama).localeCompare(String(y.nama)))
    .map(x => [x.nama, x.gol, x.nomor]);

  const hasil = [];
  peta.forEach(e => {
    const woTim = Object.keys(e.wo).find(k => e.wo[k] > 0) || null;
    if (!woTim && !Object.keys(e.t).length) return; // WO yang sudah dibatalkan, tidak ada data lain

    const A = e.t[e.a] || kosong;
    const B = e.t[e.b] || kosong;
    let skorA = Math.max(0, A.gol) + Math.max(0, B.bundir);
    let skorB = Math.max(0, B.gol) + Math.max(0, A.bundir);
    if (woTim) { skorA = woTim === e.a ? 0 : 3; skorB = woTim === e.b ? 0 : 3; }

    hasil.push({
      laga: e.laga, hari: e.hari, jam: e.jam, a: e.a, b: e.b,
      sa: skorA, sb: skorB, wo: woTim,
      pen: Object.keys(e.pen).find(k => e.pen[k] > 0) || null,   // pemenang adu penalti (kalau skor seri)
      ga: woTim ? [] : daftar(A), gb: woTim ? [] : daftar(B),
      oga: woTim ? 0 : Math.max(0, B.bundir),   // gol bunuh diri lawan yang masuk ke tim a
      ogb: woTim ? 0 : Math.max(0, A.bundir)    // gol bunuh diri lawan yang masuk ke tim b
    });
  });
  return hasil;
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({ ok: false, error: "Method not allowed" });
  if (!configured()) return res.status(200).json({ ok: false, error: "Database belum disambungkan." });

  try {
    const [log, pemain] = await Promise.all([
      semuaBaris("/log_pertandingan?select=laga,tim,nomor,nama,gol,bundir&order=id.asc"),
      semuaBaris("/pemain?select=tim,nama,nomor,gol,kuning,merah&order=tim.asc,nomor.asc,id.asc")
    ]);

    // Simpan sebentar di cache Vercel supaya database tidak dibanjiri saat banyak orang membuka halaman
    res.setHeader("Cache-Control", "public, s-maxage=15, stale-while-revalidate=45");
    return res.status(200).json({
      ok: true,
      diperbarui: new Date().toISOString(),
      hasil: susunHasil(log),
      pemain
    });
  } catch (err) {
    return res.status(200).json({ ok: false, error: "Gagal membaca database." });
  }
};
