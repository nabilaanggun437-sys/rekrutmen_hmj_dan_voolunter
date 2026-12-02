INSERT INTO penyelenggara (nama_penyelenggara, jenis_penyelenggara, kontak) VALUES
('Himpunan Mahasiswa Teknologi Informasi (HMTI)', 'Himpunan Mahasiswa', '081298760001'),
('Panitia Techno Fest 2026', 'Panitia Kegiatan', '081298760002'),
('Panitia Seminar Nasional Teknologi', 'Panitia Kegiatan', '081298760003'),
('Panitia Orientasi Mahasiswa Baru Prodi TI', 'Panitia Kegiatan', '081298760004'),
('Panitia Workshop Pemrograman Web', 'Panitia Kegiatan', '081298760085');

INSERT INTO mahasiswa (nim, nama_lengkap, program_studi, angkatan, no_hp) VALUES
('25080960001', 'Aulia Rahmawati', 'Teknologi Informasi', 2025, '081234560001'),
('25080960002', 'Bagas Prasetyo', 'Teknologi Informasi', 2025, '081234560002'),
('25080960003', 'Citra Maharani', 'Teknologi Informasi', 2025, '081234560603');

INSERT INTO program_rekrutmen (nama_program, jenis_rekrutmen, deskripsi, tgl_buka, tgl_tutup, id_penyelenggara) VALUES
('Open Recruitment Pengurus HMTI 2027/2028', 'Pengurus Himpunan', 'Rekrutmen pengurus himpunan periode 2027/2028', '2026-11-15', '2026-12-15', 1),
('Volunteer Workshop UI/UX 2027', 'Volunteer', 'Relawan workshop desain tingkat prodi', '2026-11-15', '2026-12-15', 5);

INSERT INTO divisi (nama_divisi, kuota, id_program) VALUES
('Kominfo dan Media', 3, 1),
('Sekretaris dan Humas', 2, 1),
('Publikasi', 2, 2),
('Perlengkapan', 2, 2);
