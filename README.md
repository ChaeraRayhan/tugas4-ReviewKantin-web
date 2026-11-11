# Tugas 4 Frontend - Review Kantin Web

Aplikasi antarmuka web (Frontend) untuk **Sistem Review Kantin Kampus** yang dibangun menggunakan React 19, TypeScript, Vite, dan Axios. Antarmuka ini mengintegrasikan seluruh endpoint REST API dari backend Express.js (Tugas 2 & Tugas 3) dengan tampilan modern, elegan, dan responsif yang terinspirasi dari situs panduan praktikum asdos [Praktikum RSI](https://praktikum-rsi.prayudahlah.dev/).

---

## 🎨 Fitur Utama
1. **Katalog & Navigasi Warung (Public / All Roles)**:
   - Menampilkan daftar seluruh warung dengan format grid card interaktif.
   - Fitur pencarian instan nama warung (`search`) dan filter kategori (`category`).
   - Pagination halaman dinamis (`page` & `limit`).
   - Detail lengkap warung (`/stalls/:id`) beserta daftar menu makanan & minuman.
2. **Autentikasi & Otorisasi Pengguna (JWT)**:
   - Registrasi pengguna baru (`POST /auth/register`) otomatis dengan role `customer`.
   - Login pengguna (`POST /auth/login`) menyimpan JWT di `localStorage` dan header `Authorization: Bearer <token>`.
   - Pemeriksaan sesi otomatis saat buka browser melalui `GET /auth/me`.
   - Logout mengakhiri sesi dan membersihkan token.
3. **Role-Based Access Control (RBAC) pada UI**:
   - **Public**: Melihat daftar warung, detail warung, registrasi, dan login.
   - **Customer**: Melihat katalog warung & ulasan tanpa akses tombol manajemen.
   - **Owner**: Tombol tambah warung baru (`POST /stalls`), dan tombol edit hanya pada warung miliknya sendiri (`PUT /stalls/:id`).
   - **Admin**: Akses penuh ke seluruh fitur — tambah warung, ubah semua warung, dan hapus warung (`DELETE /stalls/:id`) dilengkapi modal konfirmasi.
4. **State Handling & Feedback Lengkap**:
   - **Loading State**: Animasi indikator pemuatan dan skeleton saat request backend berlangsung.
   - **Empty State**: Pesan informatif ramah maskot kucing `₍^. .^₎` saat data atau hasil pencarian nihil.
   - **Error State**: Banner pesan error interaktif dengan tombol "Coba Lagi" (Retry).
5. **Modern Developer UI/UX & Dark Mode**:
   - Desain terinspirasi dari `praktikum-rsi.prayudahlah.dev` dengan tipografi *Space Grotesk*, *Plus Jakarta Sans*, dan *JetBrains Mono*.
   - Fitur **Dark Mode / Light Mode toggle** yang tersimpan di `localStorage`.
   - Balon obrolan maskot kucing interaktif (`.cat-chat-bubble`) dengan kaomoji khas `(ദ്ദി ˉ꒳ˉ )✧`.

---

## 🛠️ Teknologi yang Digunakan
- **Framework UI**: React 19 + TypeScript
- **Build Tool / Bundler**: Vite
- **Routing**: React Router v7 (`react-router-dom`)
- **HTTP Client**: Axios (dengan request interceptor untuk JWT Bearer & response interceptor untuk penanganan 401)
- **Styling**: Modern Semantic CSS Variables (Theme Light/Dark, Glassmorphism navbar, rounded-2xl cards)

---

## ⚙️ Konfigurasi Environment (`.env`)

Salin file `.env.example` menjadi `.env` di folder root `tugas4-ReviewKantin-web`:

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

> **Catatan**: Pastikan URL dan port sesuai dengan alamat backend Express yang sedang berjalan.

---

## 🚀 Panduan Instalasi & Menjalankan Frontend

1. Buka terminal di folder `tugas4-ReviewKantin-web`:
   ```bash
   cd "D:\Semester 3\P RSI\Kumpulan_Tugas_RSI\tugas4-ReviewKantin-web"
   ```

2. Instal dependensi:
   ```bash
   npm install
   ```

3. Jalankan server pengembangan Vite:
   ```bash
   npm run dev
   ```

4. Buka browser pada alamat yang tertera di terminal (biasanya `http://localhost:5173`).

5. Untuk melakukan build produksi:
   ```bash
   npm run build
   ```

---

## 📂 Struktur Direktori Frontend
```
tugas4-ReviewKantin-web/
├── public/
├── src/
│   ├── api/
│   │   ├── apiClient.ts     # Konfigurasi Axios instance, Base URL, dan Interceptors
│   │   ├── authApi.ts       # Service request API untuk register, login, & me
│   │   └── stallApi.ts      # Service request API CRUD warung (stalls & menus)
│   ├── assets/              # Gambar & icon
│   ├── components/
│   │   ├── Navbar.tsx       # Header sticky dengan dark mode toggle, branding, & role badge
│   │   ├── ProtectedRoute.tsx # Guard rute berdasar otentikasi & allowed roles
│   │   └── StateMessage.tsx # Komponen reusable untuk loading, empty, error, & forbidden
│   ├── context/
│   │   └── AuthContext.tsx  # React Context penyimpan state user, token, & aksi auth
│   ├── pages/
│   │   ├── LoginPage.tsx    # Halaman login dengan helper akun demo pengujian
│   │   ├── NotFoundPage.tsx # Halaman 404 modern
│   │   ├── RegisterPage.tsx # Halaman registrasi akun baru
│   │   ├── StallDetailPage.tsx # Halaman rincian warung, menu, dan aksi role (edit/delete)
│   │   ├── StallFormPage.tsx   # Halaman formulir tambah/ubah warung
│   │   └── StallListPage.tsx   # Halaman utama dengan hero, maskot kucing, pencarian & filter
│   ├── types/
│   │   └── index.ts         # Interface TypeScript (Stall, User, Role, MenuItem, dll)
│   ├── utils/
│   │   ├── errorMessage.ts  # Parser pesan error respons HTTP Axios terpusat
│   │   └── permissions.ts   # Helper fungsi pemeriksaan otorisasi role di UI
│   ├── App.tsx              # Router navigasi utama
│   ├── index.css            # Desain theme token, layout, dark mode, & custom components
│   └── main.tsx             # Entry point React DOM
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
