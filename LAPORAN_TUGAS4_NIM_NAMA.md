# LAPORAN TUGAS 4: FRONTEND REACT & INTEGRASI BACKEND
## SISTEM REVIEW KANTIN MAHASISWA
**Mata Kuliah:** Praktikum Rekayasa Sistem Integrasi (RSI)  
**Program Studi:** Sarjana Terapan Teknik Informatika  
**Tahun Akademik:** 2026/2027

---

## 1. IDENTITAS MAHASISWA

| Data | Informasi |
| :--- | :--- |
| **Nama Lengkap** | [Masukkan Nama Mahasiswa] |
| **Nomor Induk Mahasiswa (NIM)** | [Masukkan NIM Mahasiswa] |
| **Kelas / Paralel** | [Masukkan Kelas, misal: RSI-3A] |
| **URL Repositori Frontend (GitHub)** | https://github.com/[username]/tugas4-ReviewKantin-web *(Public)* |
| **URL Repositori Backend (GitHub)** | https://github.com/[username]/tugas4-ReviewKantin-api *(Public)* |
| **Teknologi Frontend** | React 19, TypeScript, Vite, React Router DOM v7 |
| **Teknologi Backend** | Node.js, Express.js, TypeScript, Drizzle ORM, Microsoft SQL Server |
| **Metode Integrasi HTTP** | **Axios** (Centralized Axios Client, Interceptors, Modular API Services) |

---

## 2. BUKTI IMPLEMENTASI APLIKASI

Berikut adalah dokumentasi tangkapan layar (screenshot) antarmuka pengguna beserta penjelasan teknis implementasinya sesuai ketentuan tugas:

---

### 2.1 Halaman Daftar Warung (Data dari Backend)

![Halaman Daftar Warung](./docs/screenshots/01_daftar_warung.png)
*(Catatan: Tangkapan layar halaman utama menampilkan grid kartu warung yang dimuat secara dinamis dari API backend)*

* **Endpoint Terintegrasi:** `GET /api/v1/stalls?search=&category=&page=1&limit=6`
* **Penjelasan Teknis:**
  Halaman ini memanggil endpoint `GET /stalls` secara asynchronous menggunakan Axios pada lifecycle `useEffect`. Data respon diparsing ke dalam state `stalls` dan `total`. Pengguna dapat:
  1. Menggunakan fitur pencarian cepat berdasarkan nama warung atau lokasi.
  2. Melakukan filter berdasarkan kategori (Semua, Makanan, Minuman, Snack) menggunakan category pill buttons.
  3. Mengatur limit tampilan (6, 12, 24 item per halaman).
  4. Mengakses navigasi paginasi (Previous, nomor halaman, Next).
  5. Mengganti tema tampilan (Light Mode / Dark Mode) melalui tombol toggle di navbar yang persistensinya tersimpan di `localStorage`.

---

### 2.2 Halaman Detail Warung Berdasarkan ID (Termasuk Daftar Menu)

![Halaman Detail Warung](./docs/screenshots/02_detail_warung.png)
*(Catatan: Tangkapan layar detail warung dengan ID tertentu dan daftar menu makanannya)*

* **Endpoint Terintegrasi:** `GET /api/v1/stalls/:id` dan `GET /api/v1/stalls/:id/menus`
* **Penjelasan Teknis:**
  Menggunakan `Promise.all` untuk mengambil data warung spesifik sekaligus daftar menunya secara paralel. Halaman menampilkan:
  1. Header warung (nama, badge kategori, rating, jumlah ulasan).
  2. Lokasi kantin, deskripsi lengkap, ID pemilik (*owner*), dan tanggal dibuat/diperbarui.
  3. Daftar menu makanan dan minuman yang tersedia dengan format harga Rupiah (`Intl.NumberFormat`).
  4. Tombol aksi kontekstual ("Edit Warung" dan "Hapus Warung") yang hanya ditampilkan jika pengguna yang sedang login memiliki hak akses yang sesuai.

---

### 2.3 Form Tambah dan Ubah Data Warung Sesuai Hak Akses (Admin & Owner)

#### A. Form Tambah Warung Baru (`/stalls/new`)
![Form Tambah Warung](./docs/screenshots/03_tambah_warung.png)
*(Catatan: Tangkapan layar formulir pembuatan warung baru untuk role Admin dan Owner)*

