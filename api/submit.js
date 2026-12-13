// Menyimpan data pendaftaran tim ke Supabase.
const { sb, configured } = require("../lib/supabase");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });
  if (!configured()) return res.status(200).json({ ok: false, error: "Database belum disambungkan (cek Environment Variables)." });

  let d = req.body;
  if (typeof d === "string") { try { d = JSON.parse(d); } catch { d = {}; } }
  d = d || {};

  const tim = String(d.tim || "").trim().slice(0, 80);
  const official = String(d.official || "").trim().slice(0, 80);
  const list = Array.isArray(d.pemain) ? d.pemain : [];

  if (!tim || !official) return res.status(200).json({ ok: false, error: "Nama tim dan official wajib diisi." });

  const rows = list.map(p => ({
    tim,
    official,
    status: p.status === "Cadangan" ? "Cadangan" : "Inti",
    nama: String(p.nama || "").trim().slice(0, 40),
    nomor: Number(p.nomor),
    kiper: p.kiper === true
  }));

  if (rows.some(r => !r.nama || !Number.isInteger(r.nomor) || r.nomor < 0 || r.nomor > 99)) {
    return res.status(200).json({ ok: false, error: "Nama dan nomor punggung (0-99) harus diisi dengan benar." });
  }
  if (rows.filter(r => r.status === "Inti").length !== 5) {
    return res.status(200).json({ ok: false, error: "Pemain pertama harus 5 orang." });
  }
  if (rows.filter(r => r.status === "Inti" && r.kiper).length !== 1) {
    return res.status(200).json({ ok: false, error: "Pilih 1 kiper (GK) di pemain pertama. Kalau kolom GK belum muncul, muat ulang halaman." });
  }
  if (rows.length > 14) return res.status(200).json({ ok: false, error: "Maksimal 14 pemain." });

  try {
    const ada = await sb("/pemain?select=id&limit=1&tim=eq." + encodeURIComponent(tim));
    if (ada.length) return res.status(200).json({ ok: false, error: "Tim " + tim + " sudah pernah mengirim data." });
    await sb("/pemain", { method: "POST", body: rows, prefer: "return=minimal" });
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(200).json({ ok: false, error: err.message });
  }
};
