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
  Video `.mp4` yang ditaruh di `files/` otomatis bisa diputar lewat tombol **Lihat**. Sebelum diunggah, jalankan
  `ffmpeg -i asli.mp4 -c copy -movflags +faststart baru.mp4` agar video langsung mulai diputar tanpa menunggu unduh penuh.
- **Game dan panduan mandiri:** folder `games/` dan `panduan/` berisi halaman HTML yang berdiri sendiri (satu file,
  tanpa tautan keluar). Daftarkan di `FILES` dengan `url` dan `lihat` yang sama-sama menunjuk ke file itu.

## Tampilan

Aturan warna, huruf, dan animasi ada di `DESIGN.md` (gaya Putih + Biru listrik, maskot Kura-Bot).
Situs statis biasa (HTML, CSS, JavaScript), tanpa proses build.

## Skill Claude untuk guru

Folder `skill/media-ajar-dasar-robot-amr/` berisi isi skill Claude "Media Ajar Dasar Robot AMR" versi **umum**: `SKILL.md`, 10 file referensi
(sensor, aktuator, komunikasi ROS, perintah dan package ROS, contoh kode, navigasi, simulasi TurtleBot3 ROS 1 di Docker, dan lainnya),
serta skrip pemeriksa kredit. Skill ini hanya berisi konsep; detail robot dan jaringan sekolah tidak ada di sini (dan tidak boleh ditambahkan ke repo publik).
Setiap media yang dibuat dengan skill ini wajib memuat kredit "Dikembangkan oleh SMK Telkom Jakarta · Didukung Program Bantuan PjBL Tahap 2 Kemendikdasmen".
Versi siap pasang ada di `files/media-ajar-dasar-robot-amr.skill` (file ZIP berisi folder yang sama). Kalau isi skill diubah,
buat ulang file `.skill`: `cd skill && zip -r ../files/media-ajar-dasar-robot-amr.skill media-ajar-dasar-robot-amr`.
