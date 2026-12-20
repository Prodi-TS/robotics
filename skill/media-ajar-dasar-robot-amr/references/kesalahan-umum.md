# Salah kaprah umum (bahan pengecoh soal kuis)

Pilihan jawaban yang salah dalam kuis sebaiknya berupa salah kaprah yang memang dipercaya siswa. Susun soal dari tabel ini. Setiap soal perlu penjelasan satu-dua kalimat mengapa jawabannya begitu, karena siswa belajar dari penjelasan, bukan dari kunci jawaban. Jangan membuat pilihan yang benar selalu paling panjang.

## Sensor dan aktuator

| Salah kaprah | Yang benar |
|---|---|
| "Lidar itu kamera yang bisa melihat warna." | Lidar mengukur jarak dengan laser, tanpa warna. |
| "Lidar melihat semua benda." | Lidar 2D hanya mengukur satu bidang; kaca bening dan benda di luar bidang itu bisa tidak terlihat. |
| "Odometri roda selalu akurat." | Roda bisa selip dan kesalahan menumpuk. |
| "IMU dipakai untuk mengukur jarak tempuh." | IMU baik untuk putaran, buruk untuk jarak. |
| "Satu sensor yang bagus sudah cukup." | Kelemahan sensor saling menutup; itu alasan sensor fusion. |
| "Servo sama dengan motor DC." | Servo punya sensor posisi dan kontrol bawaan; diatur sudutnya. |
| "Motor bisa disambung langsung ke pin mikrokontroler." | Perlu driver motor karena pin tidak kuat mengalirkan arus motor. |
| "Robot Ackermann bisa berputar di tempat." | Tidak bisa; butuh radius belok. |
| "Roda mecanum tidak pernah selip." | Rol miring justru membuatnya lebih mudah selip. |

## ROS

| Salah kaprah | Yang benar |
|---|---|
| "ROS adalah sistem operasi seperti Linux." | ROS kerangka kerja yang berjalan di atas Linux. |
| "Topic itu berkas." | Topic itu saluran bernama untuk pesan yang mengalir. |
| "Satu node berarti satu komputer." | Node adalah program; satu komputer menjalankan banyak node. |
| "Master meneruskan semua pesan." | Master hanya mempertemukan; pesan langsung antar node. |
| "`rosrun` dan `roslaunch` sama saja." | `rosrun` menjalankan satu node; `roslaunch` menjalankan banyak node sesuai file launch. |
| "Service dan topic sama saja." | Service menunggu balasan (sinkron); topic searah tanpa menunggu. |
| "`rosservice find` mencari topic." | Mencari **service** berdasarkan tipe; `rostopic find` yang mencari topic. |
| "`rosbag decompress` mengkompres berkas." | Mendekompresi; `compress` yang mengkompres. |
| "Kode ROS 1 dari tutorial pasti jalan di versi mana pun." | Perhatikan baris pertama: `python` untuk Melodic, `python3` untuk Noetic. |
| "ROS 1 masih didukung penuh." | Melodic berakhir 2023 dan Noetic 2025; pakai di Docker untuk belajar. |
| "ROS 2 hanya ROS 1 dengan nama lain." | Konsepnya sama, tetapi komunikasi dasarnya berbeda (DDS, tanpa Master) dan perintahnya berbeda. |

## Navigasi

| Salah kaprah | Yang benar |
|---|---|
| "Posisi robot pasti benar bila partikelnya berkumpul." | Berkumpul berarti sepakat, belum tentu benar. |
| "AMR sama dengan AGV." | AGV mengikuti jalur tetap; AMR menentukan jalur sendiri. |
| "Robot tahu apa itu titik A dan B." | Robot hanya diberi koordinat tujuan. |

## Kesalahan praktikum

| Gejala | Perbaikan |
|---|---|
| perintah ROS `command not found` | terminal belum memuat lingkungan ROS (`source ...setup.bash`) |
| `Unable to communicate with master` | `roscore` belum jalan |
| `IndentationError` pada kode Python | indentasi hilang saat disalin dari dokumen; salin dari blok kode |
| perintah panjang gagal atau berantakan | baris terpotong saat disalin; pecah menjadi perintah pendek, satu per blok kode |
| simulasi tidak menampilkan jendela | masalah grafis Docker; lihat tabel masalah di `simulasi-turtlebot3-ros1.md` |
