# Gambaran besar: bagaimana semuanya tersambung

Pakai halaman ini untuk pengantar atau untuk menyatukan semua topik di akhir. Siswa yang paham alurnya lebih mudah memahami potongan-potongannya.

## Lapisan dari laptop sampai roda

```
Laptop / HP siswa
  browser  --->  http://IP-ROBOT:5000/panel      (lewat WiFi)
  NoMachine --->  layar Raspberry Pi             (lewat WiFi)
        |
        v
Raspberry Pi 5  (host: Raspberry Pi OS)
  |  service "rosmaster-dashboard" menjaga panel tetap hidup
  v
Container Docker  (Linux + ROS Melodic)
  |  panel web (port 5000)  <->  node-node ROS (lidar, odometri, AMCL, move_base ...)
  v
Papan kontrol robot (driver)
  |
  v
Motor roda x4, servo lengan, buzzer, lampu, dan sensor (lidar, IMU, kamera)
```

Bahan bicara per lapisan:
- **Laptop** hanya jendela. Ia tidak menjalankan robot.
- **Host** menjalankan Docker dan service panel, dan menjadi tempat NoMachine.
- **Container** adalah tempat ROS dan program robot.
- **Papan kontrol** menerjemahkan perintah ROS menjadi arus ke motor dan membaca sensor roda.

## Dua aliran data yang perlu dibedakan

**Aliran ke atas (sensor menjadi informasi):**

```
lidar, IMU, roda  ->  topic (/scan, /imu/imu_data, /odom)  ->  node (peta, AMCL, panel)  ->  tampilan di panel
```

**Aliran ke bawah (keputusan menjadi gerakan):**

```
tombol atau pin di panel  ->  tujuan / perintah  ->  move_base  ->  /cmd_vel  ->  papan kontrol  ->  roda berputar
```

Ajak siswa menggambar kedua aliran itu sendiri dengan panah, lalu menempelkan nama topic yang sesuai.

## Contoh satu kejadian dari ujung ke ujung

Siswa menekan tombol **W** (maju) di panel dengan teleop menyala:

1. Browser mengirim permintaan kecil ke panel di robot, menyebut kecepatan maju.
2. Program panel menerbitkan pesan kecepatan ke topic `/cmd_vel`.
3. Papan kontrol membaca `/cmd_vel` dan memutar keempat roda.
4. Encoder roda menghitung putaran, dan hasilnya terbit di `/odom`.
5. Lidar membaca tembok yang berubah jaraknya, dan hasilnya terbit di `/scan`.
6. AMCL menggabungkan `/odom`, `/scan`, dan peta, lalu memperbarui posisi robot.
7. Panel mengambil posisi itu dan menggeser gambar robot di peta.

Bila siswa melepas tombol, panel berhenti mengirim perintah dan robot berhenti sendiri dalam sekejap. Pengaman ini disengaja: jika sambungan putus, robot tidak boleh terus melaju.

## Contoh kejadian kedua: misi A ke B

1. Guru menaruh pin A dan pin B di peta, lalu menekan Jalankan Tujuan.
2. Panel mengirim koordinat tujuan ke `move_base`.
3. `move_base` merencanakan jalur dan menerbitkan `/cmd_vel` terus-menerus.
4. Panel memantau posisi robot. Begitu jaraknya ke tujuan kurang dari seperempat meter, robot berhenti sebentar, lalu tujuan diganti ke titik lainnya.

## Peta pikiran yang bisa dipakai sebagai penutup

| Pertanyaan | Dijawab oleh | Bab referensi |
|---|---|---|
| Apa yang bisa dirasakan robot? | sensor | `sensor.md` |
| Bagaimana bagian-bagiannya berbicara? | ROS | `ros.md` |
| Di mana posisinya dan ke mana jalannya? | navigasi | `navigasi.md` |
| Di komputer apa semua itu berjalan? | Linux di Raspberry Pi | `linux-raspberry-pi.md` |
| Mengapa ROS ada di dalam "kotak"? | Docker | `docker.md` |
| Bagaimana kita mengendalikannya dari jauh? | jaringan, IP, NoMachine, panel web | `jaringan-nomachine.md` |
