# Navigasi AMR: peta, lokalisasi, dan perencanaan jalan (konsep)

AMR (Autonomous Mobile Robot) menentukan jalannya sendiri di lingkungan yang berubah, berbeda dengan AGV yang mengikuti jalur tetap. Untuk itu robot harus menjawab tiga pertanyaan.

| Pertanyaan | Jawaban teknis | Contoh di ROS 1 |
|---|---|---|
| Seperti apa ruangan ini? | **SLAM**: membuat peta | `gmapping` |
| Aku di mana di peta ini? | **Lokalisasi** | `amcl` |
| Bagaimana ke sana tanpa menabrak? | **Perencanaan jalan** | `move_base` (perencana global dan lokal) |

## AMR dan AGV

| Aspek | AGV | AMR |
|---|---|---|
| Navigasi | mengikuti jalur yang sudah ditentukan (pita magnet, rel, penanda lantai) | menentukan jalur secara dinamis |
| Halangan | berhenti | menghindar secara langsung |
| Lingkungan | cocok yang tetap | cocok yang berubah |
| Pemasangan | butuh infrastruktur fisik | berbasis perangkat lunak |
| Sensor | sederhana (sensor garis) | lidar, kamera, IMU, encoder |
| Bekerja dengan manusia | biasanya dipisah | bisa berbagi ruang |

Gunakan AGV bila tata letak tetap dan jalur tidak berubah; AMR bila tata letak sering berubah dan manusia berbagi ruang.

## Alur kerja AMR dari awal sampai akhir

Tugas diberikan (misalnya "antar barang ke titik B") → **persepsi** lingkungan (lidar, IMU, encoder) → **lokalisasi dan pemetaan** → **perencanaan jalur** → **keputusan dan logika kendali** → **kontrol gerak** → **aktuator** bergerak → sensor membaca hasilnya → ulangi.

Manusia memberi **tujuan**, bukan perintah langkah demi langkah. Itulah yang membuat robot disebut otonom: ia **mengindra**, **memutuskan**, dan **bertindak** sendiri.

## Arsitektur sistem AMR

Subsistem utama: sistem sensor, sistem komputasi (otak), sistem kontrol, sistem aktuator, serta sistem daya dan komunikasi. Perangkat lunaknya berlapis:

1. **Aplikasi** (misalnya antarmuka pengguna dan manajemen misi)
2. **Navigasi dan perencanaan** (peta, lokalisasi, jalur, penghindar halangan)
3. **Middleware** (ROS: komunikasi antar node, driver, alat debug)
4. **Hardware abstraction layer** (driver yang berbicara langsung dengan perangkat keras)

Berlapis itu bagus: tanggung jawab terpisah, mudah di-debug, pengembangan lebih cepat, dan pembaruan aman tanpa merusak sistem. Arsitektur yang buruk menghasilkan gerak tidak stabil, sensor bertabrakan, dan perawatan sulit.

## Membuat peta (SLAM)

Robot dijalankan pelan-pelan mengelilingi ruangan. Sambil berjalan, program menggabungkan hasil lidar dan odometri menjadi gambar denah: umumnya ruang kosong = terang, tembok atau halangan = gelap, belum diketahui = warna lain. **SLAM** (Simultaneous Localization and Mapping) berarti membuat peta dan menentukan posisi pada saat yang sama.

Peta disimpan sebagai dua berkas: gambar (`.pgm`) dan berkas keterangan (`.yaml`: ukuran satu kotak peta dalam meter dan letak titik nolnya). Peta yang bagus butuh robot berjalan pelan dan dinding yang jelas; ruangan penuh kaca atau terlalu kosong menghasilkan peta jelek.

## Lokalisasi dengan AMCL

**AMCL** (Adaptive Monte Carlo Localization) menjawab "aku di mana" pada peta yang sudah jadi.

**Cara kerja, versi siswa.** AMCL menyebar ribuan "tebakan posisi" (disebut **partikel**) di peta. Tiap robot bergerak, semua partikel ikut bergeser. Tiap lidar membaca, partikel yang bacaannya cocok dengan tembok peta diberi nilai tinggi, yang tidak cocok dibuang dan diganti salinan partikel yang bagus. Setelah beberapa gerakan, partikel mengumpul: itulah posisi robot.

**Analogi.** Orang terbangun di gedung gelap sambil memegang denah. Ia meraba dinding sambil berjalan sampai bentuk dinding yang diraba hanya cocok dengan satu tempat di denah.

**Salah kaprah penting:** partikel yang berkumpul rapat artinya partikel **sepakat**, bukan jaminan **benar**. Di lorong atau ruangan yang tembok-temboknya mirip, partikel bisa sepakat di tempat yang salah. Karena itu posisi perlu diperiksa dengan membandingkan titik lidar dengan tembok di peta.

Mengapa odometri saja tidak cukup: kesalahannya menumpuk. Maka lokalisasi memakai lidar dan peta untuk mengoreksinya, dan sistem dapat melakukan **re-localization** berkala. Cara robot mengurangi kesalahan odometri: gabungkan encoder dan IMU, koreksi dengan lidar, pakai sensor fusion, dan lokalisasi ulang secara berkala.

## Perencanaan jalan

`move_base` menerima tujuan lalu memakai dua perencana:

- **Perencana global**: menggambar jalur lengkap dari posisi sekarang ke tujuan di atas peta, menghindari tembok yang sudah dikenal.
- **Perencana lokal**: tiap sepersekian detik memilih kecepatan (maju, geser bila bisa, putar) yang paling baik untuk mengikuti jalur sambil menghindari halangan yang baru terlihat lidar.

Keduanya memakai **costmap**, yaitu peta yang membuat daerah dekat tembok "mahal" supaya robot menjaga jarak. Bila halangan menutup jalan, `move_base` mencoba jalan lain, dan bila gagal ia menyerah dan melapor lewat status tujuannya.

Mengirim tujuan ke `move_base` adalah contoh **action** (Materi 3): ada tujuan, ada status yang berjalan, ada hasil akhir.

## Kenapa robot bisa "bingung" dan cara memulihkannya

Penyebab umum: roda selip, robot digeser atau diangkat, benda di ruangan dipindahkan, atau lingkungan terlalu mirip di banyak tempat.

Cara pulih, dari yang paling ringan:
1. Hentikan robot.
2. Beri tahu posisi dan arah perkiraan robot di peta (di RViz: **2D Pose Estimate**), lalu putar atau gerakkan sedikit supaya AMCL memperbaikinya.
3. Bila masih salah: lokalisasi global (partikel disebar ke seluruh peta, robot berputar agar lidar melihat tembok dari semua arah).
4. Bila tetap salah: bawa robot ke titik awal peta dan mulai dari sana.

## Latihan

1. Siswa menebak: bila partikel sebarannya kecil tetapi robot digeser 2 meter oleh guru, apa yang terjadi? (Posisi tetap "yakin" tetapi salah.)
2. Siswa menjelaskan mengapa berputar membantu lokalisasi (lidar melihat tembok dari semua arah, jadi lebih sedikit tempat yang cocok).
3. Di simulasi: buat peta, lalu beri **2D Pose Estimate** yang sengaja salah dan amati bagaimana partikel dan robot bereaksi.
