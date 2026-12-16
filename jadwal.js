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
// Pertandingan gugur yang timnya sudah ketahuan: ganti baris "!..." jadi "Tim A vs Tim B".
//
// 8 Besar SMP dan SMA: sumber tim bisa juara grup atau runner up terbaik, terisi OTOMATIS dari klasemen grup:
//   "G:SMP:A:1" = juara Grup A SMP (angka terakhir = peringkat), "RU:SMP:1" = runner up terbaik 1 SMP.
//   Contoh: "?SMP-QF1|8 Besar SMP-QF1|G:SMP:A:1|G:SMP:B:1"
//   Anggota grup ada di GRUP_AHAFEST di bawah. Klasemen dihitung dari hasil yang diinput di admin.

//   "=Nama Tim" = tim ditetapkan manual (tidak dihitung otomatis)

// Anggota tiap grup (SMP dan SMA). Dipakai untuk menghitung klasemen dan mengisi 8 Besar otomatis.
// Nama tidak peka huruf besar/kecil, tanda baca diabaikan.
var GRUP_AHAFEST = {
  SMP: {
    A: ["SMPN 5 Depok B", "SMPIT AL-HAMIDIYAH A", "PP Cendikia Amanah", "PP Nidzomul Karim"],
    B: ["SMPN 1 Depok B", "SMPIF Al-Fikri Depok", "SMP Tugu Ibu 1", "MTs Al-Khairiyah"],
    C: ["SMPN 30 Depok B", "SMPN 5 Depok A", "SMPN 258 Jakarta", "SMP Bina Didaktika"],
    D: ["SMPN 242 Jakarta A", "SMPN 21 Depok A", "SMPI Al-Istiqomah", "SMP Prisma"],
    E: ["SMPN 21 Depok B", "SMPN 242 Jakarta B", "SMP AL-Yusufiyah", "SMPN 1 Depok A"],
    F: ["SMPIT AL-HAMIDIYAH B", "SMPIT Al-Haraki", "SMPN 30 Depok A", "MTs Al-Hamidiyah", "SMP Al-Hayyu Khazanah"]
  },
  SMA: {
    A: ["SMK Prisma B", "SMAN 6 Depok A", "MA Ar-Ridha", "MA AL-HAMIDIYAH A"],
    B: ["MA AL-HAMIDIYAH B", "SMK Wisata Indo", "SMK Prisma A", "SMK Yadika 12"],
    C: ["SMAN 6 Depok B", "SMAI Dian Didaktika", "SMAN 5 Depok", "MA Al Amanah"],
    D: ["SMK Setia Negara B", "SMAN 9 Depok", "MA Islamiyah", "SMK Citra Negara"],
    E: ["MA Hidayatullah", "MAN 24 Jakarta A", "SMAIT AL HARAKI", "SMAIT Madinatul quran"],
    F: ["MAN 24 Jakarta B", "SMK Setia Negara A", "SMA Al-Wildan 8 Islamic", "SMK 62 Jakarta", "SMA Bintara"]
  }
};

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
      ["14.30", "14.50", "?QF2|SD Perempat Final 2 (QF2)|M3|M4"],
      ["15.30", "15.50", "?QF3|SD Perempat Final 3 (QF3)|M5|M6"],
      ["16.00", "16.20", "?QF4|SD Perempat Final 4 (QF4)|M7|M8"]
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
  },
  {
    tgl: "2026-12-16", hari: "Rab", tglPendek: "16 Des", nama: "Rabu, 16 Desember 2026",
    SGH: [
      ["08.30", "08.50", "SMPIT Al-Haraki vs SMPN 30 Depok A"],
      ["09.00", "09.20", "SMPIT AL-HAMIDIYAH B vs MTs Al-Hamidiyah"],
      ["09.30", "09.50", "SMPN 1 Depok B vs SMP Tugu Ibu 1"],
      ["10.00", "10.20", "?SMP-QF1|8 Besar SMP-QF1|G:SMP:A:1|G:SMP:B:1"],
      ["10.30", "10.50", "?SMP-QF2|8 Besar SMP-QF2|G:SMP:C:1|G:SMP:D:1"]
    ],
    WTC: [
      ["08.30", "08.50", "?SMA-QF1|8 Besar SMA-QF1|G:SMA:A:1|G:SMA:B:1"],
      ["09.00", "09.20", "?SMA-QF2|8 Besar SMA-QF2|G:SMA:C:1|G:SMA:D:1"],
      ["09.30", "09.50", "?SMA-QF3|8 Besar SMA-QF3|G:SMA:E:1|G:SMA:F:1"],
      ["10.00", "10.20", "?SMA-QF4|8 Besar SMA-QF4|=SMAIT Madinatul quran|=SMK Prisma B"],
      ["10.30", "10.50", "?SMP-QF3|8 Besar SMP-QF3|G:SMP:E:1|G:SMP:F:1"],
      ["11.00", "11.20", "?SMP-QF4|8 Besar SMP-QF4|RU:SMP:1|RU:SMP:2"]
    ]
  },
  {
    tgl: "2026-12-17", hari: "Kam", tglPendek: "17 Des", nama: "Kamis, 17 Desember 2026",
    SGH: [
      ["08.00", "11.50", "!Jika hujan, pertandingan dipindahkan ke SGH"]
    ],
    WTC: [
      ["08.00", "08.20", "?SMP-SF1|SF1 SMP|SMP-QF1|SMP-QF2"],
      ["08.30", "08.50", "?SMP-SF2|SF2 SMP|SMP-QF3|SMP-QF4"],
      ["09.00", "09.20", "?SMA-SF1|SF1 SMA|SMA-QF1|SMA-QF2"],
      ["09.30", "09.50", "?SMA-SF2|SF2 SMA|SMA-QF3|SMA-QF4"],
      ["10.00", "10.20", "?SMP-JUARA3|Perebutan 3 SMP|SMP-SF1|SMP-SF2|kalah"],
      ["10.30", "10.50", "?SMP-FINAL|FINAL SMP|SMP-SF1|SMP-SF2"],
      ["11.00", "11.20", "?SMA-JUARA3|Perebutan 3 SMA|SMA-SF1|SMA-SF2|kalah"],
      ["11.30", "11.50", "?SMA-FINAL|FINAL SMA|SMA-SF1|SMA-SF2"]
    ]
  }
];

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
        m.ket = m.stage + ": " + labelRef(q[2], m.kalah) + " vs " + labelRef(q[3], m.kalah);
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

