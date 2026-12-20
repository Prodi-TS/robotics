/*
  ISI WEB — ubah file ini untuk menambah bab, laporan, atau file unduhan.
  Tampilan tidak perlu diubah.
*/

// 5 bab utama. Isi `url` jika bab sudah punya web; kosongkan ('') jika belum.
window.BAB = [
  {
    no: '01',
    judul: 'Embedded System & ROS',
    ringkas: 'Mikrokontroler, sensor, dan dasar ROS 2: node, topic, dan message.',
    ikon: 'chip',
    url: '',
  },
  {
    no: '02',
    judul: 'Navigasi Otonom & Pemetaan Lingkungan',
    ringkas: 'Robot membuat peta ruangan dan bergerak sendiri menuju tujuan.',
    ikon: 'map',
    url: '',
  },
  {
    no: '03',
    judul: 'Computer Vision',
    ringkas: 'Kamera, olah gambar, deteksi objek, pengujian, dan analisis penglihatan robot.',
    ikon: 'eye',
    url: 'https://prodi-ts.github.io/camvision/',
  },
  {
    no: '04',
    judul: 'Arm Robot & Object Handling',
    ringkas: 'Lengan robot mengambil, memindahkan, dan meletakkan benda.',
    ikon: 'arm',
    url: '',
  },
  {
    no: '05',
    judul: 'Integrasi dan Optimasi Sistem Robot',
    ringkas: 'Menggabungkan semua bagian menjadi satu robot AMR yang bekerja utuh.',
    ikon: 'gear',
    url: '',
  },
];

/*
  Laporan kegiatan bantuan (dari SMK Telkom Jakarta).
  jenis: 'foto' | 'infografis' | 'video'
  file: taruh gambar/video di folder assets/laporan/ lalu tulis jalurnya, mis. 'assets/laporan/serah-terima.jpg'
  video: boleh juga tautan YouTube di `url`.
  Contoh:
  { jenis: 'foto', judul: 'Serah terima unit robot', tanggal: '2026-12-10', file: 'assets/laporan/serah-terima.jpg', ket: 'Penyerahan 5 unit AMR ke Lab TJKT.' },
*/
window.LAPORAN = [];

/*
  File sumber yang bisa diunduh.
  bab: '01'–'05', atau 'umum'
  jenis: label singkat (maks. 7 huruf), mis. 'ZIP' | 'PDF' | 'VIDEO' | 'GAMBAR' | 'PPTX' | 'GAME' | 'PANDUAN' | 'SKILL' | 'DATA' | 'KODE'
  Tombol "Lihat" muncul otomatis untuk PDF, gambar, dan video. Untuk file lain (mis. ZIP),
  isi `lihat` dengan alamat yang bisa dibuka di browser, misalnya halaman repo GitHub-nya.
  Contoh:
  { nama: 'Modul Bab 1 Embedded System', bab: '01', jenis: 'PDF', ukuran: '4 MB', versi: 'v1.0', url: 'files/modul-bab1.pdf' },
*/
window.FILES = [
  /* ---------- Bab 01 ---------- */
  {
    nama: 'Video pembelajaran: Fungsi Catu Daya pada Robot (3 menit)',
    bab: '01',
    jenis: 'VIDEO',
    ukuran: '19 MB',
    versi: 'v1.0',
    url: 'files/video-fungsi-catu-daya-robot.mp4',
  },
  {
    nama: 'Infografis Spesifikasi Teknis dan Standardisasi AMR',
    bab: '01',
    jenis: 'GAMBAR',
    ukuran: '1,8 MB',
    versi: 'v1.0',
    url: 'files/infografis-spesifikasi-robot-amr.png',
  },
  {
    nama: 'Slide Spesifikasi Robot AMR (PowerPoint, bisa diedit)',
    bab: '01',
    jenis: 'PPTX',
    ukuran: '1,8 MB',
    versi: 'v1.0',
    url: 'files/spesifikasi-robot-amr-infografis.pptx',
  },
  {
    nama: 'Game kuis: Differensiasi Sensor Robot (22 soal, 3 level)',
    bab: '01',
    jenis: 'GAME',
    ukuran: '24 KB',
    versi: 'v1.0',
    url: 'games/differensiasi-sensor-robot.html',
    lihat: 'games/differensiasi-sensor-robot.html',
  },
  {
    nama: 'Panduan install Ubuntu 26.04 LTS untuk belajar ROS 2',
    bab: '01',
    jenis: 'PANDUAN',
    ukuran: '21 KB',
    versi: 'v1.0',
    url: 'panduan/install-ubuntu-26-04.html',
    lihat: 'panduan/install-ubuntu-26-04.html',
  },
  /* ---------- Umum ---------- */
  {
    nama: 'Skill Claude: Media Ajar Dasar Robot AMR, umum (sensor, aktuator, ROS, simulasi TurtleBot3 di Docker)',
    bab: 'umum',
    jenis: 'SKILL',
    ukuran: '36 KB',
    versi: 'v2.0',
    url: 'files/media-ajar-dasar-robot-amr.skill',
    lihat: 'https://github.com/Prodi-TS/robotics/tree/main/skill/media-ajar-dasar-robot-amr',
  },
  /* ---------- Bab 02 ---------- */
  {
    nama: 'Slide Pengenalan Traditional Robot, AGV, dan AMR (PowerPoint)',
    bab: '02',
    jenis: 'PPTX',
    ukuran: '12 MB',
    versi: 'v1.0',
    url: 'files/pengenalan-traditional-robot-agv-amr.pptx',
  },
  /* ---------- Bab 03 ---------- */
  {
    nama: 'Kode sumber web Lab Maya Penglihatan Robot (lab virtual)',
    bab: '03',
    jenis: 'ZIP',
    ukuran: '',
    versi: 'terbaru',
    url: 'https://github.com/Prodi-TS/camvision/archive/refs/heads/main.zip',
    lihat: 'https://github.com/Prodi-TS/camvision',
  },
  {
    nama: 'Petunjuk memakai web Lab Maya Penglihatan Robot di sekolah Anda',
    bab: '03',
    jenis: 'PDF',
    ukuran: '190 KB',
    versi: 'v1.0',
    url: 'files/petunjuk-lab-maya-penglihatan-robot.pdf',
  },
];
