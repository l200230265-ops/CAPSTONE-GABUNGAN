const prisma = require('../config/database');

/** Status resmi — sama dengan frontend admin (data/statuses.js) */
const STATUS_SELESAI = 'Selesai';
const STATUS_DIPROSES = 'Diproses';

/**
 * Statistik landing: semua laporan di DB (sumber sama dengan dashboard admin).
 * - total: jumlah seluruh laporan
 * - selesai: status "Selesai"
 * - dalamProses: status "Diproses" (kartu "Dalam Proses" di landing)
 */
async function getPengaduanStatistikCounts() {
  const [total, selesai, dalamProses] = await Promise.all([
    prisma.pengaduan.count(),
    prisma.pengaduan.count({ where: { status: STATUS_SELESAI } }),
    prisma.pengaduan.count({ where: { status: STATUS_DIPROSES } }),
  ]);

  return { total, selesai, dalamProses };
}

module.exports = {
  STATUS_SELESAI,
  STATUS_DIPROSES,
  getPengaduanStatistikCounts,
};
