const prisma = require('../../config/database');

const updateProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { telepon, nama, alamat } = req.body;

    const user = await prisma.user.update({
      where: { id: String(id) },
      data: {
        ...(telepon !== undefined ? { telepon: String(telepon) } : {}),
        ...(nama !== undefined ? { nama: String(nama).trim() } : {}),
      },
    });

    res.status(200).json({
      message: 'Profil berhasil diperbarui',
      user: {
        id: user.id,
        username: user.username,
        nama: user.nama,
        email: user.email,
        telepon: user.telepon ?? '',
        role: user.role,
      },
      address: alamat ?? '',
    });
  } catch (error) {
    console.error('Error di updateProfile:', error);
    res.status(500).json({ message: 'Gagal memperbarui profil' });
  }
};

module.exports = { updateProfile };
