require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const url = process.env.DATABASE_URL || '';
  const userMatch = url.match(/mysql:\/\/([^:]+):/);
  const user = userMatch ? userMatch[1] : '(tidak ada)';

  console.log('--- Cek koneksi ADUIN ---');
  console.log('User di DATABASE_URL:', user);

  if (user === 'USER') {
    console.error('\n❌ .env masih pakai placeholder USER/PASSWORD.');
    console.error('   Baca SETUP-DATABASE.md dan perbaiki DATABASE_URL.\n');
    process.exit(1);
  }

  await prisma.$connect();
  console.log('✅ Koneksi database berhasil');

  const cols = await prisma.$queryRaw`
    SELECT COLUMN_TYPE AS type
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'Pengaduan'
      AND COLUMN_NAME = 'foto'
  `;
  console.log('Tipe kolom foto:', cols[0]?.type ?? '(belum ada tabel)');

  const count = await prisma.pengaduan.count();
  console.log('Jumlah laporan:', count);
}

main()
  .catch((e) => {
    console.error('❌ Gagal:', e.message);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
