const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const db = new sqlite3.Database(path.join(__dirname, "../../absensi.db"));
const tgl = new Date().toISOString().slice(0, 10);
db.run("DELETE FROM absensi WHERE tanggal = ?", [tgl], function (err) {
  if (err) throw err;
  console.log(`Terhapus ${this.changes} record absensi hari ini`);
  db.close();
});