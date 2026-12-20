# Sensor dan aktuator robot AMR

Sensor adalah indera robot: mengubah keadaan dunia (jarak, putaran, cahaya) menjadi angka yang bisa dibaca program. Di ROS, tiap sensor "menyiarkan" angkanya ke sebuah **topic** (lihat `ros.md`).

## Isi
- Ringkasan sensor di robot kita
- Lidar
- IMU
- Odometri roda
- Kamera
- Baterai
- Aktuator (yang digerakkan robot)
- Kenapa satu sensor tidak cukup
- Demo yang aman untuk kelas

## Ringkasan sensor di robot kita

Data di bawah terbaca dari panel kontrol robot SMK Telkom Jakarta. Frekuensinya bisa berbeda sedikit di unit lain atau di waktu lain.

| Sensor | Topic | Terbaca sekitar | Dipakai untuk |
|---|---|---|---|
| Lidar 4ROS | `/scan` | 11 kali per detik | membuat peta, mengetahui posisi, menghindari halangan |
| IMU | `/imu/imu_data` | 20 kali per detik | mengukur putaran badan robot |
| Odometri roda | `/odom` | 20 kali per detik | memperkirakan posisi dari putaran roda |
| Kamera warna (Astra Plus) | diakses lewat `/dev/video0` | gambar | melihat, mengenali objek |
| Kamera kedalaman (Astra Plus) | `/camera/depth/image_raw` | tidak dinyalakan di Bringup standar | jarak tiap titik gambar |
| Baterai | `/voltage` | tegangan dalam volt | memantau daya |

Prinsipnya berlaku untuk robot mana pun. Nama topic dan frekuensi hanya berlaku untuk robot kita.

## Lidar

**Prinsip.** Lidar memancarkan sinar laser kecil, lalu mengukur berapa lama (atau bagaimana fase) pantulannya kembali. Dari situ didapat jarak ke benda. Kepala lidar berputar sehingga jarak diukur ke banyak arah dalam satu putaran. Satu putaran lengkap disebut satu **scan**.

**Analogi.** Seperti berdiri di ruang gelap sambil berteriak ke segala arah lalu menghitung berapa lama gemanya kembali, hanya saja memakai cahaya.

**Hal penting untuk siswa:**
- Lidar di robot ini **2D**: ia hanya mengukur pada satu bidang datar setinggi lidar. Benda yang lebih rendah atau lebih tinggi dari bidang itu (kaki meja, tepi tangga) tidak terlihat.
- Kaca bening dan permukaan hitam sangat mengilap dapat membuat pantulan tidak kembali, sehingga benda itu "tidak ada" bagi lidar.
- Lidar **bukan kamera**. Ia hanya memberi jarak, tidak memberi warna atau bentuk benda.
- Datanya berupa daftar jarak per sudut (di ROS: pesan `LaserScan`: `ranges`, `angle_min`, `angle_increment`). Nilai tak terhingga (`inf`) atau `NaN` berarti tidak ada pantulan dalam jangkauan.
- Angka jangkauan dan ketelitian lidar **tidak ditulis di sini**. Ambil dari datasheet lidar.

## IMU

**Prinsip.** IMU (Inertial Measurement Unit) berisi **giroskop** (mengukur seberapa cepat robot berputar) dan **akselerometer** (mengukur percepatan, termasuk tarikan gravitasi).

**Hal penting untuk siswa:**
- Menjumlahkan kecepatan putar dari giroskop selama beberapa saat menghasilkan **sudut putar**. Itu yang dipakai panel kita untuk memastikan robot berputar 360° penuh, bukan sekadar "berputar sekian detik".
- Giroskop pelan-pelan **menyimpang (drift)**: makin lama dijumlahkan, makin besar selisihnya dari sudut sebenarnya.
- Menghitung jarak dari akselerometer sangat tidak akurat karena kesalahan menumpuk dua kali. Karena itu IMU jarang dipakai sendirian untuk posisi.

