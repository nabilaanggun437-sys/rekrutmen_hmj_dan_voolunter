const { createClient } = require('@supabase/supabase-js');

module.exports = async (req, res) => {
  const { nim } = req.query;
  if (!nim) {
    return res.status(400).json({ message: 'NIM dibutuhkan' });
  }

  try {
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

    const { data: mhs } = await supabase.from('mahasiswa').select('id_mahasiswa').eq('nim', nim).single();
    if (!mhs) {
      return res.status(200).json([]);
    }

    const { data, error } = await supabase
      .from('pendaftaran')
      .select('divisi(nama_divisi), hasil_seleksi(status_seleksi, catatan)')
      .eq('id_mahasiswa', mhs.id_mahasiswa);

    if (error) throw error;

    const formatted = data.map(item => ({
      nama_divisi: item.divisi?.nama_divisi,
      status_seleksi: item.hasil_seleksi?.[0]?.status_seleksi || 'Menunggu penilaian',
      catatan: item.hasil_seleksi?.[0]?.catatan
    }));

    return res.status(200).json(formatted);
  } catch (error) {
    return res.status(500).json({ message: 'Database Error: ' + error.message });
  }
};
