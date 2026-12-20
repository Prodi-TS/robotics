# Linux, Raspberry Pi, dan terminal

## Isi
- Raspberry Pi: komputer di dalam robot
- Sistem operasi di robot kita
- Membaca prompt terminal
- Perintah yang cukup untuk praktikum
- Service: program yang hidup sendiri
- Perintah yang berbahaya
- Memindahkan berkas dari laptop ke robot
- Latihan

## Raspberry Pi: komputer di dalam robot

Raspberry Pi 5 adalah komputer papan tunggal: prosesor, memori, dan port ada dalam satu papan kecil. Di robot kita ia berperan sebagai **otak** yang menjalankan ROS, membaca sensor, dan menjalankan panel kontrol. Laptop siswa hanya dipakai untuk **mengendalikan dan memantau** dari jauh.

Bedakan:
- **Pi di robot** = komputer yang benar-benar menjalankan robot.
- **Laptop siswa** = layar dan papan ketik yang disambungkan lewat jaringan.

## Sistem operasi di robot kita

**Sistem operasi (OS)** adalah program induk yang mengatur perangkat keras dan menjalankan program lain. Robot kita memakai Linux di dua lapis:

| Lapisan | Apa | Cara melihat |
|---|---|---|
| **Host** (Pi itu sendiri) | Raspberry Pi OS, turunan Debian (versi bookworm, yaitu Debian 12, terlihat pada tampilan NoMachine robot kita) | terminal berprompt `pi@raspberrypi` |
| **Container** (di dalam Docker) | Linux lain untuk ROS Melodic | terminal berprompt `root@raspberrypi` setelah `docker exec` |

Latihan yang jelas: jalankan perintah ini di **kedua** terminal dan bandingkan hasilnya. Siswa akan melihat dua sistem operasi yang berbeda di satu komputer, dan itu pintu masuk yang bagus untuk memahami Docker (`docker.md`).

```
cat /etc/os-release
```

Penjelasan mengapa ada dua lapis: ROS Melodic menuntut versi Linux tertentu (Ubuntu 18.04), sedangkan Pi memakai Raspberry Pi OS yang lebih baru. Container menyediakan Linux yang cocok untuk ROS tanpa mengganti OS Pi.

## Membaca prompt terminal

Prompt adalah tulisan sebelum kursor. Ia memberi tahu **siapa, di komputer mana, di folder mana**.

```
pi@raspberrypi:~/temp $
```

| Bagian | Arti |
|---|---|
| `pi` | nama pengguna |
| `raspberrypi` | nama komputer |
| `~/temp` | folder saat ini (`~` = folder rumah, `/home/pi`) |
| `$` | pengguna biasa (tanda `#` berarti administrator/root) |

Kalau prompt berbunyi `root@raspberrypi:/#`, terminal itu ada **di dalam container**. Membiasakan siswa membaca prompt sebelum mengetik adalah kebiasaan terpenting yang bisa diajarkan.

## Perintah yang cukup untuk praktikum

| Perintah | Fungsi |
|---|---|
| `pwd` | tampilkan folder saat ini |
| `ls` | daftar isi folder |
| `cd nama` | masuk folder (`cd ..` naik satu tingkat, `cd ~` pulang ke folder rumah) |
| `cp asal tujuan` | salin berkas |
| `mv asal tujuan` | pindah atau ganti nama berkas |
| `cat berkas` | tampilkan isi berkas teks |
| `grep "kata" berkas` | cari kata dalam berkas |
| `grep -c "kata" berkas` | hitung **baris** yang memuat kata itu |
| `sudo perintah` | jalankan sebagai administrator |
| `exit` | keluar dari container (atau menutup terminal) |

Catatan `grep -c`: ia menghitung baris, bukan jumlah kemunculan. Satu kata yang muncul tiga kali di tiga baris berbeda menghasilkan 3. Itu sebab angka hasilnya bisa lebih besar dari 1 dan itu normal.

Nama berkas di Linux **membedakan huruf besar dan kecil**: `Panel.html` dan `panel.html` adalah dua berkas berbeda.

## Service: program yang hidup sendiri

Sebuah **service** (layanan, dikelola oleh `systemd`) adalah program yang otomatis dijalankan saat Pi menyala dan dijaga tetap hidup. Panel kontrol robot kita berjalan sebagai service bernama `rosmaster-dashboard`.

| Perintah | Fungsi |
|---|---|
| `sudo systemctl restart rosmaster-dashboard` | mulai ulang panel (dipakai setelah mengganti berkas program panel) |
| `sudo systemctl status rosmaster-dashboard` | lihat apakah panel hidup |

Setelah restart, panel butuh beberapa detik sebelum bisa dibuka lagi. Menunggu sebentar itu normal.

## Perintah yang berbahaya

Tunjukkan ini di materi sebagai "jangan dijalankan tanpa paham", dengan alasannya:

| Perintah | Bahayanya |
|---|---|
| `sudo rm -rf ...` | menghapus berkas dan folder tanpa tempat sampah, tanpa konfirmasi |
| `sudo shutdown` / `sudo reboot` | mematikan atau memulai ulang robot saat siswa lain sedang memakainya |
| `docker rm`, `docker rmi`, `docker system prune` | menghapus container atau image robot (lihat `docker.md`) |
| `sudo apt upgrade` | dapat mengubah versi pustaka dan merusak ROS yang sudah berjalan |

## Memindahkan berkas dari laptop ke robot

Di kelas kita, berkas dari laptop Windows biasanya dipindah lewat **NoMachine** dengan seret-lepas ke Desktop Pi, lalu disalin ke folder kerja dengan `cp` atau `mv`. Perhatikan: Windows menambah " (1)" pada nama berkas yang diunduh dua kali. Nama itu harus diubah kembali sebelum dipakai (lihat `kesalahan-umum.md`).

## Latihan

1. Siswa membuka terminal dan membaca promptnya: siapa, di mana, di folder apa.
2. `cat /etc/os-release` di host dan di container, lalu membandingkan.
3. `ls` lalu `cd temp` lalu `ls` lagi, lalu `cd ..`.
4. Siswa menebak apa yang terjadi bila `rostopic list` dijalankan di terminal host (ROS dipasang di container, bukan di Pi), lalu mencobanya dan menjelaskan hasilnya. Bila hasilnya berbeda dari tebakan, periksa dulu apakah ROS memang dipasang juga di host unit tersebut.
