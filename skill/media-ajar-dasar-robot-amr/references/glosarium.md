# Glosarium

Definisi satu baris untuk istilah yang muncul di media. Dipakai sebagai bahan bagian "Istilah penting".

## Robot dan navigasi
- **AMR**: Autonomous Mobile Robot. Robot beroda yang menentukan jalannya sendiri.
- **AGV**: Automated Guided Vehicle. Robot yang mengikuti jalur tetap.
- **SLAM**: membuat peta sambil menentukan posisi pada saat yang sama.
- **Peta (map)**: gambar denah ruangan hasil SLAM.
- **AMCL**: program lokalisasi yang menebak posisi robot di peta memakai partikel.
- **Partikel**: satu "tebakan posisi" dalam AMCL.
- **Lokalisasi**: menentukan posisi robot di peta.
- **Costmap**: peta yang menandai daerah dekat halangan sebagai "mahal" agar robot menjauh.
- **move_base**: paket pengatur perjalanan yang menerima tujuan dan menghasilkan perintah gerak.
- **Perencana global / lokal**: jalur lengkap ke tujuan / kecepatan sesaat untuk mengikuti jalur dan menghindari halangan.
- **Goal / tujuan**: titik dan arah yang dituju robot.

## Sensor dan aktuator
- **Lidar**: sensor jarak berbasis laser yang berputar.
- **Scan**: satu putaran penuh hasil ukur lidar.
- **IMU**: modul berisi giroskop dan akselerometer.
- **Giroskop / Akselerometer**: mengukur kecepatan berputar / percepatan.
- **Encoder**: penghitung putaran poros motor.
- **Odometri**: perkiraan posisi dari putaran roda.
- **Bumper**: sakelar sentuh untuk mendeteksi benturan.
- **Sensor fusion**: menggabungkan beberapa sensor untuk hasil yang lebih akurat dan andal.
- **Persepsi**: mengubah data mentah sensor menjadi informasi yang berarti.
- **Derau (noise)**: getaran acak pada data sensor.
- **Drift**: penyimpangan yang pelan-pelan membesar.
- **Aktuator**: bagian yang menghasilkan gerak (motor, servo).
- **Motor DC / BLDC**: motor dengan sikat / tanpa sikat.
- **Servo**: motor dengan sensor posisi dan kontrol bawaan; diatur sudutnya.
- **Driver motor**: penguat daya yang mengalirkan arus besar ke motor.
- **PWM**: mengatur daya rata-rata dengan menyala-mati sangat cepat.
- **PID**: metode kontrol umpan balik yang menyesuaikan keluaran berdasarkan selisih dari target.
- **Kinematika**: ilmu gerak (arah, kecepatan, posisi) tanpa menghitung gaya dan massa.
- **Diferensial / Ackermann / mecanum**: jenis penggerak roda.

## ROS
- **ROS**: kerangka kerja perangkat lunak robot (bukan sistem operasi).
- **Master / roscore**: penghubung yang mempertemukan node; juga menjalankan parameter server dan rosout.
- **Node**: satu program dengan satu tugas.
- **Topic**: saluran bernama tempat pesan mengalir.
- **Publisher / Subscriber**: node yang mengirim / membaca pesan di sebuah topic.
- **Message**: isi pesan, selalu bertipe tetap.
- **Service**: tanya-jawab sinkron (request dan response).
- **Action**: tugas lama yang bisa dipantau dan dibatalkan (goal, feedback, result).
- **Parameter server**: tempat menyimpan pengaturan yang bisa dibaca node.
- **Launch file**: berkas XML yang menjalankan banyak node dan parameter sekaligus.
- **Workspace (catkin)**: folder kerja proyek ROS 1; berisi `src`, `build`, `devel`.
- **Package**: kumpulan berkas untuk satu fungsi; wajib punya `CMakeLists.txt` dan `package.xml`.
- **catkin**: sistem build ROS 1.
- **`/cmd_vel`**: topic perintah kecepatan (`geometry_msgs/Twist`).
- **TF / frame**: sistem koordinat tiap bagian robot dan hubungan di antaranya.
- **rosbag**: alat merekam dan memutar ulang data topic.
- **RViz / Gazebo**: penampil data robot / simulator dunia dan robot.
- **DDS**: perangkat lunak penghubung di ROS 2 yang menggantikan peran Master.
- **EOL (end-of-life)**: masa dukungan resmi sudah berakhir.

## Docker (untuk simulasi)
- **Image**: cetakan atau paket instalasi.
- **Container**: satu "kotak" yang menjalankan image; terpisah dari sistem komputer.
