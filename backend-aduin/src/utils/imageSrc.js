const API_PUBLIC_BASE = (
  process.env.API_PUBLIC_URL ||
  `http://127.0.0.1:${process.env.PORT || 8001}`
).replace(/\/$/, '');

/** Normalisasi nilai foto dari DB agar bisa dipakai di <img src>. */
function normalizeFoto(foto) {
  if (!foto || typeof foto !== 'string') return null;
  const s = foto.trim();
  if (!s) return null;

  if (s.startsWith('/api/files/')) {
    return `${API_PUBLIC_BASE}${s}`;
  }

  if (s.startsWith('data:') || s.startsWith('http://') || s.startsWith('https://')) {
    return s;
  }

  return `data:image/jpeg;base64,${s}`;
}

function fotoToUrls(foto) {
  const src = normalizeFoto(foto);
  return src ? [src] : [];
}

function fotoLinkForExport(foto, maxLen = 32000) {
  const src = normalizeFoto(foto);
  if (!src) return '';
  if (src.startsWith('data:') && src.length > maxLen) {
    return `${API_PUBLIC_BASE}/api/files/… [lampiran — buka detail laporan]`;
  }
  return src;
}

module.exports = { normalizeFoto, fotoToUrls, fotoLinkForExport, API_PUBLIC_BASE };
