# Materi 1. Sensor robot AMR

Sensor adalah indera robot: mengubah keadaan dunia (jarak, putaran, percepatan, cahaya, sentuhan) menjadi angka yang bisa dibaca program. Robot AMR (Autonomous Mobile Robot) mengambil keputusan sendiri, dan keputusan yang baik hanya mungkin bila data sensornya baik.

## Isi
- Dari sensor sampai pemahaman (persepsi)
- Lidar
- IMU
- Encoder dan odometri
- Bumper
- Kamera
- Sensor fusion: kenapa satu sensor tidak cukup
- Cara menjelaskan ke siswa
- Latihan dan kesalahan umum

## Dari sensor sampai pemahaman

Urutan yang dilalui data (sebut di slide pertama bab ini):

1. Sensor menghasilkan **data mentah** (daftar jarak, kecepatan putar, jumlah pulsa).
2. Data mentah mengandung **derau (noise)**: angkanya bergetar walau keadaan sebenarnya tetap.
3. Perangkat lunak **menyaring dan mengolah** data itu.
4. Robot **memahami lingkungannya**: ada tembok di depan, posisiku bergeser, ada orang lewat.

Proses mengubah data mentah menjadi informasi yang berguna disebut **persepsi (perception)**. Kalimat yang mudah diingat: *sensor memberi angka, persepsi memberi arti.*

## Lidar

**Prinsip.** Lidar memancarkan cahaya laser, lalu menghitung berapa lama (atau bagaimana fase) pantulannya kembali. Dari situ didapat jarak ke benda. Kepala lidar berputar sehingga jarak diukur ke banyak arah. Satu putaran penuh disebut satu **scan**.

**Analogi.** Berdiri di ruang gelap sambil berteriak ke segala arah lalu menghitung berapa lama gema kembali, hanya saja memakai cahaya.

**Hal penting untuk siswa:**
- Lidar **2D** mengukur pada satu bidang datar saja. Benda yang lebih rendah atau lebih tinggi dari bidang itu (kaki meja, tepi tangga) tidak terlihat. Lidar **3D** mengukur banyak bidang sekaligus dan menghasilkan awan titik.
- Kaca bening dan permukaan hitam sangat mengilap bisa tidak memantulkan sinar kembali, sehingga bagi lidar benda itu "tidak ada".
- Lidar **bukan kamera**: ia memberi jarak, bukan warna atau bentuk.
- Di ROS, hasil lidar 2D berupa pesan `sensor_msgs/LaserScan` dengan bidang penting `ranges` (jarak per sudut), `angle_min`, `angle_max`, `angle_increment`, `range_min`, `range_max`. Nilai `inf` atau `NaN` berarti tidak ada pantulan dalam jangkauan. Nama topic yang lazim: `/scan`.
- Kegunaan: mendeteksi tembok dan halangan, membuat peta 2D, membantu menentukan posisi, dan bekerja juga di ruang gelap.
- Jangkauan dan ketelitian berbeda tiap tipe. **Jangan menyebut angka** kecuali dari datasheet lidar yang dipakai.

## IMU

**Prinsip.** IMU (Inertial Measurement Unit) berisi **giroskop** (kecepatan berputar) dan **akselerometer** (percepatan, termasuk tarikan gravitasi). Sebagian IMU menambah **magnetometer** (arah medan magnet, seperti kompas).

**Hal penting untuk siswa:**
- Menjumlahkan kecepatan putar giroskop dari waktu ke waktu menghasilkan **sudut putar**. Itu sebabnya IMU bagus untuk **arah hadap (yaw)**.
- Giroskop **menyimpang pelan (drift)**: makin lama dijumlahkan, makin besar selisihnya dari sudut sebenarnya.
- Menghitung **jarak** dari akselerometer sangat tidak akurat, karena kesalahan ikut dijumlahkan dua kali. Karena itu IMU jarang dipakai sendirian untuk posisi.
- IMU membantu menstabilkan gerakan dan mengurangi kesalahan odometri.
- Di ROS: pesan `sensor_msgs/Imu` (orientasi, kecepatan sudut, percepatan linear). Nama topic yang lazim: `/imu/data` atau `/imu`.

## Encoder dan odometri

**Prinsip.** **Encoder** dipasang di poros motor dan menghitung putarannya (pulsa per putaran). Dari putaran roda dan ukuran roda dihitung jarak dan kecepatan. **Odometri** adalah memperkirakan posisi (x, y) dan arah (yaw) robot dari putaran roda sejak titik awal.