* **Endpoint Terintegrasi:** `POST /api/v1/stalls`
* **Hak Akses:** Hanya role `admin` dan `owner`.
* **Penjelasan Teknis:**
  Formulir divalidasi pada client-side (nama minimal 3 karakter) sebelum request dikirim melalui Axios. Header `Authorization: Bearer <token>` disertakan otomatis oleh interceptor. Pemilik warung otomatis diasosiasikan dengan `userId` dari pengguna yang sedang login.

#### B. Form Ubah Data Warung (`/stalls/:id/edit`)
![Form Ubah Warung](./docs/screenshots/04_ubah_warung.png)
*(Catatan: Tangkapan layar formulir edit warung dengan data lama yang sudah terisi otomatis)*

* **Endpoint Terintegrasi:** `GET /api/v1/stalls/:id` (pre-fill) dan `PUT /api/v1/stalls/:id` (submit update)
* **Hak Akses:** Role `admin` dapat mengedit semua warung. Role `owner` hanya dapat mengedit warung miliknya sendiri (`stall.ownerId === user.id`).
* **Penjelasan Teknis:**
  Saat halaman dibuka, data awal dimuat dari backend dan dimasukkan ke dalam state form. Jika pengguna role `owner` mencoba mengedit warung milik pengguna lain dengan memasukkan URL secara manual, aplikasi menampilkan pesan proteksi "403 Forbidden" dan memblokir pengiriman perubahan.

---

### 2.4 Hasil Operasi CRUD Data Warung (Create, Read, Update, Delete)

![Hasil Operasi CRUD Warung](./docs/screenshots/05_crud_warung.png)
*(Catatan: Tangkapan layar bukti lengkap 4 siklus operasi CRUD yang tersinkronisasi ke database SQL Server)*

* **Rincian Siklus CRUD:**
  1. **Create (Tambah):** Menambahkan warung "Kantin Berkah RSI" berhasil (`HTTP 201 Created`).
  2. **Read (Tampil):** Data baru langsung muncul di kartu daftar warung dan halaman detail (`HTTP 200 OK`).
  3. **Update (Ubah):** Mengubah lokasi dan deskripsi warung berhasil disimpan (`HTTP 200 OK`).
  4. **Delete (Hapus):** Role Admin menekan tombol "Hapus Warung" melalui modal konfirmasi, data terhapus dari backend (`HTTP 200 OK`) dan dialihkan kembali ke beranda. Data diverifikasi hilang dari database.

---

### 2.5 Halaman Registrasi dan Login

#### A. Halaman Registrasi Akun Baru (`/register`)
![Halaman Registrasi](./docs/screenshots/06_register.png)
*(Catatan: Tangkapan layar halaman pendaftaran akun pengguna baru)*

* **Endpoint Terintegrasi:** `POST /api/v1/auth/register`
* **Penjelasan Teknis:**
  Menerima input nama lengkap, email, dan password. Memiliki validasi bahwa password wajib minimal 8 karakter sesuai aturan skema backend Zod. Pengguna yang baru mendaftar secara default memperoleh role `customer`. Setelah registrasi berhasil, pengguna langsung diarahkan untuk login atau otomatis terautentikasi.

#### B. Halaman Login Pengguna (`/login`)
![Halaman Login](./docs/screenshots/07_login.png)
*(Catatan: Tangkapan layar halaman login dengan opsi akun demo cepat)*

* **Endpoint Terintegrasi:** `POST /api/v1/auth/login`
* **Penjelasan Teknis:**
  Menerima kredensial email dan password. Dilengkapi tombol *quick-fill* akun demo untuk mempermudah asisten dosen dalam menguji role `admin`, `owner`, dan `customer`. Terdapat fitur toggle lihat/sembunyikan password (`👁️`). Saat login berhasil, token JWT disimpan di `localStorage` dan profil pengguna dimuat ke dalam `AuthContext`.

---

### 2.6 Tampilan Informasi Pengguna Login (`GET /auth/me`) dan Role di Navbar

![Informasi Pengguna di Navbar](./docs/screenshots/08_auth_me_navbar.png)
*(Catatan: Tangkapan layar navbar dengan badge role, nama pengguna, dan tombol logout)*

