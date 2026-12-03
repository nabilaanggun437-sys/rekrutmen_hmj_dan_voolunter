const { createClient } = require('@supabase/supabase-js');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { nim, id_divisi, alasan_daftar } = req.body;

  if (!nim || !id_divisi || !alasan_daftar) {
    return res.status(400).json({ message: 'Data tidak lengkap' });
  }

  try {
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

    // Check Mahasiswa ID
    let { data: mhs } = await supabase.from('mahasiswa').select('id_mahasiswa').eq('nim', nim).single();
    let id_mahasiswa;

    if (!mhs) {
      const { data: newMhs, error: errMhs } = await supabase
        .from('mahasiswa')
        .insert([{ nim, nama_lengkap: 'Mahasiswa Baru', program_studi: 'Teknologi Informasi', angkatan: 2025 }])
        .select();
      if (errMhs) throw errMhs;
      id_mahasiswa = newMhs[0].id_mahasiswa;
    } else {
      id_mahasiswa = mhs.id_mahasiswa;
    }

    // Insert Pendaftaran
    const today = new Date().toISOString().split('T')[0];
    const { error: errPendaftaran } = await supabase
      .from('pendaftaran')
      .insert([{ tgl_daftar: today, alasan_daftar, id_divisi, id_mahasiswa }]);

    if (errPendaftaran) throw errPendaftaran;

    return res.status(200).json({ message: 'Pendaftaran berhasil disimpan ke Supabase Free PostgreSQL!' });
  } catch (error) {
    return res.status(500).json({ message: 'Database Error: ' + error.message });
  }
};
