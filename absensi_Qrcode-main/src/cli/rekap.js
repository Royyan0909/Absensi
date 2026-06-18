#!/usr/bin/env node
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");
const PDFDocument = require("pdfkit");

const db = new sqlite3.Database(path.join(__dirname, "../../absensi.db"));
const [,, bulan, tahun, fmt = "csv"] = process.argv; // yyyy-mm
if (!bulan || !tahun) {
  console.log("Usage: node rekap.js 2026 01 [csv|pdf]");
  process.exit(1);
}
const start = `${tahun}-${bulan}-01`;
const end = `${tahun}-${bulan}-31`;

const sql = `
  SELECT siswa.nama, siswa.kelas, absensi.tanggal, absensi.jam
  FROM absensi
  JOIN siswa ON siswa.id = absensi.siswa_id
  WHERE absensi.tanggal BETWEEN ? AND ?
  ORDER BY absensi.tanggal, siswa.kelas, siswa.nama
`;

db.all(sql, [start, end], (err, rows) => {
  if (err) throw err;
  const file = `rekap_${tahun}${bulan}.${fmt}`;
  if (fmt === "csv") {
    const header = "nama,kelas,tanggal,jam\n";
    const body = rows.map(r => `${r.nama},${r.kelas},${r.tanggal},${r.jam}`).join("\n");
    fs.writeFileSync(file, header + body);
    console.log("CSV selesai:", file);
  } else {
    const doc = new PDFDocument();
    doc.pipe(fs.createWriteStream(file));
    doc.fontSize(12).text(`Rekap Absensi ${tahun}-${bulan}`, 100, 50);
    let y = 100;
    rows.forEach(r => {
      if (y > 700) { doc.addPage(); y = 50; }
      doc.text(`${r.tanggal}  ${r.jam}  ${r.nama}  ${r.kelas}`, 50, y);
      y += 15;
    });
    doc.end();
    console.log("PDF selesai:", file);
  }
  db.close();
});