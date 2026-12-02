# Sistem Informasi Rekrutmen Prodi TI (100% Gratis - Supabase & Vercel)

## Layanan Gratis yang Dipakai:
1. **Supabase (Database PostgreSQL):** Gratis selamanya (Free Tier 500MB).
2. **Vercel (Hosting & API):** Gratis hosting frontend + serverless backend.
3. **GitHub:** Gratis simpan kode proyek.

## Langkah Singkat Setup:
1. Buat akun di [supabase.com](https://supabase.com) (Gratis).
2. Di Supabase SQL Editor, jalankan `database/supabase_schema_postgres.sql` lalu `database/supabase_seed.sql`.
3. Salin `Project URL` & `anon public key` dari Settings -> API di Supabase.
4. Upload semua file dari zip ini ke GitHub.
5. Import repo di Vercel, lalu isi Environment Variables:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
6. Deploy!
