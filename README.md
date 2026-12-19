# Media Ajar Robot AMR · SMK Telkom Jakarta

Web utama media ajar robot AMR Prodi TJKT: 5 bab, laporan kegiatan bantuan, dan file sumber.
Tayang di GitHub Pages: https://prodi-ts.github.io/robotics/

## Cara menambah isi (tanpa mengubah tampilan)

Semua isi ada di `data.js`.

- **Bab punya web baru:** isi `url` pada bab itu. Label berubah sendiri dari "Segera hadir" menjadi "Tersedia".
- **Laporan kegiatan:** taruh foto/infografis/video di `assets/laporan/`, lalu tambah baris di `LAPORAN`
  (contoh ada di komentar). Video YouTube cukup ditulis di `url`.
- **File unduhan:** taruh file di `files/` (atau pakai tautan), lalu tambah baris di `FILES`.
  File di atas 100 MB tidak bisa masuk repo GitHub; pakai tautan Google Drive atau GitHub Release.

## Tampilan

Aturan warna, huruf, dan animasi ada di `DESIGN.md` (gaya Putih + Biru listrik, maskot Kura-Bot).
Situs statis biasa (HTML, CSS, JavaScript), tanpa proses build.
