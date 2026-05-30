const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const UPLOAD_DIR = path.join(__dirname, '../../uploads');

function ensureUploadDir() {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

/**
 * Simpan data URL / base64 ke file di folder uploads.
 * Mengembalikan path relatif: /api/files/nama-file.jpg
 */
function saveBase64ToFile(input) {
  if (!input || typeof input !== 'string') return null;

  const trimmed = input.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('/api/files/')) {
    return trimmed;
  }

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }

  let base64 = trimmed;
  let ext = 'jpg';

  const dataMatch = trimmed.match(/^data:image\/(\w+);base64,(.+)$/);
  if (dataMatch) {
    ext = dataMatch[1] === 'png' ? 'png' : 'jpg';
    base64 = dataMatch[2];
  }

  try {
    ensureUploadDir();
    const buffer = Buffer.from(base64, 'base64');
    if (!buffer.length) return null;

    const filename = `report-${crypto.randomUUID()}.${ext}`;
    fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);
    return `/api/files/${filename}`;
  } catch (error) {
    console.error('Gagal menyimpan gambar:', error.message);
    return null;
  }
}

function deleteStoredFile(fotoPath) {
  if (!fotoPath || typeof fotoPath !== 'string') return;
  const match = fotoPath.match(/\/api\/files\/([^/?#]+)/);
  if (!match) return;
  const filePath = path.join(UPLOAD_DIR, match[1]);
  try {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch (error) {
    console.error('Gagal menghapus file gambar:', error.message);
  }
}

module.exports = { saveBase64ToFile, deleteStoredFile, UPLOAD_DIR };