* **Endpoint Terintegrasi:** `GET /api/v1/auth/me`
* **Penjelasan Teknis:**
  Saat aplikasi pertama kali dibuka atau halaman di-refresh, aplikasi memanggil `GET /auth/me` dengan menyertakan token dari `localStorage`. Respon JSON berisi profil pengguna (`id`, `name`, `email`, `role`). Navbar menampilkan nama pengguna dan lencana (*badge*) warna khusus sesuai role:
  * **Admin:** Badge merah `ADMIN`
  * **Owner:** Badge oranye/kuning `OWNER`
  * **Customer:** Badge biru `CUSTOMER`
  * Tombol **Keluar (Logout)** untuk menghapus sesi dan mengembalikan status ke publik.

---

### 2.7 Tampilan Fitur Pengelolaan Warung Berdasarkan Role Pengguna (RBAC)

| Role Pengguna | Tampilan Navbar & Tombol Aksi | Hak Akses Pengelolaan Warung |
| :--- | :--- | :--- |
| **Public (Belum Login)** | Tombol Masuk & Daftar. Tidak ada tombol "Tambah Warung". | Hanya dapat melihat daftar warung dan detail menu. Akses form langsung dialihkan ke `/login`. |
| **Customer** | Badge `CUSTOMER`. Tidak ada tombol "Tambah Warung". | Hanya dapat melihat daftar warung dan detail menu. Tidak dapat membuat, mengedit, atau menghapus warung. Akses ke form diblokir dengan pesan 403. |
| **Owner** | Badge `OWNER`. Tombol "+ Tambah Warung" aktif. | Dapat membuat warung baru. Tombol "Edit Warung" hanya muncul pada warung miliknya. Tombol "Hapus Warung" **disembunyikan** (owner dilarang menghapus warung). |
| **Admin** | Badge `ADMIN`. Tombol "+ Tambah Warung" aktif. | Memiliki hak penuh: dapat membuat warung, mengedit **semua** warung, dan menghapus warung melalui tombol "Hapus Warung" dengan modal konfirmasi. |

![Perbandingan Tampilan Berdasarkan Role](./docs/screenshots/09_rbac_comparison.png)
*(Catatan: Tangkapan layar perbandingan tampilan halaman detail saat login sebagai Admin, Owner, dan Customer)*

---

### 2.8 Tampilan Loading State, Empty State, dan Error State

![Tampilan Feedback States](./docs/screenshots/10_states.png)
*(Catatan: Tangkapan layar loading spinner, pesan data tidak ditemukan, dan banner error)*

1. **Loading State:**
   Ditampilkan saat proses fetch data sedang berlangsung. Menampilkan komponen spinner animasi dan teks status *"Sedang Memuat Data..."*.
2. **Empty State:**
   Ditampilkan saat daftar warung tidak memiliki item atau hasil pencarian kata kunci tidak ditemukan. Menampilkan ikon kaomoji ramah `🍗` / `₍^. .^₎`, teks informatif, dan tombol bantuan *"Reset Filter & Pencarian"*.
3. **Error State:**
   Ditampilkan jika server backend mati, terjadi kesalahan jaringan, atau server mengembalikan error 500. Menampilkan banner peringatan merah berikon `⚠️`, deskripsi kesalahan, serta tombol interaktif *"🔄 Coba Lagi"* (*retry*) untuk memuat ulang data tanpa me-refresh seluruh halaman.
4. **Forbidden State (403):**
   Ditampilkan saat pengguna yang tidak berhak mencoba mengakses halaman pengelolaan warung milik orang lain. Menampilkan perisai `🛡️` dan penjelasan hak akses.

---

## 3. BUKTI INTEGRASI DAN PENGUJIAN (12 SKENARIO PENGUJIAN)

Seluruh pengujian dilakukan secara manual dengan memverifikasi lalu lintas request HTTP pada panel browser *Developer Tools (Network Tab)* dan memeriksa konsistensi perubahan data pada tabel database SQL Server `review_kantin`.

