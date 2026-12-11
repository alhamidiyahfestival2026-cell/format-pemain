-- Jalankan sekali di Supabase: SQL Editor > New query > paste > Run

create table if not exists pemain (
  id bigint generated always as identity primary key,
  tim text not null,
  official text not null,
  status text not null check (status in ('Inti', 'Cadangan')),
  nama text not null,
  nomor int not null check (nomor between 0 and 99),
  gol int not null default 0 check (gol >= 0),
  kuning int not null default 0 check (kuning >= 0),
  merah int not null default 0 check (merah >= 0),
  dibuat timestamptz not null default now(),
  unique (tim, nomor)
);

create table if not exists log_pertandingan (
  id bigint generated always as identity primary key,
  waktu timestamptz not null default now(),
  laga text,
  tim text,
  nomor int,
  nama text,
  gol int,
  kuning int,
  merah int
);

-- Kunci tabel: hanya server (secret key) yang bisa baca/tulis
alter table pemain enable row level security;
alter table log_pertandingan enable row level security;

-- Tambah statistik beberapa pemain sekaligus (semua berhasil atau semua batal)
create or replace function catat_hasil(p_tim text, p_laga text, p_catatan jsonb)
returns void language plpgsql as $$
declare
  c jsonb;
  v_nomor int;
  v_gol int;
  v_kuning int;
  v_merah int;
begin
  for c in select * from jsonb_array_elements(p_catatan) loop
    v_nomor  := (c->>'nomor')::int;
    v_gol    := coalesce((c->>'gol')::int, 0);
    v_kuning := coalesce((c->>'kuning')::int, 0);
    v_merah  := coalesce((c->>'merah')::int, 0);

    update pemain
       set gol = gol + v_gol, kuning = kuning + v_kuning, merah = merah + v_merah
     where tim = p_tim and nomor = v_nomor;

    if not found then
      raise exception 'Pemain nomor % tidak ditemukan di tim %', v_nomor, p_tim;
    end if;

    insert into log_pertandingan (laga, tim, nomor, nama, gol, kuning, merah)
    select p_laga, tim, nomor, nama, v_gol, v_kuning, v_merah
      from pemain where tim = p_tim and nomor = v_nomor;
  end loop;
end $$;

-- ===== Update v2: catat hasil DUA tim sekaligus dalam satu transaksi =====
-- (aman dijalankan ulang)
create or replace function catat_pertandingan(p_laga text, p_data jsonb)
returns void language plpgsql as $$
declare
  d jsonb;
begin
  for d in select * from jsonb_array_elements(p_data) loop
    perform catat_hasil(d->>'tim', p_laga, d->'catatan');
  end loop;
end $$;

-- Izin untuk server (service_role)
grant usage on schema public to service_role;
grant all on table public.pemain to service_role;
grant all on table public.log_pertandingan to service_role;
grant all on all sequences in schema public to service_role;
grant execute on function public.catat_hasil(text, text, jsonb) to service_role;
grant execute on function public.catat_pertandingan(text, jsonb) to service_role;

notify pgrst, 'reload schema';
