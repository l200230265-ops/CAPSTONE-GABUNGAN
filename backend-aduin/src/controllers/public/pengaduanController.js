const prisma = require('../../config/database');
const { mapPengaduanToPublic } = require('../../utils/reportFormatter');
const { normalizeFoto } = require('../../utils/imageSrc');
const { saveBase64ToFile, deleteStoredFile } = require('../../utils/saveBase64Image');

const getMyPengaduan = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: 'userId wajib diisi' });
    }

    const user = await prisma.user.findUnique({ where: { id: String(userId) } });
    if (!user) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }

    const data = await prisma.pengaduan.findMany({
      where: { userId: String(userId) },
      include: {
        pelapor: { select: { username: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json(data.map(mapPengaduanToPublic));
  } catch (error) {
    console.error('Error di getMyPengaduan:', error);
    res.status(500).json({ message: 'Gagal mengambil riwayat laporan' });
  }
};

const createPengaduan = async (req, res) => {
  try {
    const {
      userId,
      judul,
      deskripsi,
      kategori,
      alamat,
      foto,
      pelapor_nama,
      pelapor_username,
    } = req.body;

    let userDb = null;

    if (userId) {
      userDb = await prisma.user.findUnique({ where: { id: String(userId) } });
    } else if (pelapor_username) {
      userDb = await prisma.user.findUnique({
        where: { username: String(pelapor_username).trim() },
      });
    }

    if (!userDb) {
      return res.status(401).json({
        message: 'Akun tidak ditemukan. Silakan login terlebih dahulu.',
      });
    }

    if (userDb.role !== 'MASYARAKAT') {
      return res.status(403).json({ message: 'Hanya warga yang dapat mengirim laporan' });
    }

    if (!judul || !deskripsi || !kategori || !alamat) {
      return res.status(400).json({ message: 'Data laporan belum lengkap' });
    }

    if (pelapor_nama && userDb.nama !== pelapor_nama) {
      await prisma.user.update({
        where: { id: userDb.id },
        data: { nama: String(pelapor_nama).trim() },
      });
    }

    const laporanBaru = await prisma.pengaduan.create({
      data: {
        judul,
        deskripsi,
        kategori,
        alamat,
        foto: saveBase64ToFile(foto) || null,
        status: 'Belum diterima',
        userId: userDb.id,
      },
      include: {
        pelapor: { select: { username: true } },
      },
    });

    res.status(201).json({
      message: 'Laporan berhasil dikirim',
      data: mapPengaduanToPublic(laporanBaru),
    });
  } catch (error) {
    console.error('Gagal membuat laporan:', error);
    res.status(500).json({ message: 'Terjadi kesalahan saat mengirim laporan' });
  }
};

const deleteMyPengaduan = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: 'userId wajib diisi' });
    }

    const laporan = await prisma.pengaduan.findUnique({ where: { id: String(id) } });
    if (!laporan) {
      return res.status(404).json({ message: 'Laporan tidak ditemukan' });
    }
    if (laporan.userId !== String(userId)) {
      return res.status(403).json({ message: 'Tidak boleh menghapus laporan orang lain' });
    }

    deleteStoredFile(laporan.foto);
    await prisma.pengaduan.delete({ where: { id: String(id) } });
    res.status(200).json({ message: 'Laporan berhasil dihapus' });
  } catch (error) {
    console.error('Error di deleteMyPengaduan:', error);
    res.status(500).json({ message: 'Gagal menghapus laporan' });
  }
};

module.exports = { getMyPengaduan, createPengaduan, deleteMyPengaduan };