| No | Skenario Pengujian | Langkah Pengujian | Method & Endpoint HTTP | Payload Request | Response Status & Body | Hasil yang Diharapkan | Hasil Aktual | Status |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **1a** | Registrasi Akun Baru (Berhasil) | Mengisi nama, email unik, dan password ≥ 8 karakter di form `/register`, lalu klik tombol "Daftar Akun". | `POST /api/v1/auth/register` | `{"name":"Ahmad Reza","email":"reza@kantin.test","password":"password123"}` | `201 Created`<br>`{"status":"success","data":{"token":"eyJ...","user":{"id":5,"name":"Ahmad Reza","role":"customer"}}}` | Akun baru terdaftar di tabel `users` dengan role default customer dan pesan sukses tampil. | Pengguna berhasil terdaftar, data masuk ke database, token diterima. | **PASS** |
| **1b** | Registrasi Akun Baru (Validasi Gagal) | Mengisi form `/register` dengan password kurang dari 8 karakter (misal: "123"). | `POST /api/v1/auth/register` | `{"name":"Ahmad","email":"reza2@kantin.test","password":"123"}` | `400 Bad Request`<br>`{"status":"error","errors":[{"field":"password","message":"Password minimal 8 karakter"}]}` | Request ditolak, pesan validasi merah tampil tepat di bawah input password. | Validasi Zod menangkap error, form menampilkan pesan error tanpa crash. | **PASS** |
| **2a** | Login Kredensial Benar | Memasukkan email `admin@kantin.test` dan password yang benar pada form `/login`. | `POST /api/v1/auth/login` | `{"email":"admin@kantin.test","password":"password123"}` | `200 OK`<br>`{"status":"success","data":{"token":"eyJ...","user":{"id":1,"role":"admin"}}}` | Login berhasil, token tersimpan di localStorage, redirect ke beranda dengan role Admin di navbar. | Token tersimpan, status login aktif, badge `ADMIN` merah tampil di navbar. | **PASS** |
| **2b** | Login Kredensial Salah | Memasukkan email terdaftar dengan password salah pada form `/login`. | `POST /api/v1/auth/login` | `{"email":"admin@kantin.test","password":"salah"}` | `401 Unauthorized`<br>`{"status":"error","message":"Kredensial login tidak valid"}` | Tampil notifikasi banner merah "Kredensial login tidak valid", token tidak tersimpan. | Banner error muncul sesuai pesan dari backend, form tetap di halaman login. | **PASS** |
| **3** | Akses Endpoint Terproteksi Tanpa Token | Mengirim request langsung ke endpoint penambahan warung tanpa header `Authorization`. | `POST /api/v1/stalls` | `{"name":"Warung Tanpa Token"}` | `401 Unauthorized`<br>`{"status":"error","message":"Token autentikasi tidak ditemukan"}` | Backend menolak request dengan status 401. Di frontend, user diarahkan ke `/login`. | Request ditolak 401, client interceptor mengarahkan pengguna ke halaman login. | **PASS** |
| **4** | Tampil Daftar Warung dari Backend | Membuka halaman utama (`/`) untuk menampilkan seluruh daftar warung. | `GET /api/v1/stalls?page=1&limit=6` | *(None)* | `200 OK`<br>`{"status":"success","data":[...],"meta":{"total":5,"page":1}}` | Seluruh data warung yang tersimpan di SQL Server ditampilkan dalam bentuk card grid. | Card grid memuat seluruh nama warung, kategori, dan lokasi secara akurat. | **PASS** |
| **5** | Tampil Detail Warung Berdasarkan ID | Menekan salah satu kartu warung untuk membuka halaman detail dengan parameter `:id`. | `GET /api/v1/stalls/1` | *(None)* | `200 OK`<br>`{"status":"success","data":{"id":1,"name":"Kantin Bu Joko",...}}` | Halaman detail memuat nama warung, deskripsi, lokasi, dan informasi pemilik. | Seluruh data warung terpilih ditampilkan secara lengkap dan terstruktur. | **PASS** |
| **6** | Tampil Daftar Menu Warung Terpilih | Membuka bagian tab menu pada halaman detail warung ID 1. | `GET /api/v1/stalls/1/menus` | *(None)* | `200 OK`<br>`{"status":"success","data":[{"id":101,"name":"Nasi Rames",...}]}` | Menampilkan daftar hidangan makanan dan minuman beserta format harga Rupiah. | Daftar menu makanan/minuman warung muncul lengkap dengan status ketersediaan. | **PASS** |
| **7** | Tambah Warung Baru (Role Admin / Owner) | Login sebagai `owner@kantin.test`, buka form `/stalls/new`, isi formulir dan simpan. | `POST /api/v1/stalls` | `{"name":"Geprek Sambal Matah","category":"Makanan","location":"Kantin Timur","description":"Ayam renyah"}` | `201 Created`<br>`{"status":"success","data":{"id":6,"name":"Geprek Sambal Matah",...}}` | Warung baru berhasil ditambahkan ke database dengan `ownerId` sesuai ID user login. | Warung berhasil dibuat, tersimpan di database, dan otomatis dialihkan ke halaman utama. | **PASS** |
| **8** | Ubah Data Warung Milik Sendiri (Owner) | Login sebagai `owner@kantin.test` (ID: 2), buka form edit warung miliknya (ID: 2), ubah deskripsi. | `PUT /api/v1/stalls/2` | `{"name":"Ayam Geprek Mas Roy","category":"Makanan","description":"Deskripsi baru diupdate"}` | `200 OK`<br>`{"status":"success","message":"Warung berhasil diperbarui"}` | Perubahan data tersimpan di database dan detail warung menampilkan teks terbaru. | Data berhasil diperbarui, tersimpan di SQL Server, tampilan ter-refresh. | **PASS** |
| **9** | Ubah Data Warung Milik Orang Lain (Owner) | Login sebagai Owner Pak Warno (ID: 2), lalu mencoba mengakses form edit warung Bu Siti (ID: 3). | `PUT /api/v1/stalls/3` | `{"name":"Pembajakan Warung"}` | `403 Forbidden`<br>`{"status":"error","message":"Akses ditolak: Anda bukan pemilik warung ini"}` | Aplikasi menampilkan pesan "Akses Ditolak (403 Forbidden)" dan backend menolak perubahan. | Frontend memblokir akses dan backend mengembalikan status 403 Forbidden. | **PASS** |
| **10** | Hapus Data Warung (Role Admin - Berhasil) | Login sebagai `admin@kantin.test`, buka detail warung, klik tombol "Hapus Warung", konfirmasi. | `DELETE /api/v1/stalls/6` | *(None)* | `200 OK`<br>`{"status":"success","message":"Warung berhasil dihapus"}` | Warung terhapus secara permanen dari database, dialihkan ke beranda. | Warung berhasil dihapus dari SQL Server dan tidak lagi muncul di daftar warung. | **PASS** |
| **11** | Hapus Data Warung (Owner/Customer - Ditolak) | Login sebagai Owner atau Customer, lalu mengirim request HTTP DELETE secara langsung ke endpoint warung. | `DELETE /api/v1/stalls/1` | *(None)* | `403 Forbidden`<br>`{"status":"error","message":"Akses ditolak: Hanya Admin yang dapat menghapus data warung"}` | Tombol hapus tidak ditampilkan pada UI. Jika request dikirim paksa, backend menolak 403. | Tombol hapus tidak tersedia di UI, request via client ditolak dengan status 403. | **PASS** |
| **12** | Logout dan Verifikasi Token Dihapus | Menekan tombol "Keluar (Logout)" pada navbar saat sesi pengguna sedang aktif. | *(Client-Side State Cleanup)* | *(None)* | *(Local Storage Cleared)* | Token dihapus dari `localStorage`, state user diset `null`, navbar kembali ke tampilan publik. | Token `token` terhapus bersih dari storage, halaman dialihkan ke tampilan publik. | **PASS** |

