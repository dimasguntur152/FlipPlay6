# FlipPlay - Demo Modul 6

Proyek ini adalah integrasi frontend (HTML + JavaScript murni) dengan REST API FlipPlay (Laravel) dari Demo Modul 4-5.

## Struktur Folder

- `modul 45/` — Backend Laravel FlipPlay (API)
- `modul 6/` — Frontend HTML + JS

## Cara Menjalankan

### Backend (Laravel)
1. Masuk ke folder `modul 45`.
2. Pastikan MySQL (XAMPP) menyala dan database `flip_play_db` sudah ada.
3. Jalankan `php artisan serve` (server di `http://127.0.0.1:8000`).
4. Pastikan symlink storage sudah dibuat: `php artisan storage:link`.

### Frontend
1. Buka folder `modul 6` di VS Code.
2. Buka `index.html` dengan Live Server (atau browser).
3. Pastikan CORS di backend (`config/cors.php`) mengizinkan: `allowed_origins => ['*']`.

## Akun Demo

| Role | Email | Password |
| :--- | :--- | :--- |
| Creator | creator@flip.com | password123 |
| User | user@flip.com | password123 |

## Fitur
- Register & Login (JWT)
- Menampilkan daftar media (dengan cover)
- Creator Studio (khusus creator): tambah, hapus media, upload cover
- Error handling (401, 403, 422)
- Loading state