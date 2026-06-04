const { getPengaduanStatistikCounts } = require('../../utils/pengaduanStatistik');

/** Statistik publik untuk landing page (tanpa autentikasi) */
async function getStatistikPengaduan(req, res) {
  try {
    const counts = await getPengaduanStatistikCounts();
    res.status(200).json(counts);
  } catch (err) {
    console.error('getStatistikPengaduan:', err);
    res.status(500).json({ message: 'Gagal mengambil statistik pengaduan' });
  }
}

module.exports = { getStatistikPengaduan };
