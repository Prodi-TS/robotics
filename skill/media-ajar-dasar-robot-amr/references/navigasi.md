# Navigasi: peta, lokalisasi, dan perencanaan jalan

AMR (Autonomous Mobile Robot) artinya robot yang bisa menentukan jalannya sendiri di lingkungan yang berubah, berbeda dengan AGV yang mengikuti jalur tetap. Untuk itu robot harus bisa menjawab tiga pertanyaan.

| Pertanyaan | Jawaban teknis | Di robot kita |
|---|---|---|
| Seperti apa ruangan ini? | **SLAM**: membuat peta | gmapping |
| Aku di mana di peta ini? | **Lokalisasi** | AMCL |
| Bagaimana ke sana tanpa menabrak? | **Perencanaan jalan** | move_base (perencana global dan DWA) |

## Isi
- Membuat peta (SLAM)
- Lokalisasi dengan AMCL
- Yakin belum tentu benar
- Perencanaan jalan
- Misi bolak-balik A dan B
- Kenapa robot bisa "bingung" dan cara memulihkannya
- Latihan

## Membuat peta (SLAM)

Robot dijalankan pelan-pelan mengelilingi ruangan. Sambil berjalan, program menggabungkan hasil lidar dan odometri menjadi gambar denah: abu-abu terang = ruang kosong, hitam = tembok atau halangan, dan warna lain (di panel kita teal) = belum diketahui. Nama tekniknya SLAM (Simultaneous Localization and Mapping): membuat peta dan menentukan posisi pada saat yang sama.

Hal yang berguna untuk diajarkan:
- Di robot kita, saat membuat peta, **titik awal robot menjadi titik (0, 0)** pada peta. Itu sebabnya panel menggambar kotak merah di titik awal, dan peta sebaiknya disimpan saat robot kembali ke sana.
- Peta disimpan sebagai dua berkas: gambar (`.pgm`) dan berkas keterangan (`.yaml`, berisi ukuran satu kotak peta dalam meter dan letak titik nolnya).
- Peta yang bagus butuh robot berjalan pelan dan dinding yang jelas. Ruangan yang banyak kaca atau terlalu kosong menghasilkan peta yang jelek.

## Lokalisasi dengan AMCL

Saat robot bergerak di peta yang sudah jadi, **AMCL** (Adaptive Monte Carlo Localization) menjawab "aku di mana".

**Cara kerja, versi siswa.** AMCL menyebar ribuan "tebakan posisi" yang disebut **partikel** di peta. Setiap kali robot bergerak, semua partikel ikut bergeser. Setiap kali lidar membaca, partikel yang bacaannya cocok dengan tembok di peta diberi nilai tinggi, yang tidak cocok dibuang dan diganti salinan partikel yang bagus. Setelah beberapa gerakan, partikel mengumpul di satu tempat: itulah posisi robot.

**Analogi.** Seperti orang yang terbangun di gedung gelap sambil memegang denah. Ia meraba dinding sambil berjalan sampai bentuk dinding yang diraba hanya cocok dengan satu tempat di denah.

Di panel, angka seperti "±0.11 m" adalah **seberapa terkumpul partikelnya** (sebarannya).

## Yakin belum tentu benar

Ini salah kaprah paling penting di bab ini.

- Sebaran kecil artinya partikel **sepakat**. Partikel bisa sepakat di tempat yang **salah**, terutama di lorong atau ruangan yang tembok-temboknya mirip, atau setelah robot digeser tangan (dipindahkan tanpa roda berputar) atau terkena selip.
- Robot yang yakin tetapi salah tampak seperti ini: panel menulis "Terlokalisasi ±0.1 m", tetapi robot di dunia nyata berada jauh dari titik yang digambar, dan titik lidar tidak menempel di tembok peta.
- Cara memeriksa yang jujur adalah membandingkan **hasil lidar dengan tembok di peta** dari posisi yang dipercaya robot. Panel kita menampilkan angka "kecocokan lidar–peta" untuk itu. Persentase rendah berarti posisi yang dipercaya robot kemungkinan salah.
- Pengecek ini pun bisa tertipu di lorong panjang yang kiri-kanannya sama, jadi keputusan akhir tetap di operator.

## Perencanaan jalan

`move_base` menerima tujuan lalu memakai dua perencana:

- **Perencana global**: menggambar jalur lengkap dari posisi sekarang ke tujuan di atas peta, menghindari tembok yang sudah dikenal.
- **Perencana lokal (DWA)**: tiap sepersekian detik memilih kecepatan maju, geser, dan putar yang paling bagus untuk mengikuti jalur sambil menghindari halangan yang baru terlihat lidar.

Keduanya memakai **costmap**, yaitu peta yang membuat daerah dekat tembok "mahal" supaya robot menjaga jarak. Jika halangan menutup jalan, `move_base` mencoba jalan lain, dan jika gagal ia menyerah dan melapor di `/move_base/status`.

Robot mecanum boleh bergerak menyamping, sehingga perencana lokal sering memilih gerak serong. Gerak serong berkecepatan tetap tidak membuat barang di atas robot bergoyang. Yang menggoyang adalah **percepatan**, yaitu mulai, berhenti, dan berbelok tiba-tiba. Itu sebabnya batas percepatan dan kecepatan putar menjadi pengaturan penting untuk robot yang membawa barang.

## Misi bolak-balik A dan B

Di panel kita, guru memasang dua pin di peta. Program mengirim tujuan ke `move_base`, menunggu robot sampai (jarak ke pin kurang dari seperempat meter), berhenti sebentar, lalu mengirim tujuan berikutnya. Itu sebabnya robot sebenarnya tidak "tahu" apa itu A dan B. Ia hanya diberi koordinat bergantian.

Ini contoh bagus untuk menunjukkan bahwa **posisi yang salah membuat misi salah**: bila AMCL salah mengira posisi, robot menganggap sudah sampai di A padahal ia dekat B.

## Kenapa robot bisa "bingung" dan cara memulihkannya

Penyebab yang umum: roda selip, robot digeser atau diangkat, benda di ruangan dipindahkan sehingga tidak cocok dengan peta, atau lingkungan terlalu mirip di banyak tempat.

Cara pulih, dari yang paling ringan:
1. Hentikan misi.
2. **Atur posisi manual**: tunjuk posisi dan arah robot sebenarnya di peta, lalu biarkan AMCL memperbaikinya sambil robot diputar.
3. **Cari posisi (lokalisasi global)**: partikel disebar ke seluruh peta, robot berputar 360°, lalu panel menampilkan kandidat posisi yang disusun dari kecocokan lidar. Operator memeriksa apakah titik lidar menempel di tembok, lalu menerima atau menolak.
4. Bila masih salah, bawa robot ke kotak merah (titik awal) dan lokalisasi dari sana.

## Latihan

1. Siswa menebak: bila partikel sebarannya kecil tetapi robot sebenarnya digeser 2 meter oleh guru, apa yang terjadi? (Panel tetap yakin, tetapi salah.)
2. Siswa membandingkan titik lidar pada panel sebelum dan sesudah robot digeser.
3. Siswa menjelaskan mengapa putaran 360° membantu lokalisasi (lidar melihat tembok dari semua arah, sehingga lebih sedikit tempat yang cocok).
