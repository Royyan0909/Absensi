# Sistem Absensi QR Code

Project ini adalah **sistem absensi berbasis QR Code** menggunakan **Node.js** dan **SQLite**.  
Absensi dilakukan dengan cara scan QR, lalu data disimpan otomatis ke database.

Project ini dibuat untuk **pembelajaran dan simulasi**, khususnya untuk siswa SMK.

---

## Fitur
- Absensi menggunakan QR Code
- Backend Node.js + Express
- Database SQLite (ringan & otomatis)
- API absensi
- Bisa dijalankan lokal / Docker

---

## Teknologi
- Node.js
- Express.js
- SQLite
- HTML & JavaScript
- Docker (opsional)

---

## Cara Menjalankan
1. Clone repository
2. Install dependency
3. Setup environment
4. Jalankan server

npm install
cp .env.example .env
node src/server.js

Server berjalan di:

http://localhost:3000
Database

Menggunakan SQLite

File database tidak disertakan

Database akan dibuat otomatis saat server dijalankan

Tidak perlu setup manual

API Endpoint (Contoh)

GET /api/absensi → ambil data absensi

POST /api/absen → simpan absensi

Alur Sistem

User scan QR Code

Data dikirim ke server

Server memvalidasi

Data disimpan ke database

Catatan

node_modules, database, .env, dan file log tidak diupload

QR siswa asli tidak disertakan

Repository ini hanya berisi source code

## Cara Menjalankan Program Sistem Absensi QR Code

- Pertama, buka folder project sistem absensi.
- Pastikan Node.js sudah terinstall di komputer.

- Setelah itu buka Command Prompt / Terminal di folder project.

- Jalankan server utama dengan perintah:
- node src/server.js
- Server ini berfungsi sebagai backend dan harus dijalankan terlebih dahulu.

- Jika server berhasil berjalan, sistem dapat diakses melalui browser dengan alamat:
http://localhost:3000

- Untuk membuat QR Code siswa, jalankan file:
node src/cli/generate_qr.js
- File ini digunakan untuk menghasilkan QR Code berdasarkan data siswa.

- Untuk memasukkan data siswa dari file CSV ke database, jalankan:
node src/cli/import_csv.js

- Untuk mencetak QR Code siswa, jalankan:
node src/cli/print_qr.js

- Untuk melihat rekap data absensi, jalankan:
node src/cli/rekap.js

- Jika ingin mereset data absensi hari ini, jalankan:
node src/cli/reset_today.js

- Semua perintah dijalankan melalui terminal dan database akan dibuat otomatis oleh sistem.