# Materi 3. Komunikasi di ROS

## Isi
- Apa itu ROS
- Master (roscore)
- Node
- Topic, publisher, dan subscriber
- Message dan tipenya
- Service
- Action
- Memilih: topic, service, atau action?
- Parameter server
- Melihat gambaran komunikasi: rqt_graph
- Versi ROS: ROS 1 sebagai inti, ROS 2 sebagai pembanding
- Latihan dan kesalahan umum

Contoh kode publisher dan subscriber lengkap ada di `contoh-kode-publisher-subscriber.md`.

## Apa itu ROS

ROS (Robot Operating System) **bukan sistem operasi** seperti Windows atau Linux. Ia kerangka kerja perangkat lunak (kumpulan pustaka dan alat) yang berjalan di atas Linux. Ia menyediakan: komunikasi antar program, driver sensor siap pakai, alat simulasi dan debugging, serta pengelolaan paket.

**Analogi.** Robot seperti tubuh manusia. Sensor adalah mata dan telinga, motor adalah otot, program pengambil keputusan adalah otak, dan ROS adalah **sistem saraf** yang membawa pesan di antaranya.

Mengapa ROS dipakai di AMR: mempercepat pengembangan, banyak driver siap pakai, bisa disimulasikan, dan dipakai luas di industri dan riset.

## Master (roscore)

- **ROS Master** mempertemukan node supaya saling menemukan. Analogi: **buku telepon**.
- Master hanya mempertemukan. Setelah dua node saling kenal, mereka **langsung** berkirim pesan tanpa lewat master.
- Perintah `roscore` menjalankan tiga hal sekaligus: **Master**, **Parameter Server** (penyimpan pengaturan), dan **rosout** (pengumpul catatan log; dibaca dengan `rqt_console`).
- Bila master mati, node yang sudah berhubungan mungkin masih jalan sebentar, tetapi tidak ada node baru yang bisa menemukan yang lain. Praktiknya: jangan matikan master saat robot dipakai.
- Beberapa launch file menjalankan master otomatis bila belum ada. Bila `roslaunch` dipakai dan tidak ada master, ia akan memulai satu.
- Variabel lingkungan **`ROS_MASTER_URI`** menunjuk ke alamat master yang dipakai sebuah terminal. Dua terminal (atau dua komputer) hanya bisa saling berkomunikasi bila menunjuk ke master yang sama.

## Node

- **Node** adalah satu program kecil dengan satu tugas (membaca lidar, menggerakkan roda, merencanakan jalan). Analogi: **satu petugas dengan satu pekerjaan**.
- Satu komputer biasanya menjalankan banyak node. "Satu node" tidak berarti "satu komputer".
- Setiap node punya **nama unik** di dalam sistem. Menjalankan dua node dengan nama sama membuat node lama ditendang, kecuali nama dibuat anonim.
- Memecah robot menjadi banyak node membuat bagian mudah diganti dan diuji sendiri-sendiri.

## Topic, publisher, dan subscriber

- **Topic** adalah saluran bernama tempat pesan mengalir. Analogi: **grup WhatsApp** dengan nama tertentu.
- Node yang **mengirim** ke topic disebut **publisher**. Node yang **membaca** disebut **subscriber**.
- Komunikasinya **satu arah, asinkron (publish-subscribe)**: pengirim tidak menunggu balasan.
- Satu topic boleh punya **banyak publisher dan banyak subscriber**. Pengirim tidak tahu siapa yang membaca, pembaca tidak perlu tahu siapa pengirimnya. Itu yang membuat bagian robot mudah diganti.
- Topic punya **tipe pesan yang tetap**: hanya pesan bertipe itu yang bisa dikirim ke sana.
- Topic itu **saluran**, bukan penyimpan. Pesan yang tidak ada pembacanya hilang (kecuali direkam, lihat `rosbag` di Materi 4).

Contoh alur: node lidar mempublikasikan `/scan`. Node pembuat peta, node lokalisasi, dan node penghindar halangan semuanya berlangganan `/scan` pada saat yang sama.

## Message dan tipenya

**Message** adalah isi pesan: struktur data dengan bidang-bidang bertipe. Tipe dituliskan `paket/Nama`.

| Tipe | Isi | Dipakai untuk |
|---|---|---|
| `std_msgs/String` | satu teks (`data`) | pesan sederhana, latihan |
| `std_msgs/Int32`, `Float32`, `Bool` | satu angka atau nilai benar/salah | latihan, status |
| `geometry_msgs/Twist` | kecepatan linear dan angular | perintah gerak `/cmd_vel` |
| `sensor_msgs/LaserScan` | daftar jarak per sudut | lidar |
| `sensor_msgs/Imu` | orientasi, kecepatan sudut, percepatan | IMU |
| `sensor_msgs/Image` | gambar | kamera |
| `nav_msgs/Odometry` | posisi dan kecepatan perkiraan | odometri `/odom` |

Lihat isi tipe dengan `rosmsg show`, misalnya `rosmsg show geometry_msgs/Twist`. Peserta bisa membuat tipe sendiri di folder `msg/` sebuah package (file `.msg`).

## Service

