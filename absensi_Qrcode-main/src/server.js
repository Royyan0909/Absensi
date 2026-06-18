const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// Koneksi Database
const db = new sqlite3.Database("./data/absensi.db", (err) => {
  if (err) {
    console.error("Gagal konek DB:", err.message);
  } else {
    console.log("✅ Terhubung ke database SQLite.");
  }
});

// Jalankan Server
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
