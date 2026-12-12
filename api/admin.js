// API halaman admin: cek PIN, ambil data pemain, catat hasil pertandingan.
const crypto = require("crypto");
const { sb, configured } = require("../lib/supabase");

function samaPersis(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

const ambil = () =>
  sb("/pemain?select=id,tim,nomor,nama,status,gol,kuning,merah&order=tim.asc,nomor.asc,id.asc");

// Log per pertandingan (satu baris = satu pemain di satu laga). Dipakai untuk rincian per laga
// dan tanda "sudah dicatat" di halaman admin.
async function ambilLog() {
  try {
    return await sb("/log_pertandingan?select=waktu,laga,tim,nomor,nama,gol,kuning,merah,bundir&order=waktu.asc,id.asc&limit=5000");
  } catch {
    return [];
  }
}

async function semuaData() {
  const log = await ambilLog();
  return {
    pemain: await ambil(),
    tercatat: [...new Set(log.map(x => x.laga).filter(Boolean))],
    log
  };
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });
  if (!process.env.ADMIN_PIN || !configured()) {
    return res.status(200).json({ ok: false, error: "ADMIN_PIN / database belum diatur di Vercel." });
  }

  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};

  if (!b.pin || !samaPersis(b.pin, process.env.ADMIN_PIN)) {
    return res.status(200).json({ ok: false, error: "PIN salah." });
  }

  try {
    if (b.aksi === "ambil") {
      return res.status(200).json({ ok: true, ...(await semuaData()) });
    }

    if (b.aksi === "catat") {
      const laga = String(b.laga || "").trim().slice(0, 80);
      // Format baru: hasil = [{tim, catatan}, {tim, catatan}] (dua tim dalam satu pertandingan)
      const masuk = Array.isArray(b.hasil) ? b.hasil : [{ tim: b.tim, catatan: b.catatan }];

      const data = [];
      for (const h of masuk) {
        const tim = String((h && h.tim) || "").trim();
        const catatan = Array.isArray(h && h.catatan) ? h.catatan : [];
        if (!tim) return res.status(200).json({ ok: false, error: "Data hasil tidak lengkap." });
        // gol bunuh diri dicatat per tim (tanpa pemain), dihitung sebagai gol untuk lawan
        const bundir = Number(h && h.bundir) || 0;
        if (!Number.isInteger(bundir)) return res.status(200).json({ ok: false, error: "Angka harus bilangan bulat." });
        const kosong = !!(h && h.kosong === true); // pertandingan tanpa gol dan kartu sama sekali
        if (!catatan.length && !bundir && !kosong) continue; // tim tanpa gol/kartu dilewati

        // id pemain dipakai untuk membedakan pemain yang nomornya sama dalam satu tim
        const bersih = catatan.map(c => ({
          id: c.id === undefined || c.id === null || c.id === "" ? undefined : Number(c.id),
          nomor: Number(c.nomor),
          gol: Number(c.gol) || 0,
          kuning: Number(c.kuning) || 0,
          merah: Number(c.merah) || 0
        }));
        if (bersih.some(c => ![c.nomor, c.gol, c.kuning, c.merah].every(Number.isInteger) ||
                             (c.id !== undefined && !Number.isInteger(c.id)))) {
          return res.status(200).json({ ok: false, error: "Angka harus bilangan bulat." });
        }
        if (bundir) bersih.push({ bundir });
        if (kosong && !bersih.length) bersih.push({ kosong: true });
        data.push({ tim, catatan: bersih });
      }

      if (!laga || !data.length) return res.status(200).json({ ok: false, error: "Data hasil tidak lengkap." });
      if (new Set(data.map(d => d.tim)).size !== data.length) {
        return res.status(200).json({ ok: false, error: "Tim yang sama terkirim dua kali." });
      }

      // Satu transaksi: kalau salah satu tim gagal, dua-duanya batal
      await sb("/rpc/catat_pertandingan", { method: "POST", body: { p_laga: laga, p_data: data } });
      return res.status(200).json({ ok: true, ...(await semuaData()) });
    }

    return res.status(200).json({ ok: false, error: "Aksi tidak dikenal." });
  } catch (err) {
    const m = String(err.message);
    return res.status(200).json({
      ok: false,
      error: m.includes("check constraint") ? "Koreksi membuat total jadi minus."
        : m.includes("catat_pertandingan") ? "Fungsi database belum diperbarui. Jalankan SQL terbaru di Supabase (lihat database.sql)."
        : m
    });
  }
};
