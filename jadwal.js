// Jadwal pertandingan AHA FEST 2026 (satu-satunya sumber data jadwal).
// Dipakai oleh form pendaftaran (/) dan halaman admin (/admin).
// Kalau jadwal berubah, cukup edit file ini.
//
// Format tiap baris: [jam mulai, jam selesai, isi]
//   "Tim A vs Tim B"  -> pertandingan (bisa diisi hasilnya di admin)
//   "!Keterangan"     -> info biasa (tidak bisa diisi), mis. Eval, Opening, Perempat Final
//   "!!Keterangan"    -> info lapangan tidak dipakai (warna merah)
//   "#M1 Tim A vs Tim B" -> pertandingan yang diberi id (M1), dipakai sebagai sumber babak gugur
//   "?QF1|Judul|M1|M2"   -> pertandingan gugur: timnya terisi OTOMATIS dari pemenang M1 dan M2
//                           (tambahan "|kalah" di ujung = diisi dari tim yang kalah, untuk juara 3)
//                           Sebelum timnya pasti tampil sebagai info biasa; setelah pasti jadi bisa diisi hasilnya.
// Tim babak gugur yang mau diisi manual: tulis di TIM_MANUAL (di bawah jadwal).
var _DATA = [
  {
    tgl: "2026-12-12", hari: "Sab", tglPendek: "12 Des", nama: "Sabtu, 12 Desember 2026",
    SGH: [
      ["09.00", "09.20", "SMPN 5 Depok B vs SMPIT AL-HAMIDIYAH A"],
      ["09.30", "09.50", "SMPN 1 Depok B vs SMPIF Al-Fikri Depok"],
      ["10.00", "10.20", "PP Cendikia Amanah vs PP Nidzomul Karim"],
      ["10.30", "10.50", "SMPN 30 Depok B vs SMPN 5 Depok A"],
      ["11.00", "11.20", "SMPIT Al-Haraki vs SMP Al-Hayyu Khazanah"],
      ["11.30", "11.50", "SMPN 258 Jakarta vs SMP Bina Didaktika"],
      ["13.00", "13.20", "SMPIT AL-HAMIDIYAH A vs PP Nidzomul Karim"],
      ["13.30", "13.50", "SMPN 5 Depok B vs PP Cendikia Amanah"],
      ["14.00", "14.20", "MTs Al-Hamidiyah vs SMP Al-Hayyu Khazanah"],
      ["14.30", "14.50", "SMPI Al-Istiqomah vs SMP Prisma"],
      ["15.30", "15.50", "SMPN 30 Depok B vs SMPN 258 Jakarta"],
      ["16.00", "16.50", "!Eval Futsal Harian, Persiapan Day 2"]
    ],
    WTC: [
      ["09.00", "09.20", "SMAN 6 Depok A vs MA Ar-Ridha"],
      ["09.30", "09.50", "MA Hidayatullah vs MAN 24 Jakarta A"],
      ["10.00", "10.20", "SMAI Dian Didaktika vs SMAN 5 Depok"],
      ["10.30", "10.50", "SMK Prisma A vs SMK Yadika 12"],
      ["11.00", "11.20", "SMK Setia Negara B vs SMAN 9 Depok"],
      ["11.30", "11.50", "MA Islamiyah vs SMK Citra Negara"],
      ["13.00", "13.20", "SMAN 6 Depok B vs SMAI Dian Didaktika"],
      ["13.30", "13.50", "SMK Prisma B vs MA Ar-Ridha"],
      ["14.00", "14.20", "SMAN 5 Depok vs MA Al Amanah"],
      ["14.30", "14.50", "MAN 24 Jakarta B vs SMK Setia Negara A"],
      ["15.30", "15.50", "SMA Al-Wildan 8 Islamic vs SMA Bintara"],
      ["16.00", "16.20", "SMK Setia Negara B vs MA Islamiyah"],
      ["16.30", "16.50", "!Eval Futsal Harian, Persiapan Day 2"]
    ]
  },
  {
    tgl: "2026-12-13", hari: "Min", tglPendek: "13 Des", nama: "Minggu, 13 Desember 2026",
    SGH: [
      ["08.00", "08.20", "SMPN 21 Depok B vs SMPN 242 Jakarta B"],
      ["08.30", "08.50", "SMPIT AL-HAMIDIYAH B vs SMPIT Al-Haraki"],
      ["09.00", "09.20", "SMP AL-Yusufiyah vs SMPN 1 Depok A"],
      ["09.30", "09.50", "SMPN 30 Depok A vs MTs Al-Hamidiyah"],
      ["10.00", "10.20", "SMPN 5 Depok A vs SMP Bina Didaktika"],
      ["10.30", "10.50", "SMPN 242 Jakarta A vs SMPN 21 Depok A"],
      ["11.00", "11.20", "SMP Tugu Ibu 1 vs MTs Al-Khairiyah"],
      ["11.30", "11.50", "SMPN 21 Depok B vs SMP AL-Yusufiyah"],
      ["13.00", "13.20", "SMPN 21 Depok A vs SMPI Al-Istiqomah"],
      ["13.30", "13.50", "SMPN 1 Depok B vs MTs Al-Khairiyah"],
      ["14.00", "14.20", "SMPIT AL-HAMIDIYAH A vs PP Cendikia Amanah"],
      ["14.30", "14.50", "SMPIF Al-Fikri Depok vs SMP Tugu Ibu 1"],
      ["15.30", "15.50", "SMPIT AL-HAMIDIYAH B vs SMPN 30 Depok A"],
      ["16.00", "16.20", "SMPN 242 Jakarta A vs SMP Prisma"],
      ["16.30", "16.50", "!Eval Futsal Harian, Persiapan Day 3"]
    ],
    WTC: [
      ["08.00", "08.20", "MA AL-HAMIDIYAH B vs SMK Wisata Indo"],
      ["08.30", "08.50", "MAN 24 Jakarta A vs SMAIT Madinatul quran"],
      ["09.00", "09.20", "SMK Prisma B vs SMAN 6 Depok A"],
      ["09.30", "09.50", "SMA Al-Wildan 8 Islamic vs SMK 62 Jakarta"],
      ["10.00", "10.20", "SMAN 6 Depok B vs SMAN 5 Depok"],
      ["10.30", "10.50", "SMK Setia Negara A vs SMA Bintara"],
      ["11.00", "11.20", "SMAN 6 Depok A vs MA AL-HAMIDIYAH A"],
      ["11.30", "11.50", "MA Hidayatullah vs SMAIT AL HARAKI"],
      ["13.00", "13.20", "SMK Wisata Indo vs SMK Yadika 12"],
      ["13.30", "13.50", "SMK Prisma B vs MA AL-HAMIDIYAH A"],
      ["14.00", "14.20", "SMAIT AL HARAKI vs SMAIT Madinatul quran"],
      ["14.30", "14.50", "MAN 24 Jakarta B vs SMA Al-Wildan 8 Islamic"],
      ["15.30", "15.50", "MA AL-HAMIDIYAH B vs SMK Prisma A"],
      ["16.00", "16.20", "SMK 62 Jakarta vs SMA Bintara"],
      ["16.30", "16.50", "!Eval Futsal Harian, Persiapan Day 3"]
    ]
  },
  {
    tgl: "2026-12-14", hari: "Sen", tglPendek: "14 Des", nama: "Senin, 14 Desember 2026",
    SGH: [
      ["08.00", "08.50", "!OPENING CEREMONY"],
      ["09.00", "09.20", "#M1 SD Kukusan B vs MI PKP A"],
      ["09.30", "09.50", "#M2 SDIT Al-Hamidiyah vs SDN Meruyung"],
      ["10.00", "10.20", "#M3 SDN Beji 3 vs SDN Mampang 2"],
      ["10.30", "10.50", "#M4 SDN 01 Ciganjur vs SDN Cipedak 03 B"],
      ["11.00", "11.20", "#M5 SDN Tanah Baru vs SDN Lenteng Agung"],
      ["11.30", "11.50", "#M6 SDN Beji 6 vs SD Prestasi Global"],
      ["13.00", "13.20", "#M7 SDN Cipedak 03 A vs MI Saadatul Mahabbah"],
      ["13.30", "13.50", "#M8 SDN Kukusan A vs MI PKP JIS B"],
      ["14.00", "14.20", "?QF1|SD Perempat Final 1 (QF1)|M1|M2"],
      ["15.30", "15.50", "?QF2|SD Perempat Final 2 (QF2)|M3|M4"],
      ["16.00", "16.20", "?QF3|SD Perempat Final 3 (QF3)|M5|M6"],
      ["16.30", "16.50", "?QF4|SD Perempat Final 4 (QF4)|M7|M8"]
    ],
    WTC: [
      ["08.00", "11.50", "!!TIDAK BISA DIGUNAKAN"],
      ["13.00", "13.20", "MA Ar-Ridha vs MA AL-HAMIDIYAH A"],
      ["13.30", "13.50", "SMK Setia Negara A vs SMK 62 Jakarta"],
      ["14.00", "14.20", "SMPN 242 Jakarta B vs SMPN 1 Depok A"],
      ["14.30", "14.50", "SMPIT Al-Haraki vs MTs Al-Hamidiyah"],
      ["15.30", "15.50", "SMPN 242 Jakarta A vs SMPI Al-Istiqomah"],
      ["16.00", "16.20", "MAN 24 Jakarta A vs SMAIT AL HARAKI"],
      ["16.30", "16.50", "!Persiapan Day 4"]
    ]
  },
    {
    tgl: "2026-12-15", hari: "Sel", tglPendek: "15 Des", nama: "Selasa, 15 Desember 2026",
    SGH: [
      ["08.00", "08.20", "SMPN 30 Depok B vs SMP Bina Didaktika"],
      ["08.30", "08.50", "SMPN 242 Jakarta B vs SMP AL-Yusufiyah"],
      ["09.00", "09.20", "SMP Prisma vs SMPN 21 Depok A"],
      ["09.30", "09.50", "SMPIF Al-Fikri Depok vs MTs Al-Khairiyah"],
      ["10.00", "10.20", "SMPN 5 Depok A vs SMPN 258 Jakarta"],
      ["10.30", "10.50", "SMPN 5 Depok B vs PP Nidzomul Karim"],
      ["11.00", "11.20", "SMPN 30 Depok A vs SMP Al-Hayyu Khazanah"],
      ["11.30", "11.50", "SMPN 21 Depok B vs SMPN 1 Depok A"],
      ["13.00", "13.20", "SMPIT AL-HAMIDIYAH B vs SMP Al-Hayyu Khazanah"],
      ["13.30", "13.50", "?SF1|SD Semifinal 1 (SF1)|QF1|QF2"],
      ["14.00", "14.20", "?SF2|SD Semifinal 2 (SF2)|QF3|QF4"],
      ["14.30", "14.50", "!Persiapan Final & Perebutan Juara 3"],
      ["15.30", "15.50", "?JUARA3|Perebutan Juara 3 SD|SF1|SF2|kalah"],
      ["16.00", "16.20", "?FINAL|GRAND FINAL SD (2x12 mnt kotor) + Penyerahan Medali SD|SF1|SF2"]
    ],
    WTC: [
      ["08.30", "08.50", "SMAN 6 Depok B vs MA Al Amanah"],
      ["09.00", "09.20", "SMAN 9 Depok vs SMK Citra Negara"],
      ["09.30", "09.50", "SMK Setia Negara A vs SMA Al-Wildan 8 Islamic"],
      ["10.00", "10.20", "SMK Wisata Indo vs SMK Prisma A"],
      ["10.30", "10.50", "MA AL-HAMIDIYAH B vs SMK Yadika 12"],
      ["11.00", "11.20", "SMAN 9 Depok vs MA Islamiyah"],
      ["11.30", "11.50", "MAN 24 Jakarta B vs SMK 62 Jakarta"],
      ["13.00", "13.20", "SMK Setia Negara B vs SMK Citra Negara"],
      ["13.30", "13.50", "MA Hidayatullah vs SMAIT Madinatul quran"],
      ["14.00", "14.20", "MAN 24 Jakarta B vs SMA Bintara"],
      ["14.30", "14.50", "SMAI Dian Didaktika vs MA Al Amanah"]
    ]
  }
];

