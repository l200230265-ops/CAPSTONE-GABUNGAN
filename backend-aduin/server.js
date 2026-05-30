require('dotenv').config();
const app = require('./src/app');
const { ensureAdminUser } = require('./src/controllers/auth/authController');

const PORT = process.env.PORT || 8001;

async function start() {
  try {
    await ensureAdminUser();
  } catch (error) {
    console.error('Gagal menyiapkan akun admin:', error.message);
  }

  app.listen(PORT, () => {
    console.log('========================================');
    console.log(`BE ADUIN berjalan di port ${PORT}`);
    console.log(`URL: http://127.0.0.1:${PORT}`);
    console.log('========================================');
  });
}

start();
