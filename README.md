# FlipPlay

**FlipPlay** adalah aplikasi web manajemen dan katalog media (Anime, Movie, dan lainnya) yang mengintegrasikan REST API backend berbasis **Laravel 12 + JWT Authentication** (`modul 45/`) dengan frontend berbasis **HTML & JavaScript murni** (`modul 6/`).

## Struktur Proyek

- `modul 45/` — Backend REST API FlipPlay (Laravel 12, JWT Auth, Role Middleware, Upload Storage).
- `modul 6/` — Frontend FlipPlay (HTML, CSS, dan Vanilla JavaScript dengan Fetch API).
- `API_DOCS.md` — Dokumentasi daftar endpoint REST API FlipPlay.

---

## Instalasi, Konfigurasi, dan Cara Menjalankan

### Prasyarat
- PHP `>= 8.2`
- Composer
- Web browser (disarankan menggunakan ekstensi **Live Server** di VS Code untuk frontend)

### 1. Setup Backend (`modul 45/`)
1. Masuk ke direktori backend:
   ```bash
   cd "modul 45"
   ```
2. Install seluruh dependensi PHP:
   ```bash
   composer install
   ```
3. Salin file konfigurasi `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
4. Generate application key dan JWT secret key:
   ```bash
   php artisan key:generate
   php artisan jwt:secret
   ```
5. Atur koneksi database pada file `.env` (dapat menggunakan SQLite default atau MySQL sesuai kebutuhan), lalu jalankan migrasi dan seeder:
   ```bash
   php artisan migrate --seed
   php artisan db:seed --class=CreatorSeeder
   ```
6. Buat symbolic link agar file gambar cover di `storage/app/public` dapat diakses publik:
   ```bash
   php artisan storage:link
   ```
7. Jalankan server Laravel:
   ```bash
   php artisan serve
   ```
   Backend API akan berjalan di `http://127.0.0.1:8000`.

### 2. Setup Frontend (`modul 6/`)
1. Pastikan `API_BASE_URL` pada `modul 6/api.js` mengarah ke `http://127.0.0.1:8000/api`.
2. Buka folder `modul 6/` di VS Code.
3. Jalankan `modul 6/index.html` menggunakan **Live Server** (atau buka melalui browser).

### Akun Demo (Hasil Seeder)

| Role | Email | Password |
| :--- | :--- | :--- |
| Creator | `creator@flip.com` | `password123` |
| User | `dimas@flip.com` | `password123` |
| User | `shafa@flip.com` | `password123` |
| User | `sasti@flip.com` | `password123` |

---

## Daftar Fitur & Cara Penggunaan

### 1. Registrasi & Login (JWT Authentication)
- **Registrasi (`modul 6/register.html`)**: Klik **Register** di halaman utama, isi nama, email, dan password (dengan konfirmasi), lalu submit. Akun baru otomatis mendapatkan role `user`.
- **Login (`modul 6/login.html`)**: Masukkan email dan password. Setelah berhasil, token JWT dan `userRole` disimpan ke `localStorage` dan pengguna diarahkan ke `index.html`.
- **Logout**: Klik tombol **Logout** pada navbar untuk membatalkan token di server (`POST /api/auth/logout`) dan menghapus sesi di browser.

### 2. Katalog Media Publik (`modul 6/index.html`)
- Menampilkan daftar seluruh media (judul, jenis, genre, dan gambar cover) dari endpoint `GET /api/media`.
- Dilengkapi status *loading* (`Memuat data...`) selama proses pengambilan data berlangsung.

### 3. Creator Studio (`modul 6/creator.html` — Khusus Role `creator`)
- Pengguna yang login dengan role `creator` akan melihat tombol **Creator Studio** di navbar.
- **Tambah Media**: Isi form **Judul**, **Jenis**, **Genre**, dan pilih gambar **Cover**, lalu klik **Simpan** (`POST /api/media`).
- **Hapus Media**: Klik tombol **Hapus** pada baris tabel media yang ingin dihapus, lalu konfirmasi (`DELETE /api/media/{id}`).

### 4. Endpoint API Lanjutan (`modul 45/`)
Selain fitur yang sudah terhubung di antarmuka frontend, backend juga menyediakan endpoint berikut (lihat `API_DOCS.md` untuk detail):
- Pencarian media berdasarkan judul (`GET /api/media?search=...`) dan detail media (`GET /api/media/{id}`).
- Pembaruan data & cover media (`PATCH /api/media/{id}`).
- Manajemen koleksi media user (`POST /api/media/{id}/add-to-collection` dan `POST /api/media/{id}/remove-from-collection`).

### 5. Otorisasi & Penanganan Error (`401`, `403`, `422`)
- **401 Unauthorized**: Jika token tidak valid, sudah logout, atau kedaluwarsa saat memanggil endpoint terproteksi, `apiFetch()` di `modul 6/api.js` otomatis menghapus token dari `localStorage`, menampilkan peringatan *"Sesi berakhir, silakan login ulang."*, dan mengarahkan ke `login.html`.
- **403 Forbidden**: Pengguna tanpa role `creator` dicegah mengakses `creator.html` oleh `guardCreatorPage()` di frontend maupun middleware `role:creator` di backend.
- **422 Unprocessable Entity**: Kesalahan validasi input pada form media ditampilkan langsung di bawah masing-masing kolom input.