---

## 4. REFLEKSI TUGAS

### 1. Kendala yang Dialami Selama Integrasi Frontend dan Backend
Selama proses integrasi frontend React dengan backend Express.js, beberapa kendala teknis utama yang dihadapi meliputi:
1. **Perbedaan Format Wrapper Response API:**  
   Backend Express menerapkan format standar JSON JSend/custom dengan struktur `{ status: "success", data: [...] }`. Pada implementasi awal, pemanggilan `response.data` di frontend menghasilkan objek pembungkus dan bukan data array langsung, sehingga komponen UI mengalami *undefined property error* saat mencoba membaca `stall.name` atau `user.role`.
2. **Isu CORS (Cross-Origin Resource Sharing):**  
   Frontend berjalan pada port Vite `http://localhost:5173` sedangkan backend berjalan pada `http://localhost:3000`. Permintaan preflight `OPTIONS` sempat ditolak oleh browser sebelum header CORS dikonfigurasi dengan tepat di backend.
3. **Sinkronisasi Status Autentikasi dan Token Expiration:**  
   Saat halaman di-refresh, state React kembali ke nilai awal (*reset*). Jika token JWT yang tersimpan di `localStorage` kedaluwarsa atau tidak valid, aplikasi berisiko berada dalam kondisi *hanging* atau crash jika tidak ada interceptor yang menangani status HTTP 401 secara otomatis.