**Hal penting untuk siswa:**
- Odometri menjawab "sejauh apa dan ke mana aku sudah bergerak?", bukan "aku di mana di ruangan ini?".
- Kelemahannya: **roda bisa selip**, lantai bisa tidak rata, ukuran roda tidak persis. Kesalahan **menumpuk** makin jauh robot berjalan.
- Karena itu odometri hampir selalu digabung dengan IMU dan lidar, dan lokalisasi dikoreksi berkala (re-localization).
- Di ROS, hasilnya pesan `nav_msgs/Odometry`. Nama topic yang lazim: `/odom`.
- Encoder juga dipakai sebagai **umpan balik** kecepatan motor (lihat Materi 2).

## Bumper

**Prinsip.** Bumper adalah sakelar sentuh di badan robot. Saat tertekan karena benturan, ia mengirim sinyal.

**Hal penting untuk siswa:**
- Bumper adalah **mekanisme keselamatan terakhir**: lidar dan kamera mencegah tabrakan, bumper memastikan robot berhenti kalau tabrakan tetap terjadi.
- Datanya sederhana (tertekan atau tidak), sehingga cocok untuk diskusi tentang sinyal digital.
- Tidak semua robot punya bumper. Bila robot kelas tidak punya, bahas konsepnya lewat gambar atau simulasi.

## Kamera

- **Kamera warna (RGB)** memberi gambar. Di ROS: `sensor_msgs/Image`, nama topic yang lazim `/camera/image_raw` atau `/camera/rgb/image_raw`.
- **Kamera kedalaman (depth)** memberi jarak untuk tiap titik gambar. Gabungan warna dan kedalaman memungkinkan robot tahu "ada botol di depan, jaraknya sekian".
- Kamera sensitif terhadap cahaya (gelap, silau). Lidar tidak.
- Pengolahan gambar (mengenali objek, warna, garis) adalah bab tersendiri (computer vision). Di materi dasar cukup pengenalan.

## Sensor fusion: kenapa satu sensor tidak cukup

Tidak ada sensor yang sempurna. Kelemahan satu sensor ditutup oleh yang lain:

| Sensor | Kelebihan | Kelemahan |
|---|---|---|
| Encoder / odometri | halus, cepat, selalu tersedia | menyimpang karena selip, kesalahan menumpuk |
| IMU | bagus untuk putaran (arah) | drift pelan, buruk untuk jarak |
| Lidar | mengukur jarak nyata ke tembok | tidak tahu "aku di mana" tanpa peta, bisa tertipu kaca |
| Kamera | kaya informasi (warna, bentuk) | bergantung cahaya, butuh pengolahan berat |
| Bumper | pasti dan sederhana | baru bekerja setelah benturan |

**Sensor fusion** adalah menggabungkan beberapa sensor untuk hasil yang lebih akurat, aman, dan andal daripada sensor tunggal. Contoh yang bisa diceritakan:
- Odometri + IMU memberi perkiraan gerak yang cepat (IMU mengoreksi arah, roda memberi jarak).
- Lidar + peta mengoreksi perkiraan itu secara berkala (lihat bab navigasi).
- Teknik penggabungan yang sering disebut: filter Kalman (Extended Kalman Filter, EKF). Cukup disebut namanya di tingkat dasar.

Ringkasan satu kalimat: **sensor bekerja bersama, bukan sendiri-sendiri**: lidar untuk persepsi lingkungan, IMU untuk orientasi dan gerak, encoder untuk jarak dan kecepatan, bumper untuk keselamatan.

## Cara menjelaskan ke siswa

1. Mulai dari indera manusia: mata (kamera), telinga/gema (lidar), telinga bagian dalam yang menjaga keseimbangan (IMU), menghitung langkah (encoder), meraba (bumper).
2. Tunjukkan datanya, bukan hanya gambarnya. Di ROS, `rostopic echo` dan `rostopic hz` membuat angka sensor terlihat (lihat Materi 4).
3. Sebelum membahas fusion, minta siswa menebak: "apa yang terjadi kalau roda selip?".

## Latihan dan kesalahan umum

Latihan:
- Pasangkan sensor dengan besaran yang diukur (jarak, putaran poros, kecepatan sudut, sentuhan, warna).
- Gambar diagram: sensor mana yang menolong saat roda selip, saat melewati kaca, saat ruangan gelap.
- Di simulasi atau robot: amati frekuensi tiap sensor dengan `rostopic hz` lalu bandingkan.

Salah kaprah yang cocok jadi pengecoh soal:
- "Lidar itu kamera yang melihat warna." (Lidar mengukur jarak, tanpa warna.)
- "Odometri roda selalu akurat." (Roda selip, kesalahan menumpuk.)
- "IMU dipakai untuk mengukur jarak tempuh." (IMU baik untuk putaran, buruk untuk jarak.)
- "Lidar melihat semua benda." (Lidar 2D hanya satu bidang, dan kaca bisa tidak terlihat.)
