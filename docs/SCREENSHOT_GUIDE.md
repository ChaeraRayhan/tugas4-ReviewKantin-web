# PANDUAN PENGAMBILAN SCREENSHOT & FINALISASI LAPORAN PDF
## TUGAS 4: FRONTEND REACT & INTEGRASI BACKEND (REVIEW KANTIN)

Dokumen ini berisi panduan praktis langkah demi langkah untuk menjalankan aplikasi, mengambil tangkapan layar (*screenshot*) yang dibutuhkan, dan mencetak laporan menjadi file PDF resmi dengan format penamaan **`NIM_Nama.pdf`**.

---

### LANGKAH 1: MENJALANKAN APLIKASI

Buka dua jendela terminal (PowerShell atau Command Prompt):

#### Terminal 1 — Menjalankan Backend (Pilih salah satu opsi):
* **Opsi A (Backend Resmi dengan SQL Server):**
  ```powershell
  cd "D:\Semester 3\P RSI\Kumpulan_Tugas_RSI\tugas4-ReviewKantin-api"
  npm run dev
  ```
  *Server Express akan berjalan di `http://localhost:3000` tersambung ke database SQL Server `review_kantin`.*

* **Opsi B (Mock Backend Mandiri — Tanpa Memerlukan SQL Server Aktif):**
  ```powershell
  cd "D:\Semester 3\P RSI\Kumpulan_Tugas_RSI\tugas4-ReviewKantin-web"
  npm run mock
  ```
  *Server simulasi ringan akan berjalan di `http://localhost:3000` dengan data contoh lengkap untuk Admin, Owner, dan Customer.*

#### Terminal 2 — Menjalankan Frontend React:
```powershell
cd "D:\Semester 3\P RSI\Kumpulan_Tugas_RSI\tugas4-ReviewKantin-web"
npm run dev
```
*Frontend akan otomatis terbuka atau dapat diakses di browser pada alamat **`http://localhost:5173`**.*

---

### LANGKAH 2: DAFTAR SCREENSHOT YANG HARUS DIAMBIL

Simpan hasil tangkapan layar ke folder `tugas4-ReviewKantin-web/docs/screenshots/` dengan nama file berikut:

| No | Nama File | Halaman / URL | Hal yang Harus Ditampilkan di Screenshot |
| :-: | :--- | :--- | :--- |
| 1 | `01_daftar_warung.png` | `http://localhost:5173/` | Grid kartu warung yang dimuat dari backend, tombol filter kategori (Semua, Makanan, Minuman, Snack), kotak pencarian, dan pagination. |
| 2 | `02_detail_warung.png` | `http://localhost:5173/stalls/1` | Header detail warung (nama, rating, deskripsi, lokasi, pemilik) dan daftar menu makanan/minuman dengan harga Rupiah. |
| 3 | `03_tambah_warung.png` | `http://localhost:5173/stalls/new` | Formulir tambah warung baru saat login sebagai Admin atau Owner. |
| 4 | `04_ubah_warung.png` | `http://localhost:5173/stalls/2/edit` | Formulir ubah data warung dengan data lama yang sudah terisi otomatis (login sebagai Pak Warno pemilik warung ID 2 atau Admin). |
| 5 | `05_crud_warung.png` | `http://localhost:5173/stalls/1` | Modal dialog konfirmasi penghapusan warung saat tombol "Hapus Warung" ditekan oleh Admin. |
| 6 | `06_register.png` | `http://localhost:5173/register` | Tampilan form pendaftaran akun baru dengan kolom nama, email, dan password. |
| 7 | `07_login.png` | `http://localhost:5173/login` | Tampilan form login yang memperlihatkan tombol *quick-fill* akun demo (Admin, Owner, Customer). |
| 8 | `08_auth_me_navbar.png` | `http://localhost:5173/` | Navbar saat login yang menampilkan nama pengguna dan badge role (`ADMIN`, `OWNER`, atau `CUSTOMER`). |
| 9 | `09_rbac_comparison.png` | `http://localhost:5173/` | Bukti perbedaan role: saat login sebagai Owner, tombol "Hapus Warung" tidak muncul; atau saat Owner membuka URL edit warung milik orang lain, muncul banner perisai 403 Forbidden. |
| 10 | `10_states.png` | `http://localhost:5173/` | Tampilan status: Empty state kaomoji `🍗` saat mencari nama warung acak yang tidak ada, atau Error state dengan tombol "🔄 Coba Lagi" saat backend dimatikan sementara. |

> **Tips Cepat Mengambil Screenshot di Windows:**  
> Tekan kombinasi tombol **`Windows + Shift + S`** di keyboard, pilih area layar browser yang diinginkan, lalu simpan file gambar ke folder `docs/screenshots/`.

---

### LANGKAH 3: MENCETAK LAPORAN MENJADI `NIM_Nama.pdf`

1. Buka file **`LAPORAN_TUGAS4_NIM_NAMA.html`** di browser Google Chrome atau Microsoft Edge:
   ```
   D:\Semester 3\P RSI\Kumpulan_Tugas_RSI\tugas4-ReviewKantin-web\LAPORAN_TUGAS4_NIM_NAMA.html
   ```
2. Anda dapat mengedit Nama, NIM, dan tautan GitHub Anda langsung di file HTML atau markdown tersebut.
3. Tekan **`Ctrl + P`** pada keyboard untuk membuka menu pencetakan.
4. Pada opsi pengaturan cetak:
   * **Destination (Tujuan):** Pilih **Save as PDF** (*Simpan sebagai PDF*).
   * **Paper Size (Ukuran Kertas):** Pilih **A4**.
   * **Margins (Margin):** Pilih **Default**.
   * **Options (Opsi):** Centang **Background graphics** (*Grafik latar belakang*) agar badge warna, tabel, dan latar kartu tampil sempurna.
5. Klik **Save** (*Simpan*) dan beri nama file sesuai ketentuan:  
   **`[NIM]_[Nama].pdf`** (Contoh: `2300018001_BudiSantoso.pdf`).

---

### LANGKAH 4: CHECKLIST PENGUMPULAN TUGAS (SECTION G PDF)

Sebelum mengumpulkan ke Google Classroom / sistem praktikum, pastikan:
- [x] Backend Express + Drizzle SQL Server berfungsi di folder `tugas4-ReviewKantin-api`
- [x] Frontend React TypeScript Vite berfungsi di folder `tugas4-ReviewKantin-web`
- [x] Integrasi menggunakan pustaka **Axios** dengan interceptor JWT
- [x] Tersedia `README.md` dan `.env.example` pada kedua repositori (tanpa mengekspos password sensitif)
- [x] Repositori GitHub telah dibuat dan disetel menjadi **Public**
- [x] File laporan telah diekspor menjadi format PDF dengan nama file **`NIM_Nama.pdf`**
- [x] Laporan memuat Identitas, Bukti Implementasi, Tabel 12 Skenario Pengujian (PASS), dan 5 Jawaban Refleksi