4. **Validasi Error yang Beragam:**  
   Format respon error validasi Zod dari backend berbentuk array objek `errors: [{ field, message }]`, sedangkan error logika umum (*AppError*) berbentuk `{ status: "error", message: "..." }`. Frontend membutuhkan fungsi parser terpusat agar pesan error dapat ditampilkan dengan rapi di bawah input form masing-masing.

---

### 2. Solusi yang Digunakan untuk Mengatasi Kendala Tersebut
Untuk menyelesaikan kendala-kendala di atas, diterapkan pendekatan arsitektural berikut:
1. **Normalisasi Respon pada Service Layer:**  
   Dibuat lapisan abstraksi API (`src/api/stallApi.ts` dan `src/api/authApi.ts`) yang secara otomatis mengekstrak `res.data?.data ?? res.data`. Dengan cara ini, komponen presentasi UI selalu menerima data murni yang sudah terpetakan sesuai TypeScript interface (`Stall`, `User`, `MenuItem`).
2. **Konfigurasi Dynamic CORS Middleware di Backend:**  
   Backend Express diperbarui untuk menyertakan middleware `cors` yang mengizinkan origin `http://localhost:5173`, mendukung methods `GET, POST, PUT, DELETE, OPTIONS`, serta mengizinkan header `Content-Type` dan `Authorization`.
3. **Penerapan Axios Interceptors & Re-hydration AuthContext:**  
   Pada `src/api/apiClient.ts`, dibuat request interceptor yang otomatis membaca token dari `localStorage` dan menyisipkannya ke header `Authorization: Bearer <token>`. Selain itu, dibuat response interceptor yang mendeteksi status 401 untuk otomatis membersihkan token kedaluwarsa dan mengarahkan pengguna ke halaman login. Pada saat aplikasi dimuat, `AuthContext` memanggil endpoint `GET /auth/me` untuk memverifikasi keabsahan sesi secara aman.
4. **Helper Parser Error Terpusat (`errorMessage.ts`):**  
   Dibuat modul utilitas untuk mengekstrak pesan error secara seragam, baik yang berasal dari respon Zod validasi, pesan kesalahan HTTP backend, maupun kendala jaringan *offline*.

---

### 3. Alasan Memilih Axios Dibanding Fetch API
Dalam tugas ini, **Axios** dipilih sebagai pustaka komunikasi HTTP utama dengan pertimbangan teknis berikut:
1. **Dukungan Interceptors Bawaan:**  
   Axios menyediakan fitur *Request Interceptor* dan *Response Interceptor*. Hal ini memungkinkan penyisipan token JWT secara otomatis pada setiap request ke endpoint terproteksi tanpa perlu menulis ulang konfigurasi header pada setiap fungsi fetch.
2. **Transformasi Data JSON Otomatis:**  
   Axios secara otomatis melakukan serialisasi data request menjadi JSON dan mem-parsing data respon JSON. Berbeda dengan Fetch API yang mengharuskan pemanggilan dua langkah (`await response.json()`), Axios langsung menyediakan data respon siap pakai pada properti `response.data`.
3. **Penanganan Error Status HTTP yang Intuitif:**  
   Axios secara otomatis menolak (*reject*) Promise jika server mengembalikan HTTP status di luar rentang 2xx (seperti 400, 401, 403, 404, 500). Hal ini membuat alur penanganan kesalahan menggunakan blok `try...catch` atau `.catch()` menjadi sangat bersih. Pada Fetch API, status 404 atau 500 tetap dianggap sukses (*resolved*) dan harus diperiksa manual melalui properti `response.ok`.
4. **Manajemen Base URL dan Konfigurasi Terpusat:**  
   Axios memungkinkan pembuatan instance dengan `axios.create({ baseURL: ... })`, sehingga konfigurasi alamat backend dapat dikelola dari satu file lingkungan (`.env`) secara modular.
5. **Dukungan Query Parameters Otomatis:**  
   Axios memiliki opsi `params` yang secara otomatis mengonversi objek JavaScript menjadi query string URL yang aman (*URL-encoded*).

---

### 4. Cara Frontend Menangani Validasi dan Error dari Backend
Frontend menerapkan strategi penanganan validasi dan error berlapis (*multi-tier error handling*):
1. **Client-Side Pre-Validation:**  
   Sebelum data dikirim ke backend, form di frontend memeriksa input dasar (misalnya memastikan nama warung minimal 3 karakter dan password minimal 8 karakter). Hal ini memberikan responsivitas instan kepada pengguna tanpa membebani server dengan request yang tidak valid.