// Tim babak gugur yang diisi manual. Ini mengalahkan pengisian otomatis.
// Nama tim harus sama persis dengan nama di jadwal di atas, supaya data pemainnya muncul.
var TIM_MANUAL = {
  SF1: ["SDN Meruyung", "SDN Mampang 2"],
  SF2: ["SDN Lenteng Agung", "SDN Cipedak 03 A"]
};

/* ------------------------------------------------------------------
   Di bawah ini tidak perlu diedit.
------------------------------------------------------------------ */

// Daftar hari: [{tgl, hari, tglPendek, nama, label}]
var HARI = _DATA.map(function (h) {
  return { tgl: h.tgl, hari: h.hari, tglPendek: h.tglPendek, nama: h.nama, label: h.hari + " " + h.tglPendek.split(" ")[0] };
});

// 1 = pagi, 2 = siang (setelah ISHOMA), 3 = sore (setelah ISHOMA kedua)
function sesiDari(mulai) { return mulai < "12.00" ? 1 : mulai < "15.00" ? 2 : 3; }

// Daftar datar semua baris jadwal
var JADWAL = [];
_DATA.forEach(function (h) {
  ["SGH", "WTC"].forEach(function (lap) {
    h[lap].forEach(function (r) {
      var m = { tgl: h.tgl, lap: lap, mulai: r[0], selesai: r[1], sesi: sesiDari(r[0]) };
      var teks = r[2];
      if (teks.charAt(0) === "?") {
        // pertandingan gugur: tim diisi oleh isiGugur() dari pemenang babak sebelumnya
        var q = teks.slice(1).split("|");
        m.sid = q[0];
        m.stage = q[1];
        m.src = [q[2], q[3]];
        m.kalah = q[4] === "kalah";
        m.gugur = true;
        m.ket = m.stage + ": " + (m.kalah ? "Kalah " : "Pemenang ") + q[2] + " vs " + (m.kalah ? "Kalah " : "Pemenang ") + q[3];
      } else if (teks.charAt(0) === "!") {
        m.tutup = teks.indexOf("!!") === 0;
        m.ket = teks.replace(/^!+/, "");
      } else {
        var idm = /^#(\S+)\s+/.exec(teks);
        if (idm) { m.sid = idm[1]; teks = teks.slice(idm[0].length); }
        var p = teks.split(" vs ");
        m.a = p[0].trim();
        m.b = p[1].trim();
      }
      JADWAL.push(m);
    });
  });
});

