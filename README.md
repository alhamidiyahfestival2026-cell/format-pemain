# Startup Futsal Ahafest 2026

Struktur (harus di ROOT repo GitHub):
- index.html          -> form pendaftaran tim (pilih tim + jam main dari jadwal)
- jadwal.js           -> JADWAL Sabtu 12 - Selasa 15 Des 2026 (dipakai form & admin, edit di sini kalau jadwal berubah)
- admin/index.html    -> halaman admin (/admin): jadwal per hari, input hasil 2 tim sekaligus
- api/submit.js       -> simpan pendaftaran ke Supabase
- api/admin.js        -> login PIN, ambil data, catat hasil
- lib/supabase.js     -> helper koneksi database
- database.sql        -> jalankan di Supabase SQL Editor (bagian "Update v2" wajib dijalankan ulang kalau sudah pernah setup)

Environment Variables di Vercel:
- SUPABASE_URL         = Project URL Supabase
- SUPABASE_SECRET_KEY  = Secret key (atau service_role) Supabase
- ADMIN_PIN            = PIN panitia