## Odometri roda

**Prinsip.** Setiap motor punya **encoder** yang menghitung putaran porosnya. Dari putaran keempat roda, program menghitung berapa jauh dan ke arah mana robot bergerak sejak awal. Hasilnya posisi (x, y) dan arah (yaw) relatif terhadap titik awal robot menyala, dibagikan di topic `/odom`.

**Hal penting untuk siswa:**
- Robot ini memakai **roda mecanum**. Rodanya punya rol miring sehingga robot bisa bergerak menyamping, tetapi rol itu juga membuat roda **mudah selip**.
- Roda selip berarti roda berputar tetapi robot tidak bergerak sejauh itu. Odometri tetap mencatat putaran roda, jadi posisi yang dihitung **menyimpang** dari kenyataan. Kesalahannya menumpuk makin jauh robot berjalan.
- Itu sebabnya odometri saja tidak cukup untuk robot yang harus bolak-balik dengan tepat (lihat `navigasi.md`).

## Kamera

- **Kamera warna** memberi gambar seperti kamera biasa.
- **Kamera kedalaman** memberi jarak untuk tiap titik gambar. Kombinasi keduanya memungkinkan robot tahu "ada botol, jaraknya sekian".
- Di Bringup standar robot kita, kamera kedalaman belum dinyalakan, jadi topic kedalaman terlihat 0 Hz. Itu normal, bukan kerusakan.
- Materi pengolahan gambar ada di bab Computer Vision (Lab Maya Penglihatan Robot), jadi di sini cukup pengenalan.

## Baterai

Tegangan baterai dibaca dalam volt dan dibagikan di `/voltage`. Robot yang baterainya terlalu rendah dapat bergerak lemah atau tiba-tiba mati. Batas tegangan aman mengikuti datasheet baterai, jangan menebak angkanya.

## Aktuator (yang digerakkan robot)

| Aktuator | Topic di robot kita | Fungsi |
|---|---|---|
| Roda mecanum x4 | `/cmd_vel` | menggerakkan robot |
| Lengan robot (servo) | `/ArmAngleUpdate` | menggerakkan sendi lengan |
| Buzzer | `/Buzzer` | bunyi |
| Lampu RGB | `/RGBLight` | lampu warna |

Perintah gerak `/cmd_vel` berisi tiga angka: kecepatan maju-mundur (`linear.x`), kecepatan menyamping (`linear.y`, hanya bisa pada roda mecanum), dan kecepatan putar (`angular.z`).

## Kenapa satu sensor tidak cukup

Setiap sensor punya kelemahan, dan kelemahan itu saling menutup:

| Sensor | Kelebihan | Kelemahan |
|---|---|---|
| Odometri roda | halus, cepat, selalu ada | menyimpang karena selip |
| IMU | bagus untuk putaran | menyimpang pelan, buruk untuk jarak |
| Lidar | mengukur jarak nyata ke tembok | tidak tahu "ini di mana" tanpa peta, bisa tertipu kaca |

Karena itu robot menggabungkan semuanya: odometri dan IMU memberi perkiraan cepat, lidar dan peta mengoreksinya (lihat `navigasi.md`).

## Demo yang aman untuk kelas

Perintah dijalankan **di dalam container** (lihat `docker.md`). Semuanya hanya membaca data, tidak menggerakkan robot.

Melihat daftar topic:

```
rostopic list
```

Mengukur seberapa sering lidar mengirim data:

```
rostopic hz /scan
```

Tekan Ctrl+C untuk berhenti. Membaca satu data odometri:

```
rostopic echo -n 1 /odom
```

Demo yang menarik: buka panel kontrol, nyalakan teleop, gerakkan robot pelan-pelan sambil siswa memperhatikan titik hijau lidar di peta berubah. Lalu minta siswa menebak mengapa titik itu kadang tidak menempel di tembok (jawabannya: posisi robot menurut peta belum tepat).
