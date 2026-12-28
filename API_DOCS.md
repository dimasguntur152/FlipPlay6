# Dokumentasi Endpoint API FlipPlay

Base URL: `http://127.0.0.1:8000/api`

## Auth

| Method | Endpoint | Auth | Role | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| POST | `/auth/register` | Public | - | Mendaftarkan user baru (role default: user) |
| POST | `/auth/login` | Public | - | Login, mengembalikan token JWT |
| GET | `/auth/me` | Bearer Token | user, creator | Mengambil data user yang sedang login |
| POST | `/auth/logout` | Bearer Token | user, creator | Logout, membatalkan token |

## Media

| Method | Endpoint | Auth | Role | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| GET | `/media` | Public | - | Menampilkan semua media |
| GET | `/media/{id}` | Public | - | Menampilkan detail media |
| POST | `/media` | Bearer Token | creator | Menambah media (dengan upload cover) |
| PATCH | `/media/{id}` | Bearer Token | creator | Mengubah media |
| DELETE | `/media/{id}` | Bearer Token | creator | Menghapus media |
| POST | `/media/{id}/add-to-collection` | Bearer Token | creator | Menambah media ke koleksi |
| POST | `/media/{id}/remove-from-collection` | Bearer Token | creator | Menghapus media dari koleksi |