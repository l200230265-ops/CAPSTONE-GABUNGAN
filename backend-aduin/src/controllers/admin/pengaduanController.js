const prisma = require('../../config/database');
const { mapPengaduanToAdmin } = require('../../utils/reportFormatter');
const { deleteStoredFile } = require('../../utils/saveBase64Image');

const getAllPengaduan = async (req, res) => {
  try {
    const data = await prisma.pengaduan.findMany({
      include: {
        pelapor: {
          select: { id: true, nama: true, username: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json(data.map(mapPengaduanToAdmin));
  } catch (error) {
    console.error('Error di getAllPengaduan:', error);
    res.status(500).json({ message: 'Gagal mengambil data laporan' });
  }
};

const updatePengaduan = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, kategori, catatan } = req.body;

    const updated = await prisma.pengaduan.update({
      where: { id: String(id) },
      data: { status, kategori, catatan },
      include: {
        pelapor: {
          select: { id: true, nama: true, username: true },
        },
      },
    });

    res.status(200).json({
      message: 'Laporan berhasil diupdate',
      data: mapPengaduanToAdmin(updated),
    });
  } catch (error) {
    console.error('Error di updatePengaduan:', error);
    res.status(500).json({ message: 'Gagal mengupdate laporan' });
  }
};

const deletePengaduan = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await prisma.pengaduan.findUnique({ where: { id: String(id) } });
    if (existing?.foto) deleteStoredFile(existing.foto);

    await prisma.pengaduan.delete({
      where: { id: String(id) },
    });
    res.status(200).json({ message: 'Laporan berhasil dihapus permanen' });
  } catch (error) {
    console.error('Error di deletePengaduan:', error);
    res.status(500).json({ message: 'Gagal menghapus laporan' });
  }
};

module.exports = { getAllPengaduan, updatePengaduan, deletePengaduan };
