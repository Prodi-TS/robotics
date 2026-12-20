# Jaringan, IP address, port, dan NoMachine

## Isi
- Mengapa jaringan penting untuk robot
- IP address
- Port
- Tiga cara mengakses robot dari laptop
- Membuka panel kontrol
- Melihat alamat IP robot
- Masalah jaringan yang sering terjadi
- Keamanan
- Latihan

## Mengapa jaringan penting

Robot membawa komputernya sendiri (Raspberry Pi), tetapi layar dan papan ketiknya ada di laptop. Keduanya "berbicara" lewat jaringan WiFi atau kabel. Tanpa jaringan yang sama, laptop tidak bisa menemukan robot.

## IP address

**IP address** adalah alamat sebuah perangkat di jaringan. Bentuk yang dipakai di kelas (IPv4) adalah empat angka 0 sampai 255 yang dipisah titik.

**Analogi.** Seperti alamat rumah di sebuah perumahan. Router (pemancar WiFi) seperti satpam perumahan yang mencatat siapa tinggal di nomor berapa.

Hal yang perlu dipahami siswa:
- Perangkat dalam **satu jaringan rumah atau sekolah** biasanya punya tiga angka depan yang sama. Misalnya laptop `192.168.1.50` dan robot `192.168.1.102` berada di jaringan yang sama (umumnya, bila subnet mask-nya 255.255.255.0). Dua perangkat di jaringan yang berbeda tidak otomatis bisa saling berhubungan.
- Alamat IP biasanya **diberikan otomatis oleh router (DHCP)** dan **bisa berubah** setelah robot dimatikan atau router dihidupkan ulang. Jadi alamat robot yang tertulis di modul hanyalah contoh. Selalu periksa lagi sebelum praktikum (lihat di bawah).
- IP address bukan nama. Nama seperti `raspberrypi` hanya bisa dipakai bila jaringan menyediakannya. Karena itu praktikum memakai angka.

Contoh yang dipakai di dokumen proyek ini: robot kita pernah berada di `192.168.1.102`. Tuliskan sebagai contoh, bukan nilai tetap.

## Port

IP address menunjuk **komputernya**. **Port** menunjuk **program mana** di komputer itu yang dituju.

**Analogi.** IP seperti alamat gedung, port seperti nomor ruangan di gedung itu.

| Port | Dipakai untuk |
|---|---|
| 5000 | panel kontrol robot (web) |
| 4000 | NoMachine (nilai standar) |
| 22 | SSH (nilai standar) |

Alamat web lengkapnya ditulis `http://IP:PORT/halaman`, misalnya `http://192.168.1.102:5000/panel`.

## Tiga cara mengakses robot dari laptop

| Cara | Apa yang dikirim | Cocok untuk |
|---|---|---|
| **Panel web** (browser) | halaman kontrol buatan sekolah | mengendalikan dan memantau robot: peta, tujuan, teleop, sensor |
| **NoMachine** | **seluruh layar** Raspberry Pi, lengkap dengan tetikus dan papan ketik | membuka terminal, memindahkan berkas dengan seret-lepas, mengatur robot |
| **SSH** | terminal berbentuk teks saja | administrasi cepat tanpa tampilan grafis |

Perbedaan yang sering membingungkan: **NoMachine bukan internet dan bukan remote control robot**. NoMachine hanya menampilkan layar komputer Pi di laptop. Yang menggerakkan robot tetap program di Pi. Panel web lebih ringan karena hanya mengirim halaman web, dan bisa dibuka dari HP.

Layar NoMachine terlihat seperti desktop komputer biasa. Hati-hati: terminal yang dibuka di dalamnya awalnya terminal **host** (prompt `pi@raspberrypi`), bukan di dalam container.

## Membuka panel kontrol

1. Pastikan laptop dan robot di jaringan WiFi yang **sama**.
2. Cari alamat IP robot.
3. Di browser, buka `http://IP-ROBOT:5000/panel`.
4. Peramban akan menulis "Not secure" karena alamatnya `http`, bukan `https`. Pada jaringan lokal sekolah itu wajar, tetapi lihat bagian keamanan di bawah.

## Melihat alamat IP robot

Di terminal robot (host):

```
hostname -I
```

Hasilnya satu atau beberapa alamat. Alamat yang diawali `192.168.` atau `10.` biasanya yang dicari.

Di laptop Windows, alamat IP laptop dilihat dengan `ipconfig` di Command Prompt. Menguji apakah robot terjangkau dari laptop:

```
ping 192.168.1.102
```

(ganti dengan IP robot yang sebenarnya). Balasan berarti terjangkau. "Request timed out" berarti tidak: periksa jaringannya.

## Masalah jaringan yang sering terjadi

| Gejala | Penyebab umum | Langkah |
|---|---|---|
| Panel tidak terbuka | IP robot berubah | periksa lagi dengan `hostname -I` |
| Panel tidak terbuka padahal IP benar | laptop dan robot beda jaringan, atau WiFi sekolah memblokir perangkat saling berhubungan (client isolation) | pakai hotspot sendiri atau router kecil khusus kelas |
| Panel lambat atau putus-putus | sinyal lemah, terlalu banyak perangkat | dekatkan ke pemancar, kurangi perangkat |
| Panel baru terbuka setelah beberapa detik selepas restart | service panel baru hidup | tunggu sebentar |
| NoMachine tidak mau tersambung | robot belum menyala penuh, atau IP salah | tunggu robot selesai menyala, cek IP |

## Keamanan

Panel kontrol robot kita **belum memakai kata sandi**. Siapa pun yang ada di jaringan yang sama dan tahu alamatnya bisa membukanya dan menggerakkan robot. Karena itu:
- Pakai jaringan yang dikelola kelas, bukan WiFi umum.
- Jangan menaruh alamat panel di tempat yang bisa dilihat orang luar.
- Jangan membuka (port forwarding) panel ke internet.
- Tombol STOP selalu ada di pojok kanan atas panel. Biasakan siswa mengetahuinya sebelum robot digerakkan.

## Latihan

1. Siswa mencatat IP laptop (`ipconfig`) dan IP robot (`hostname -I`), lalu menentukan apakah tiga angka depannya sama.
2. `ping` robot dari laptop.
3. Membuka panel dari laptop **dan** dari HP, lalu membandingkan dengan tampilan layar di NoMachine.
4. Siswa menjelaskan dengan analogi alamat rumah dan nomor ruangan: apa beda IP dan port?
