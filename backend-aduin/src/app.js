const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use(
  '/api/files',
  express.static(path.join(__dirname, '../uploads'), {
    maxAge: '7d',
    fallthrough: false,
  }),
);

const { getAllPengaduan, updatePengaduan, deletePengaduan } = require('./controllers/admin/pengaduanController');
const { getAllUsers, deleteUser } = require('./controllers/admin/userController');
const { getMyPengaduan, createPengaduan, deleteMyPengaduan } = require('./controllers/public/pengaduanController');
const { getStatistikPengaduan } = require('./controllers/public/statistikController');
const { updateProfile } = require('./controllers/public/userController');
const { register, login } = require('./controllers/auth/authController');

const apiRouter = express.Router();

// Auth
apiRouter.post('/auth/register', register);
apiRouter.post('/auth/login', login);

// Statistik publik (landing page) — data sama dengan daftar laporan admin
apiRouter.get('/pengaduan/statistik', getStatistikPengaduan);

// Admin — semua laporan
apiRouter.get('/pengaduan', getAllPengaduan);
apiRouter.put('/pengaduan/:id', updatePengaduan);
apiRouter.delete('/pengaduan/:id', deletePengaduan);

// Admin — user warga
apiRouter.get('/users', getAllUsers);
apiRouter.delete('/users/:id', deleteUser);

// Masyarakat — laporan milik sendiri
apiRouter.get('/pengaduan/user/:userId', getMyPengaduan);
apiRouter.post('/pengaduan', createPengaduan);
apiRouter.delete('/pengaduan/:id', deleteMyPengaduan);

// Masyarakat — profil
apiRouter.patch('/users/:id', updateProfile);

app.use('/api', apiRouter);

module.exports = app;
