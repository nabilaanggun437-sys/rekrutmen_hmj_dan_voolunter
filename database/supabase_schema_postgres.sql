-- Schema PostgreSQL Gratis untuk Supabase

CREATE TABLE IF NOT EXISTS penyelenggara (
  id_penyelenggara SERIAL PRIMARY KEY,
  nama_penyelenggara VARCHAR(100) NOT NULL,
  jenis_penyelenggara VARCHAR(30) NOT NULL,
  kontak VARCHAR(15)
);

CREATE TABLE IF NOT EXISTS mahasiswa (
  id_mahasiswa SERIAL PRIMARY KEY,
  nim VARCHAR(15) NOT NULL UNIQUE,
  nama_lengkap VARCHAR(100) NOT NULL,
  program_studi VARCHAR(50) NOT NULL,
  angkatan INT NOT NULL,
  no_hp VARCHAR(15)
);

CREATE TABLE IF NOT EXISTS akun (
  id_akun SERIAL PRIMARY KEY,
  username VARCHAR(30) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(15) NOT NULL DEFAULT 'mahasiswa',
  nama_tampil VARCHAR(100) NOT NULL,
  id_mahasiswa INT UNIQUE REFERENCES mahasiswa(id_mahasiswa)
);

CREATE TABLE IF NOT EXISTS program_rekrutmen (
  id_program SERIAL PRIMARY KEY,
  nama_program VARCHAR(100) NOT NULL,
  jenis_rekrutmen VARCHAR(30) NOT NULL,
  deskripsi VARCHAR(200),
  tgl_buka DATE NOT NULL,
  tgl_tutup DATE NOT NULL,
  id_penyelenggara INT NOT NULL REFERENCES penyelenggara(id_penyelenggara)
);

CREATE TABLE IF NOT EXISTS divisi (
  id_divisi SERIAL PRIMARY KEY,
  nama_divisi VARCHAR(60) NOT NULL,
  kuota INT NOT NULL DEFAULT 0,
  id_program INT NOT NULL REFERENCES program_rekrutmen(id_program)
);

CREATE TABLE IF NOT EXISTS pendaftaran (
  id_pendaftaran SERIAL PRIMARY KEY,
  tgl_daftar DATE NOT NULL,
  alasan_daftar VARCHAR(200),
  id_divisi INT NOT NULL REFERENCES divisi(id_divisi),
  id_mahasiswa INT NOT NULL REFERENCES mahasiswa(id_mahasiswa),
  CONSTRAINT uq_pendaftaran_mhs_divisi UNIQUE (id_mahasiswa, id_divisi)
);

CREATE TABLE IF NOT EXISTS dokumen_pendaftaran (
  id_dokumen SERIAL PRIMARY KEY,
  nama_file VARCHAR(100) NOT NULL,
  jenis_dokumen VARCHAR(40) NOT NULL,
  tgl_unggah DATE NOT NULL,
  id_pendaftaran INT NOT NULL REFERENCES pendaftaran(id_pendaftaran),
  CONSTRAINT uq_dokumen_jenis UNIQUE (id_pendaftaran, jenis_dokumen)
);

CREATE TABLE IF NOT EXISTS hasil_seleksi (
  id_seleksi SERIAL PRIMARY KEY,
  tgl_seleksi DATE NOT NULL,
  catatan VARCHAR(150),
  status_seleksi VARCHAR(20) NOT NULL,
  nilai_seleksi DECIMAL(5,2) NOT NULL,
  id_pendaftaran INT NOT NULL UNIQUE REFERENCES pendaftaran(id_pendaftaran)
);