- Komunikasi **sinkron tanya-jawab**: klien mengirim **request**, server membalas **response**, klien menunggu sampai balasan datang.
- Analogi: **telepon** atau memesan di kasir: satu pertanyaan, satu jawaban.
- Setiap tipe service punya dua bagian (request dan response), ditulis di file `.srv`.
- Satu nama service hanya boleh punya **satu server**. Bila dua server mendaftar dengan nama sama, hanya yang terakhir terdaftar yang dipakai.
- Cocok untuk pekerjaan singkat yang hasilnya langsung dibutuhkan: meminta peta, mengatur ulang sesuatu, menghidupkan fitur.

## Action

- Untuk **tugas yang berjalan lama** dan perlu dipantau, misalnya "pergi ke titik itu".
- Dibangun dari beberapa topic, dengan lima bagian utama:

| Bagian | Fungsi |
|---|---|
| **Goal** | menerbitkan tujuan tugas |
| **Cancel** | meminta tugas dibatalkan |
| **Status** | memberi tahu keadaan terkini tugas |
| **Feedback** | laporan kemajuan selama tugas berjalan |
| **Result** | hasil akhir, hanya dikirim satu kali |

- Saat sebuah file action dikompilasi, ROS membuat otomatis tujuh struktur: `Action`, `ActionGoal`, `ActionFeedback`, `ActionResult`, `Goal`, `Feedback`, `Result`.
- Analogi: **memesan ojek daring**. Ada pesanan (goal), posisi driver yang terus diperbarui (feedback), bisa dibatalkan (cancel), status "dalam perjalanan" (status), dan akhirnya "sudah sampai" (result).
- Contoh paling terkenal: mengirim tujuan ke paket navigasi (`move_base`).

## Memilih: topic, service, atau action?

| Pertanyaan | Pilih |
|---|---|
| Data terus mengalir, pengirim tidak menunggu balasan? (sensor, perintah gerak) | **Topic** |
| Satu pertanyaan, satu jawaban cepat? | **Service** |
| Tugas lama yang perlu dipantau dan bisa dibatalkan? | **Action** |

## Parameter server

Tempat menyimpan **pengaturan** yang bisa dibaca node lain (misalnya kecepatan maksimum). Di ROS 1 ia bersifat **global**, dijalankan bersama master. Dibaca dan diubah dengan `rosparam` (Materi 4).

## Melihat gambaran komunikasi

`rqt_graph` menggambar node sebagai lingkaran dan topic sebagai panah di antaranya. Ini alat paling baik untuk membuat siswa **melihat** publisher dan subscriber. `rqt_console` menampilkan log dari semua node.

## Versi ROS: ROS 1 sebagai inti, ROS 2 sebagai pembanding

Materi dasar ini mengajarkan **ROS 1** (Melodic atau Noetic) sebagai inti. ROS 2 disebut sebagai pembanding supaya siswa tidak bingung saat membaca sumber lain.

| Aspek | ROS 1 Noetic | ROS 2 Jazzy |
|---|---|---|
| Ubuntu | 20.04 | 24.04 |
| Dukungan | sudah berakhir (end-of-life, 2025) | didukung sampai 2029 |
| Penemuan node | butuh `roscore` (Master) | tanpa Master, memakai DDS |
| Sistem build | catkin | colcon dan ament |
| File launch | kebanyakan XML | kebanyakan Python |
| Perintah | `rosrun`, `roslaunch`, `rostopic` | `ros2 run`, `ros2 launch`, `ros2 topic` |
| Navigasi | `move_base` | Nav2 |
| Parameter | server global | milik tiap node |

Catatan penting untuk guru:
- **ROS Melodic** (Ubuntu 18.04, Python 2.7) berakhir dukungannya Mei 2023. **ROS Noetic** (Ubuntu 20.04, Python 3) berakhir Mei 2025, dan itu rilis ROS 1 yang terakhir. Keduanya masih dipakai karena banyak perangkat lunak robot bergantung padanya.
- Konsep yang sama di kedua generasi: node, topic, service, action, parameter, launch. Yang berbeda terutama **cara komunikasi dasarnya** (Master di ROS 1, DDS di ROS 2) dan perintahnya.
- DDS (Data Distribution Service) adalah perangkat lunak penghubung di ROS 2 yang mengurus penemuan node, pencocokan topic, pengiriman data, dan kualitas layanan (QoS). Itu sebabnya ROS 2 tidak butuh Master.
- Jangan mencampur perintah ROS 1 dan ROS 2 dalam satu materi tanpa memberi label.

## Latihan dan kesalahan umum

Latihan:
- Gambar publisher dan subscriber untuk topic `/scan` dan `/cmd_vel` di robot atau simulasi.
- Jalankan `roscore`, lalu contoh publisher dan subscriber (`contoh-kode-publisher-subscriber.md`), buka `rqt_graph`.
- Tebak dan buktikan: apa yang terjadi bila subscriber dijalankan tanpa publisher? (Tidak ada data, tetapi tidak error.)
- Klasifikasikan 6 kebutuhan ke topic, service, atau action.

Salah kaprah:
- "ROS adalah sistem operasi." (Kerangka kerja di atas Linux.)
- "Topic itu berkas." (Saluran bernama untuk pesan yang mengalir.)
- "Satu node berarti satu komputer." (Node adalah program; satu komputer menjalankan banyak.)
- "Master meneruskan semua pesan." (Master hanya mempertemukan; pesan langsung antar node.)
- "Service dan topic sama saja." (Service menunggu balasan, topic tidak.)
