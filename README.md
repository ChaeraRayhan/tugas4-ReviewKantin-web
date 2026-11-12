# Katalog Kantin — Frontend

Frontend untuk menjelajahi katalog warung kantin kampus. Aplikasi dibuat dengan React, TypeScript, Vite, dan React Router, serta menggunakan REST API untuk data warung dan autentikasi.

## Fitur

- Melihat katalog, mencari nama warung, membuka detail, dan melihat menu.
- Memfilter kategori utama **Makanan**, **Minuman**, dan **Snack**.
  - Filter Makanan mengelompokkan kategori Makanan, Nasi, Kwetiau/Kwetiaw, Bakso, Soto, Western, dan Sate.
  - Filter Snack juga mencakup kategori Camilan.
- Pagination dengan pilihan 6, 12, atau 24 warung per halaman.
- Registrasi, login, pemulihan sesi melalui endpoint profil, dan logout.
- Tombol untuk menampilkan atau menyembunyikan password pada halaman login dan registrasi.
- Akses fitur tambah dan ubah warung untuk owner/admin sesuai izin.
- Tema terang/gelap dengan palet putih hangat, cokelat muda, dan aksen merah.
- Tampilan status loading, data kosong (ikon ayam goreng), error, dan akses ditolak.

## Teknologi

- React 19 dan TypeScript
- Vite
- React Router
- Axios dengan interceptor token JWT
- ESLint

## Persiapan

Pastikan Node.js dan npm sudah terpasang. Untuk menggunakan backend Tugas 4, siapkan SQL Server dan jalankan API terlebih dahulu.

### Instalasi

```powershell
cd "D:\Semester 3\P RSI\Kumpulan_Tugas_RSI\tugas4-ReviewKantin-web"
npm install
```

### Konfigurasi API

Salin `.env.example` menjadi `.env`, lalu sesuaikan URL API bila diperlukan:

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

Frontend Tugas 4 dan backend sama-sama menggunakan port `3000` secara default. Jika memakai mock backend, jalankan mock sebagai pengganti API pada port tersebut, bukan bersamaan.

### Menjalankan aplikasi

Jalankan API Tugas 4 atau mock backend terlebih dahulu. Untuk mock:

```powershell
npm run mock
```

Di terminal lain, jalankan Vite:

```powershell
npm run dev
```

Buka URL yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Perintah npm

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Menjalankan server pengembangan Vite |
| `npm run mock` | Menjalankan mock backend lokal pada port 3000 |
| `npm run build` | Memeriksa TypeScript dan membuat build produksi |
| `npm run preview` | Menyajikan hasil build untuk pratinjau |
| `npm run lint` | Menjalankan ESLint |

## Struktur Utama

```text
src/
├── api/          Klien Axios dan pemanggilan endpoint auth/warung
├── components/   Navbar, route guard, pesan status, ikon password
├── context/      State autentikasi pengguna
├── pages/        Halaman katalog, detail, formulir, login, dan registrasi
├── types/        Tipe data TypeScript
└── utils/        Pesan error dan pemeriksaan izin
```
