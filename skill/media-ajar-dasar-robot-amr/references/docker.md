# Docker: ROS di dalam container

## Isi
- Mengapa robot memakai Docker
- Image dan container
- Dua terminal: host dan container
- Perintah yang dipakai
- Menyalin berkas ke container
- Yang tidak boleh dilakukan
- Latihan

## Mengapa robot memakai Docker

Perangkat lunak ROS Melodic butuh versi Linux tertentu dan banyak pustaka yang versinya harus pas. Raspberry Pi OS di robot kita berbeda. Daripada mengubah OS Pi, seluruh lingkungan ROS dipaketkan dalam sebuah **container**: satu "kotak" berisi Linux yang cocok, ROS, dan program robot, siap jalan.

**Analogi.** Container seperti kontainer pengiriman: isinya lengkap dan sama di mana pun diletakkan. **Image** seperti cetakan atau paket instalasinya. Dari satu image bisa dibuat banyak container.

**Container bukan mesin virtual.** Mesin virtual membawa seluruh sistem operasi lengkap dan berat. Container berbagi inti (kernel) Linux dengan Pi sehingga lebih ringan, tetapi terpisah rapi dari sistem Pi.

## Dua terminal: host dan container

| | Host | Container |
|---|---|---|
| Apa | Raspberry Pi OS di Pi | Linux di dalam kotak Docker, tempat ROS |
| Prompt | `pi@raspberrypi:~ $` | `root@raspberrypi:/#` |
| Perintah ROS (`rostopic`, `roslaunch`) | umumnya tidak ada | ada |
| Perintah `docker ...` | dijalankan di sini | tidak dijalankan dari sini |
| Berkas yang terlihat | berkas Pi, mis. `/home/pi/temp` | berkas container, mis. `/root/temp` |

Dua folder itu **berbeda walaupun namanya mirip**. Berkas yang ada di host belum tentu ada di container. Inilah sumber salah paham praktikum yang paling sering (lihat `kesalahan-umum.md`).

Robot kita dijalankan dengan jaringan milik host (`--net=host`): container memakai alamat IP dan port Pi secara langsung. Karena itu panel di port 5000 yang berjalan di dalam container bisa dibuka dengan alamat IP Pi.

## Perintah yang dipakai

Dijalankan di **host**:

| Perintah | Fungsi |
|---|---|
| `docker ps` | daftar container yang sedang berjalan |
| `docker exec -it rosmaster_x3plus_pi5 bash` | masuk ke terminal di dalam container |
| `docker cp berkas rosmaster_x3plus_pi5:/root/temp/` | menyalin berkas dari host **ke dalam** container |

Dijalankan di **container**:

| Perintah | Fungsi |
|---|---|
| `exit` | keluar kembali ke host |

Nama container robot kita `rosmaster_x3plus_pi5`. Nama itu bisa berbeda di unit lain, dan `docker ps` memperlihatkan nama yang benar di kolom paling kanan.

Arti `docker exec -it NAMA bash`: "di container NAMA, jalankan program `bash` (terminal) secara interaktif".

Masuk container, langkah demi langkah:

```
docker ps
```

```
docker exec -it rosmaster_x3plus_pi5 bash
```

Prompt akan berubah menjadi `root@raspberrypi:/#`. Itu tanda sudah di dalam. Untuk keluar:

```
exit
```

## Menyalin berkas ke container

Berkas program robot yang diubah di host tidak otomatis berubah di dalam container. Berkas harus disalin masuk dengan `docker cp`:

```
cd /home/pi/temp
```

```
docker cp panel.html rosmaster_x3plus_pi5:/root/temp/
```

Pola umumnya: `docker cp berkas NAMA-CONTAINER:/folder/tujuan/`. Setelah menyalin, program yang sudah berjalan mungkin perlu dimulai ulang agar membaca berkas baru. Pada panel robot kita, berkas halaman web (`panel.html`) hanya perlu dimuat ulang di browser (Ctrl+F5), sedangkan program Python-nya (`panel_ext.py`) baru dipakai setelah service panel di-restart (`sudo systemctl restart rosmaster-dashboard`, dijalankan di host).

Cara pengelolaan berkas yang aman: simpan salinan utama di host (misalnya `/home/pi/temp`), lalu salin ke container setiap kali ada perubahan. Dengan begitu bila container dibuat ulang, berkas utama tidak hilang. Perubahan yang dilakukan langsung di dalam container bisa hilang bila container dibuat ulang tanpa penyimpanan bersama (volume).

## Yang tidak boleh dilakukan

| Perintah | Akibatnya |
|---|---|
| `docker rm ...` | menghapus container beserta isinya |
| `docker rmi ...` | menghapus image (cetakannya) |
| `docker system prune` | menghapus banyak container dan image yang "tidak terpakai" |
| `docker stop ...` saat robot dipakai | mematikan seluruh ROS robot |

Tuliskan peringatan ini di materi. Siswa yang penasaran menjalankannya bisa membuat robot tidak bisa dipakai satu kelas.

## Latihan

1. `docker ps` lalu menemukan nama container robot.
2. Masuk container, jalankan `rostopic list`, lalu `exit`.
3. Prediksi dan uji: `rostopic list` di host vs di container.
4. Buat berkas teks kecil di host, salin dengan `docker cp`, lalu masuk container dan cari berkas itu dengan `ls /root/temp`.
5. Kuis: apa beda image dan container? mengapa container bukan mesin virtual?