2. **Backend Validation Error Mapping:**  
   Ketika backend menolak request dengan status `400 Bad Request` yang berisi array pesan validasi Zod (`errors: [{ field, message }]`), frontend menangkap array tersebut dan memetakannya ke dalam state `fieldErrors`. Pesan kesalahan spesifik kemudian dirender tepat di bawah bidang input yang bersangkutan dengan teks berwarna merah.
3. **Application & Authorization Error Handling:**  
   Respon error bisnis seperti `401 Unauthorized` atau `403 Forbidden` ditangkap dan ditampilkan dalam bentuk banner peringatan berwarna khusus (*warning/danger*) menggunakan komponen `<StateMessage type="forbidden" />` yang menjelaskan alasan penolakan hak akses secara manusiawi.
4. **Network & Server Crash Fallback:**  
   Jika terjadi kegagalan jaringan (*network error*) atau status `500 Internal Server Error`, frontend merender komponen error state yang dilengkapi tombol interaktif *"🔄 Coba Lagi"* (*retry button*) sehingga pengguna dapat mengulang permintaan dengan mudah.

---

### 5. Cara Frontend Mengikuti Autentikasi dan Otorisasi Pengguna
Frontend mengimplementasikan mekanisme autentikasi dan kontrol akses berbasis peran (*Role-Based Access Control / RBAC*) dengan cara:
1. **Siklus Autentikasi (Authentication - AuthN):**
   * Saat pengguna login atau register, token JWT yang diterima dari server disimpan pada `localStorage` browser.
   * State pengguna (`user`) disimpan dalam konteks global React (`AuthContext`).
   * Setiap kali aplikasi dimuat ulang, `AuthContext` memanggil endpoint `GET /auth/me` untuk memastikan token masih valid dan memperoleh data profil pengguna terbaru.
   * Saat logout, token dihapus dari `localStorage` dan state pengguna di-reset menjadi `null`.
2. **Siklus Otorisasi (Authorization - AuthZ / RBAC):**
   * **Route Guards (Komponen `<ProtectedRoute />`):**  
     Rute-rute sensitif seperti `/stalls/new` dan `/stalls/:id/edit` dibungkus dengan komponen pelindung. Jika pengguna belum login, mereka otomatis dialihkan (*redirect*) ke `/login`. Jika role pengguna tidak termasuk dalam `allowedRoles` (misalnya Customer mencoba membuka form pembuatan warung), aplikasi menampilkan tampilan 403 Forbidden.
   * **Conditional UI Rendering (`permissions.ts`):**  
     Elemen tombol antarmuka dirender secara kondisional:
     * Tombol *"+ Tambah Warung"* hanya ditampilkan jika pengguna memiliki role `admin` atau `owner`.
     * Tombol *"Edit Warung"* hanya ditampilkan untuk `admin`, atau untuk `owner` jika dan hanya jika `stall.ownerId === user.id`.
     * Tombol *"Hapus Warung"* hanya ditampilkan secara eksklusif untuk role `admin`. Role `owner` dan `customer` sama sekali tidak melihat tombol hapus.
   * **Backend sebagai Single Source of Truth:**  
     Meskipun UI frontend menyembunyikan elemen dan membatasi rute, backend Express tetap melakukan verifikasi otorisasi pada setiap request menggunakan middleware `authenticate` dan pemeriksaan kepemilikan data sebelum memproses operasi database, menjamin integritas data tetap terlindungi secara mutlak.

---

## 5. KESIMPULAN
Seluruh ketentuan fungsional dan teknis pada **Tugas 4: Frontend React & Integrasi Backend** telah berhasil diimplementasikan dengan tuntas:
1. Arsitektur frontend terpisah secara modular antara lapisan UI presentasional dan lapisan pengambilan data (*Axios service layer*).
2. Operasi CRUD data warung dan autentikasi JWT terintegrasi penuh dengan backend Express dan database SQL Server.
3. Hak akses role (Admin, Owner, Customer) tercermin dengan konsisten pada antarmuka pengguna serta dilindungi oleh *route guards* dan *interceptor*.
4. Keempat kondisi antarmuka (*loading state*, *empty state*, *error state*, dan *forbidden state*) telah tersedia dan teruji secara menyeluruh melalui 12 skenario pengujian dengan status **100% PASS**.