function hariDari(tgl) { return HARI.filter(function (h) { return h.tgl === tgl; })[0]; }

// Hari yang dibuka pertama kali: hari ini kalau termasuk jadwal, kalau tidak hari terdekat
function hariIni() {
  var d = new Date();
  var p = function (n) { return n < 10 ? "0" + n : "" + n; };
  var t = d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  if (hariDari(t)) return t;
  return t < HARI[0].tgl ? HARI[0].tgl : HARI[HARI.length - 1].tgl;
}

// "09.00–09.20"
function jamTeks(m) { return m.mulai + "–" + m.selesai; }

// Nama pertandingan yang disimpan di database.
// Hari pertama (Sabtu) formatnya dibiarkan seperti semula supaya data lama tetap dikenali.
function idLaga(m) {
  var dasar = m.lap + " " + m.mulai + " - " + m.a + " vs " + m.b;
  return m.tgl === HARI[0].tgl ? dasar : hariDari(m.tgl).tglPendek + " " + dasar;
}

// Semua nama tim yang punya pertandingan, urut abjad
function semuaTim() {
  var hasil = [];
  JADWAL.forEach(function (m) {
    if (m.ket) return;
    [m.a, m.b].forEach(function (t) { if (hasil.indexOf(t) < 0) hasil.push(t); });
  });
  return hasil.sort(function (x, y) { return x.localeCompare(y, "id", { numeric: true, sensitivity: "base" }); });
}

