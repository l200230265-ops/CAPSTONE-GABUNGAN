# Setup Database ADUIN

## Error `P1000: credentials for USER are not valid`

File `.env` Anda masih memakai **placeholder** dari template:

```
mysql://USER:PASSWORD@localhost:3306/aduin_db
```

Ganti `USER` dan `PASSWORD` dengan kredensial MySQL yang benar.

### Contoh (XAMPP / Laragon — user `root`, tanpa password)

Buat atau edit file `backend-aduin/.env`:

```env
DATABASE_URL="mysql://root:@localhost:3306/aduin_db"
PORT=8001
API_PUBLIC_URL="http://127.0.0.1:8001"
```

### Contoh (MySQL dengan password)

```env
DATABASE_URL="mysql://root:password_anda@localhost:3306/aduin_db"
PORT=8001
API_PUBLIC_URL="http://127.0.0.1:8001"
```

Lalu jalankan:

```powershell
cd backend-aduin
npx prisma db push
npm run dev
```

## Gambar laporan

Gambar disimpan sebagai **file** di folder `backend-aduin/uploads/` (bukan base64 panjang di database).

- Laporan **baru** setelah backend jalan dengan `.env` benar → gambar tampil di public & admin.
- Laporan **lama** yang gambarnya sudah terpotong → hapus & kirim ulang dengan foto baru.

## Cek koneksi database

```powershell
cd backend-aduin
node scripts/check-db.js
```

Jika sukses, akan muncul tipe kolom `foto` dan jumlah laporan.