// Teks sumber tim: "G:SMP:A:1" -> "Juara Grup A", "RU:SMP:1" -> "Runner Up Terbaik 1", id laga -> "Pemenang QF1"
function labelRef(ref, kalah) {
  if (ref.charAt(0) === "=") return ref.slice(1);
  var p = ref.split(":");
  if (p[0] === "G") return (p[3] === "1" ? "Juara" : "Peringkat " + p[3]) + " Grup " + p[2];
  if (p[0] === "RU") return "Runner Up Terbaik " + p[2];
  return (kalah ? "Kalah " : "Pemenang ") + ref;
}

function grupKunci(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ""); }

// Isi tim pertandingan gugur dari pemenang babak sebelumnya, juara grup, atau runner up terbaik.
//   skor(m)   -> [skorA, skorB] atau null kalau belum ada hasil
//   penang(m) -> nama pemenang adu penalti (kalau skor seri), atau ""
// Pertandingan yang timnya belum pasti tetap berupa baris info (m.ket); kalau sudah pasti jadi pertandingan biasa.
function isiGugur(skor, penang, kartuLaga) {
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

  // Poin, selisih gol, kartu kuning. Nama hanya urutan tampilan.
  function banding(x,y) { return y.pts-x.pts || (y.gf-y.ga)-(x.gf-x.ga) || ((x.y ?? Infinity)===(y.y ?? Infinity) ? 0 : (x.y ?? Infinity)-(y.y ?? Infinity)) || x.nama.localeCompare(y.nama); }
  function seri(x,y) { return x.pts===y.pts && x.gf-x.ga===y.gf-y.ga && (x.y==null || y.y==null || x.y===y.y); }
  function kartu(m,t) { var y=kartuLaga ? kartuLaga(m,t) : null; return Number.isFinite(y) ? y : null; }
// Dua tahap. Tetapkan posisi terakhir dari hasil lengkap, lalu hitung ulang empat tim lain sekali.
function hitungGrup(anggota, laga) {
  function hitung(k, kecuali) {
    const s = {k, p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0,y:0};
    for (const m of laga) {
      if (!m.sc || (m.a!==k && m.b!==k)) continue;
      const sisi = m.a===k ? 0 : 1;
      if ((sisi ? m.a : m.b) === kecuali) continue;
      const x=m.sc[sisi], z=m.sc[1-sisi], kartu=m.cards[sisi];
      s.p++; s.gf+=x; s.ga+=z;
      s.y = s.y==null || !Number.isInteger(kartu) ? null : s.y+kartu;
      if (x>z) {s.w++; s.pts+=3;}
      else if (x===z) {s.d++; s.pts++;}
      else s.l++;
    }
    return s;
  }
  const urutkan=(a,b)=>b.pts-a.pts || (b.gf-b.ga)-(a.gf-a.ga) || (a.y??Infinity)-(b.y??Infinity) || 0;
  const seri=(a,b)=>a.pts===b.pts && a.gf-a.ga===b.gf-b.ga && (a.y==null || b.y==null || a.y===b.y);
  const mentah=anggota.map(k=>hitung(k)).sort(urutkan);
  const bawah=mentah.at(-1), lima=anggota.length===5;
  const pasti=lima && bawah.p===4 && !mentah.slice(0,4).some(s=>seri(s,bawah));
  const atas=pasti ? mentah.slice(0,4).map(s=>({...hitung(s.k,bawah.k),lawan:bawah.k,asli:s})).sort(urutkan) : mentah;
  const dasarPasti=!lima || pasti;
  const juaraPasti=dasarPasti && !atas.slice(1).some(x=>seri(x,atas[0]));
  const kandidat=atas.filter(x=>seri(x,atas[1]));
  const tidakPasti=!juaraPasti || kandidat.length!==1;
  atas.forEach((x,i)=>{x.rank=atas.findIndex(t=>seri(t,x))+1;});
  const selesai=laga.length===anggota.length*(anggota.length-1)/2 && laga.every(m=>m.sc && m.ok)
    && mentah.every(s=>s.p===anggota.length-1);
  return {urut:pasti ? [...atas,{...bawah,terakhir:true,rank:5}] : atas,tidakPasti,selesai,dasarPasti,juaraPasti,kandidat};
}
// Satu wakil per grup. Seri yang tidak memengaruhi dua tiket tidak menahan QF4.
function tiketRunner(grup) {
  if(grup.length<2 || grup.some(t=>!t.selesai || !t.dasarPasti)) return null;
  const beda=(a,b)=>b.pts-a.pts || (b.gf-b.ga)-(a.gf-a.ga);
  const calon=grup.map(t=>t.urut[1]).sort((a,b)=>beda(a,b) || (a.y??Infinity)-(b.y??Infinity) || 0);
  const batas=calon[1];
  const seriBatas=x=>beda(batas,x)===0 && (x.y==null || batas.y==null || x.y===batas.y);
  if(calon.slice(2).some(x=>seriBatas(x) || (beda(x,calon[0])===0 && (x.y==null || calon[0].y==null || x.y===calon[0].y)))) return null;
  for(const t of grup) {
    if(!t.tidakPasti) continue;
    // Abaikan posisi yang belum pasti hanya jika semua kandidat pasti di bawah batas.
    if(t.kandidat.some(x=>beda(x,batas)<0 || (beda(x,batas)===0 &&
       (x.y==null || batas.y==null || x.y<=batas.y)))) return null;
  }
  return calon.slice(0,2);
}


  const cacheGrup={}, cacheRU={};
  function tabelGrup(jj,g) {
    const key=jj+'|'+g;
    if(cacheGrup[key]) return cacheGrup[key];
    const anggota=GRUP_AHAFEST[jj][g];
    const nama=new Map(anggota.map(t=>[grupKunci(t),t]));
    const laga=JADWAL.filter(m=>!m.ket&&!m.gugur&&nama.has(grupKunci(m.a))&&nama.has(grupKunci(m.b)))
      .map(m=>({a:nama.get(grupKunci(m.a)),b:nama.get(grupKunci(m.b)),sc:skor(m),ok:true,cards:[kartu(m,m.a),kartu(m,m.b)]}));
    const t=hitungGrup(anggota,laga);
    t.urut.forEach(x=>x.nama=x.k);
    return cacheGrup[key]=t;
  }
  function runnerUp(jj) {
    if(cacheRU[jj]!==undefined) return cacheRU[jj];
    const grup=Object.keys(GRUP_AHAFEST[jj]).map(g=>tabelGrup(jj,g));
    return cacheRU[jj]=tiketRunner(grup);
  }

  function timDariRef(ref, kalah) {
    if (ref.charAt(0) === "=") return ref.slice(1);   // tim ditetapkan manual
    var p = ref.split(":");
    if (p[0] === "G") {
      var t = tabelGrup(p[1], p[2]);
      var v = t.selesai && t.juaraPasti ? t.urut[+p[3] - 1] : null;
      return v ? v.nama : "";
    }
    if (p[0] === "RU") {
      var l = runnerUp(p[1]);
      var u = l ? l[+p[2] - 1] : null;
      return u ? u.nama : "";
    }
    var r = peta[ref];
    return r ? pemenang(r, kalah) : "";
  }

  // urutan JADWAL = urutan hari dan jam, jadi babak sebelumnya selalu terproses lebih dulu
  JADWAL.forEach(function (m) {
    if (!m.gugur) return;
    var sisi = m.src.map(function (ref) { return timDariRef(ref, m.kalah); });
    if (sisi[0] && sisi[1]) {
      m.a = sisi[0]; m.b = sisi[1];
      delete m.ket;
    } else {
      delete m.a; delete m.b;
      m.ket = m.stage + ": " + sisi.map(function (t, i) {
        return t || labelRef(m.src[i], m.kalah);
      }).join(" vs ");
    }
  });
}
