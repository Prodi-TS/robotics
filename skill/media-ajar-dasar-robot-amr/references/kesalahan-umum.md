# Kesalahan yang sering terjadi dan salah kaprah umum

Dua kegunaan: (1) bahan untuk bagian "kalau begini, apa yang salah?" di modul praktikum, dan (2) sumber pengecoh yang baik untuk soal kuis, karena pilihan jawaban yang salah sebaiknya berupa salah kaprah yang benar-benar dipercaya siswa.

## A. Kesalahan praktikum

| # | Gejala | Penyebab | Cara memperbaiki |
|---|---|---|---|
| 1 | `Permission denied` atau `cannot stat 'berkas'` | perintah dijalankan di terminal yang salah (host, bukan container, atau sebaliknya) | baca prompt: `pi@...` = host, `root@...` = container; pindah dengan `docker exec -it ... bash` atau `exit` |
| 2 | `command not found` untuk `rostopic`, `roslaunch` | terminal host, ROS ada di container | masuk container dulu |
| 3 | `docker: command not found` atau perintah docker tidak jalan | perintah docker dijalankan di dalam container | `exit` dulu, lalu jalankan di host |
| 4 | perintah panjang gagal atau berantakan | baris terpotong saat disalin dari dokumen | pecah menjadi perintah pendek, satu per blok kode; jangan taruh di tengah kalimat |
| 5 | berkas yang dipasang tidak berubah di robot | hanya menyalin ke Pi, lupa `docker cp` ke container; atau lupa restart service | salin ke container, restart service bila berkas program Python, muat ulang browser (Ctrl+F5) bila HTML |
| 6 | berkas tidak ditemukan padahal sudah diunduh | Windows menamai `panel (1).html` untuk unduhan kedua | ubah nama persis seperti yang diminta, cek dengan `ls` |
| 7 | `grep -c` menghasilkan angka bukan 1 | `-c` menghitung baris, bukan kemunculan | angka lebih dari 1 itu normal bila kata muncul di beberapa baris |
| 8 | `Unable to communicate with master` | ROS belum dinyalakan (Bringup belum jalan), atau terminal salah | nyalakan Bringup dari panel/skrip, pastikan di dalam container |
| 9 | panel tidak merespons sesaat setelah restart | service sedang naik | tunggu beberapa detik; bila tetap tidak, cek `sudo systemctl status rosmaster-dashboard` |
| 10 | panel tak terbuka | IP robot berubah, jaringan beda, atau WiFi sekolah memblokir | `hostname -I`, satukan jaringan, pakai hotspot kelas |
| 11 | robot berputar kurang dari satu lingkaran saat "putar 360°" | putaran dihitung dari **waktu**, padahal roda bisa selip | ukur sudut dengan IMU, bukan dengan lamanya putar |
| 12 | robot "tersesat" padahal panel bilang terlokalisasi | sebaran kecil bukan jaminan benar | cek kecocokan lidar dengan tembok, atur posisi manual atau lokalisasi ulang (lihat `navigasi.md`) |
| 13 | robot melaju ketika siswa mencoba perintah gerak lewat terminal | `rostopic pub` ke `/cmd_vel` terus berjalan | tekan Ctrl+C dan tombol STOP; gunakan teleop panel yang berhenti sendiri |

## B. Salah kaprah konsep (bahan pengecoh soal)

| Salah kaprah | Yang benar |
|---|---|
| "Lidar itu kamera yang bisa melihat warna." | Lidar mengukur jarak dengan laser, tanpa warna. |
| "Lidar melihat semua benda." | Lidar 2D hanya mengukur satu bidang datar; kaca bening dan benda di luar bidang itu bisa tidak terlihat. |
| "Odometri roda selalu akurat karena roda tahu berputar berapa kali." | Roda bisa selip, kesalahan menumpuk. |
| "IMU dipakai untuk mengukur jarak tempuh." | IMU baik untuk putaran, buruk untuk jarak karena kesalahan menumpuk. |
| "ROS adalah sistem operasi seperti Linux." | ROS adalah kerangka kerja yang berjalan di atas Linux. |
| "Topic itu berkas." | Topic itu saluran bernama untuk pesan yang mengalir, bukan tempat menyimpan. |
| "Satu node berarti satu komputer." | Node adalah program, dan satu komputer menjalankan banyak node. |
| "`rosrun` dan `roslaunch` sama saja." | `rosrun` menjalankan satu node, `roslaunch` menjalankan banyak node sesuai berkas launch. |
| "Terlokalisasi ±0.1 m berarti posisinya pasti benar." | Itu seberapa kompak tebakannya, bukan seberapa benar. |
| "Robot A↔B itu tahu apa itu A dan B." | Robot hanya diberi koordinat bergantian. |
| "Container itu sama dengan mesin virtual." | Container berbagi inti Linux dengan host, jauh lebih ringan. |
| "Docker itu ROS." | Docker hanya pembungkus; ROS adalah isi yang dibungkus. |
| "IP address itu nama komputer." | IP address itu angka alamat; nama adalah hal lain. |
| "IP robot pasti sama setiap hari." | IP umumnya dibagikan otomatis dan bisa berubah. |
| "NoMachine itu menggerakkan robot lewat internet." | NoMachine hanya menampilkan layar Pi di laptop; ia tidak memakai internet publik, hanya jaringan yang sama. |
| "Panel web aman karena hanya sekolah yang tahu alamatnya." | Panel belum memakai kata sandi; siapa pun di jaringan yang sama bisa membukanya. |
| "Gerak serong lebih hemat baterai karena hanya dua roda yang bekerja." | Pada gerak serong murni memang dua roda yang berperan, tetapi kecepatannya lebih tinggi dan rol roda mecanum bergesekan, jadi tidak otomatis lebih hemat per jarak. Yang pasti: serong lebih pendek jaraknya dibanding menyiku. |
| "Robot yang membawa barang sebaiknya jangan menyamping, harus lurus dan berbelok." | Yang menggoyang barang adalah percepatan dan putaran. Gerak menyamping berkecepatan tetap justru halus; berbelok menambah putaran. |

## C. Menulis soal kuis dari tabel di atas

- Pecahkan kalimat salah kaprah menjadi pilihan jawaban yang menggoda, dan jangan membuat pilihan yang benar selalu paling panjang.
- Setiap soal perlu penjelasan satu atau dua kalimat mengapa jawabannya begitu. Siswa belajar dari penjelasan, bukan dari kunci jawaban.
- Gunakan campuran jenis: kenali sensor dari ciri-cirinya, tebak keluaran sebuah perintah, tentukan di terminal mana perintah dijalankan.
