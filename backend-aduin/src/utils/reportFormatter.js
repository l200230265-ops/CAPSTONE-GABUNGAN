const { normalizeFoto, fotoToUrls } = require('./imageSrc')

const BULAN = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

function pad2(n) {
  return String(n).padStart(2, '0')
}

function formatTanggalWaktu(dateInput) {
  const d = new Date(dateInput)
  const tanggal = d.toISOString().slice(0, 10)
  const tanggalLabel = `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`
  const waktuLabel = `${pad2(d.getHours())}:${pad2(d.getMinutes())} WIB`
  return { tanggal, tanggalLabel, waktuLabel }
}

function formatTanggalUpdate(dateInput) {
  const { tanggalLabel, waktuLabel } = formatTanggalWaktu(dateInput)
  return {
    tanggalUpdate: new Date(dateInput).toISOString().slice(0, 10),
    tanggalUpdateLabel: `${tanggalLabel} • ${waktuLabel}`,
  }
}

function mapPengaduanToAdmin(item) {
  const { tanggal, tanggalLabel, waktuLabel } = formatTanggalWaktu(item.createdAt)
  const created = new Date(item.createdAt).getTime()
  const updated = new Date(item.updatedAt).getTime()
  const updateFields =
    updated - created > 1000 ? formatTanggalUpdate(item.updatedAt) : {}

  return {
    id: item.id,
    tanggal,
    tanggalLabel,
    waktuLabel,
    pelapor: item.pelapor?.nama ?? 'Pengguna Anonim',
    usernamePelapor: item.pelapor?.username ?? '',
    alamat: item.alamat,
    judul: item.judul,
    deskripsi: item.deskripsi,
    status: item.status,
    kategori: item.kategori,
    catatan: item.catatan ?? null,
    foto: normalizeFoto(item.foto),
    fotoUrls: fotoToUrls(item.foto),
    fotoLabel: item.foto ? '[Preview]' : '-',
    ...updateFields,
  }
}

function mapPengaduanToPublic(item) {
  const { tanggalLabel, waktuLabel } = formatTanggalWaktu(item.createdAt)
  return {
    id: item.id,
    user: item.pelapor?.username ?? '',
    title: item.judul,
    place: item.alamat,
    description: item.deskripsi,
    category: item.kategori,
    date: `${tanggalLabel} • ${waktuLabel}`,
    status: item.status,
    image: normalizeFoto(item.foto) ?? '',
    note: item.catatan ?? '',
  }
}

module.exports = {
  mapPengaduanToAdmin,
  mapPengaduanToPublic,
  formatTanggalWaktu,
}
