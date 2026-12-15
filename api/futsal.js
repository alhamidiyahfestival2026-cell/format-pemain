
const { sb, configured } = require("../lib/supabase");

const LAGA = /^(?:(\d{1,2} [A-Za-z]{3}) )?(SGH|WTC) (\d{2}\.\d{2}) - (.+?) vs (.+)$/;

async function semuaBaris(path) {
  const hasil = [];
  for (let dari = 0; ; dari += 1000) {
    const bagian = await sb(
      path + "&limit=1000&offset=" + dari
    );

    hasil.push(...bagian);
    if (bagian.length < 1000) break;
  }
  return hasil;
}

function susunHasil(log) {
  const peta = new Map();

  const statistikKosong = () => ({
    gol: 0,
    bundir: 0,
    kuning: 0,
    merah: 0,
    pemain: new Map()
  });

  log.forEach(l => {
    const mentah = String(l.laga || "").trim();

    const wo = mentah.startsWith("WO|");
    const pn = mentah.startsWith("PEN|");

    const nama = mentah
      .replace(/^(WO|PEN)\|/, "")
      .trim();

    const p = LAGA.exec(nama);
    if (!p) return;

    const hari = p[1] || "12 Des";
    const lapangan = p[2];
    const jam = p[3];

    const kunci = `${hari}|${lapangan}|${jam}`;

    let e = peta.get(kunci);

    if (!e) {
      e = {
        laga: nama,
        hari,
        jam,
        lapangan,
        a: p[4].trim(),
        b: p[5].trim(),
        wo: {},
        pen: {},
        t: {}
      };

      peta.set(kunci, e);
    }

    if (wo) {
      e.wo[l.tim] =
        (e.wo[l.tim] || 0) +
        (Number(l.bundir) || 0);
      return;
    }

    if (pn) {
      e.pen[l.tim] =
        (e.pen[l.tim] || 0) +
        (Number(l.bundir) || 0);
      return;
    }

    const t = e.t[l.tim] ||
      (e.t[l.tim] = statistikKosong());

    t.gol += Number(l.gol) || 0;
    t.bundir += Number(l.bundir) || 0;
    t.kuning += Number(l.kuning) || 0;
    t.merah += Number(l.merah) || 0;

    if (l.nomor != null && l.nama) {
      const k =
        l.nomor + "|" +
        String(l.nama).toLowerCase();

      const x = t.pemain.get(k) || {
        nama: l.nama,
        nomor: l.nomor,
        gol: 0,
        kuning: 0,
        merah: 0
      };

      x.gol += Number(l.gol) || 0;
      x.kuning += Number(l.kuning) || 0;
      x.merah += Number(l.merah) || 0;

      t.pemain.set(k, x);
    }
  });

  const daftar = t => [...t.pemain.values()]
    .filter(x => x.gol > 0)
    .sort((x, y) =>
      y.gol - x.gol ||
      String(x.nama).localeCompare(String(y.nama))
    )
    .map(x => [x.nama, x.gol, x.nomor]);

  const hasil = [];

  peta.forEach(e => {
    const woTim = Object.keys(e.wo)
      .find(k => e.wo[k] > 0) || null;

    if (!woTim && !Object.keys(e.t).length) return;

    const A = e.t[e.a] || statistikKosong();
    const B = e.t[e.b] || statistikKosong();

    let skorA =
      Math.max(0, A.gol) +
      Math.max(0, B.bundir);

    let skorB =
      Math.max(0, B.gol) +
      Math.max(0, A.bundir);

    if (woTim) {
      skorA = woTim === e.a ? 0 : 3;
      skorB = woTim === e.b ? 0 : 3;
    }

    hasil.push({
      laga: e.laga,
      hari: e.hari,
      jam: e.jam,
      lapangan: e.lapangan,

      a: e.a,
      b: e.b,

      sa: skorA,
      sb: skorB,

      wo: woTim,

      pen: Object.keys(e.pen)
        .find(k => e.pen[k] > 0) || null,

      ga: woTim ? [] : daftar(A),
      gb: woTim ? [] : daftar(B),

      oga: woTim ? 0 : Math.max(0, B.bundir),
      ogb: woTim ? 0 : Math.max(0, A.bundir),

      kuningA: Math.max(0, A.kuning),
      kuningB: Math.max(0, B.kuning),

      merahA: Math.max(0, A.merah),
      merahB: Math.max(0, B.merah)
    });
  });

  return hasil;
}

module.exports = async (req, res) => {
  res.setHeader(
    "Access-Control-Allow-Origin", "*"
  );

  res.setHeader(
    "Access-Control-Allow-Methods", "GET, OPTIONS"
  );

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "GET") {
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  if (!configured()) {
    return res.status(200).json({
      ok: false,
      error: "Database belum disambungkan."
    });
  }

  try {
    const [log, pemain] = await Promise.all([
      semuaBaris(
        "/log_pertandingan?select=laga,tim,nomor,nama,gol,bundir,kuning,merah&order=id.asc"
      ),
      semuaBaris(
        "/pemain?select=tim,nama,nomor,gol,kuning,merah&order=tim.asc,nomor.asc,id.asc"
      )
    ]);

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=5, stale-while-revalidate=10"
    );

    return res.status(200).json({
      ok: true,
      diperbarui: new Date().toISOString(),
      hasil: susunHasil(log),
      pemain
    });

  } catch (err) {
    console.error("API Futsal:", err.message);

    return res.status(500).json({
      ok: false,
      error: "Gagal membaca database."
    });
  }
};