// SD / SMP / SMA, ditebak dari awalan nama
function jenjang(nama) {
  if (/^(SD|MI\b)/i.test(nama)) return "SD";
  if (/^(SMA|SMK|MA)/i.test(nama)) return "SMA";
  return "SMP";
}

// Semua pertandingan satu tim: [{tgl, mulai, selesai, lap, lawan}]
function jadwalTim(nama) {
  return JADWAL
    .filter(function (m) { return !m.ket && (m.a === nama || m.b === nama); })
    .map(function (m) {
      return { tgl: m.tgl, mulai: m.mulai, selesai: m.selesai, lap: m.lap, lawan: m.a === nama ? m.b : m.a };
    })
    .sort(function (x, y) { return (x.tgl + x.mulai).localeCompare(y.tgl + y.mulai); });
}

// "Sab 09.00 & 13.30 · Min 10.00"
function ringkasJadwal(nama) {
  var per = {};
  var urut = [];
  jadwalTim(nama).forEach(function (j) {
    if (!per[j.tgl]) { per[j.tgl] = []; urut.push(j.tgl); }
    per[j.tgl].push(j.mulai);
  });
  return urut.map(function (t) { return hariDari(t).hari + " " + per[t].join(" & "); }).join(" · ");
}

// Isi tim pertandingan gugur dari pemenang babak sebelumnya.
//   skor(m)   -> [skorA, skorB] atau null kalau belum ada hasil
//   penang(m) -> nama pemenang adu penalti (kalau skor seri), atau ""
// Pertandingan yang timnya belum pasti tetap berupa baris info (m.ket); kalau sudah pasti jadi pertandingan biasa.
function isiGugur(skor, penang) {
  var peta = {};
  JADWAL.forEach(function (m) { if (m.sid) peta[m.sid] = m; });

  function pemenang(r, kalah) {
    if (r.ket || !r.a || !r.b) return "";
    var s = skor(r), w = "";
    if (s && s[0] !== s[1]) w = s[0] > s[1] ? r.a : r.b;
    else if (s) { var p = penang(r); if (p === r.a || p === r.b) w = p; }
    if (!w) return "";
    return kalah ? (w === r.a ? r.b : r.a) : w;
  }

  // urutan JADWAL = urutan hari dan jam, jadi babak sebelumnya selalu terproses lebih dulu
  JADWAL.forEach(function (m) {
    if (!m.gugur) return;
    var sisi = TIM_MANUAL[m.sid] || m.src.map(function (id) { var r = peta[id]; return r ? pemenang(r, m.kalah) : ""; });
    if (sisi[0] && sisi[1]) {
      m.a = sisi[0]; m.b = sisi[1];
      delete m.ket;
    } else {
      delete m.a; delete m.b;
      m.ket = m.stage + ": " + sisi.map(function (t, i) {
        return t || ((m.kalah ? "Kalah " : "Pemenang ") + m.src[i]);
      }).join(" vs ");
    }
  });
}
