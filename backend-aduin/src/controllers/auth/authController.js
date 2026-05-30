const prisma = require('../../config/database');

const ADMIN_DEFAULT = {
  username: 'admin',
  password: '1234',
  email: 'admin@gmail.com',
  nama: 'Admin',
  role: 'ADMIN',
};

async function ensureAdminUser() {
  const existing = await prisma.user.findUnique({
    where: { username: ADMIN_DEFAULT.username },
  });
  if (existing) return existing;
  return prisma.user.create({ data: ADMIN_DEFAULT });
}

const register = async (req, res) => {
  try {
    const { username, email, password, nama } = req.body;
    const cleanUsername = String(username || '').trim();

    if (!cleanUsername || !password || !email) {
      return res.status(400).json({ message: 'Username, email, dan password wajib diisi' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password minimal 6 karakter' });
    }

    const [byUsername, byEmail] = await Promise.all([
      prisma.user.findUnique({ where: { username: cleanUsername } }),
      prisma.user.findUnique({ where: { email: String(email).trim() } }),
    ]);

    if (byUsername) {
      return res.status(409).json({ message: 'Username sudah digunakan' });
    }
    if (byEmail) {
      return res.status(409).json({ message: 'Email sudah digunakan' });
    }

    const user = await prisma.user.create({
      data: {
        username: cleanUsername,
        nama: (nama || cleanUsername).trim(),
        email: String(email).trim(),
        password: String(password),
        role: 'MASYARAKAT',
      },
    });

    res.status(201).json({
      message: 'Pendaftaran berhasil',
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error('Error di register:', error);
    res.status(500).json({ message: 'Gagal mendaftarkan akun' });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const cleanUsername = String(username || '').trim();

    if (!cleanUsername || !password) {
      return res.status(400).json({ message: 'Username dan password wajib diisi' });
    }

    const user = await prisma.user.findUnique({
      where: { username: cleanUsername },
    });

    if (!user || user.password !== String(password)) {
      return res.status(401).json({ message: 'Username atau password salah' });
    }

    res.status(200).json({
      message: 'Login berhasil',
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error('Error di login:', error);
    res.status(500).json({ message: 'Gagal login' });
  }
};

function sanitizeUser(user) {
  return {
    id: user.id,
    username: user.username,
    nama: user.nama,
    email: user.email,
    telepon: user.telepon ?? '',
    role: user.role,
  };
}

module.exports = { register, login, ensureAdminUser, ADMIN_DEFAULT };
