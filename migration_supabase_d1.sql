-- ============================================================================
-- SANTRI AI — MAKTABAH ZUHRY
-- Skema Database Siap Skala Besar (PostgreSQL / Supabase / SQLite / Cloudflare D1)
-- ============================================================================

CREATE TABLE IF NOT EXISTS kitab (
  id_kitab TEXT PRIMARY KEY,
  judul_kitab TEXT NOT NULL,
  pengarang TEXT,
  jenis_koleksi TEXT DEFAULT 'Turats',
  kategori TEXT,
  penerbit TEXT,
  kota_terbit TEXT,
  tahun_terbit INTEGER,
  bahasa TEXT DEFAULT 'Arab',
  total_halaman INTEGER DEFAULT 0,
  drive_file_id TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS halaman_kitab (
  id_blok TEXT PRIMARY KEY,
  id_kitab TEXT NOT NULL REFERENCES kitab(id_kitab) ON DELETE CASCADE,
  nomor_halaman INTEGER NOT NULL,
  urutan INTEGER NOT NULL,
  jenis TEXT DEFAULT 'SYARAH', -- MATAN | SYARAH | HASYIYAH
  teks_asli TEXT NOT NULL,
  teks_gundul TEXT,           -- Tanpa harakat untuk pencarian cepat
  akar_kata TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS kamus_mujam (
  id_entri TEXT PRIMARY KEY,
  kata_arab TEXT NOT NULL,
  kata_gundul TEXT NOT NULL,
  akar_kata TEXT,
  fan_ilmu TEXT,
  arti_indonesia TEXT NOT NULL,
  relasi_konsep TEXT,
  sumber_kitab TEXT,
  status_kurasi TEXT DEFAULT 'Draf', -- Draf | Terverifikasi
  verified_by TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS arsip_musyawarah (
  id_arsip TEXT PRIMARY KEY,
  judul TEXT NOT NULL,
  kategori TEXT,
  transkrip_txt TEXT,
  transkrip_json TEXT,
  drive_file_id TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS catatan_santri (
  id_catatan TEXT PRIMARY KEY,
  id_pengguna TEXT,
  id_kitab TEXT,
  nomor_halaman INTEGER,
  isi_taliq TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS panelis_kustom (
  id_panelis TEXT PRIMARY KEY,
  nama_peran TEXT NOT NULL,
  fokus_kajian TEXT,
  pitch_suara REAL DEFAULT 1.0,
  rate_suara REAL DEFAULT 0.95,
  system_prompt TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_halaman_kitab_lookup ON halaman_kitab(id_kitab, nomor_halaman);
CREATE INDEX IF NOT EXISTS idx_kamus_gundul ON kamus_mujam(kata_gundul);
CREATE INDEX IF NOT EXISTS idx_kamus_akar ON kamus_mujam(akar_kata);
