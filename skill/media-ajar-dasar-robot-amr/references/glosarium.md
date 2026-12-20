# Glosarium

Definisi satu baris untuk istilah yang muncul di media. Dipakai sebagai bahan bagian "Istilah penting".

## Robot dan navigasi
- **AMR**: Autonomous Mobile Robot. Robot beroda yang menentukan jalannya sendiri.
- **AGV**: Automated Guided Vehicle. Robot yang mengikuti jalur tetap (garis, magnet).
- **SLAM**: membuat peta sambil menentukan posisi pada saat yang sama.
- **gmapping**: program pembuat peta dari lidar dan odometri yang dipakai di robot kita.
- **Peta (map)**: gambar denah ruangan; abu terang = kosong, hitam = tembok, teal = belum diketahui.
- **AMCL**: program lokalisasi yang menebak posisi robot di peta memakai partikel.
- **Partikel**: satu "tebakan posisi" dalam AMCL; ribuan partikel dipakai sekaligus.
- **Sebaran (spread)**: seberapa berkumpul partikel; kecil = sepakat, belum tentu benar.
- **Lokalisasi**: menentukan posisi robot di peta.
- **Lokalisasi global**: menyebar partikel ke seluruh peta untuk mencari posisi dari nol.
- **Costmap**: peta yang menandai daerah dekat halangan sebagai "mahal" agar robot menjauh.
- **move_base**: program pengatur perjalanan yang menerima tujuan dan menghasilkan perintah gerak.
- **Perencana global**: menggambar jalur lengkap dari posisi sekarang ke tujuan.
- **Perencana lokal (DWA)**: memilih kecepatan sesaat untuk mengikuti jalur dan menghindari halangan.
- **Goal / tujuan**: titik dan arah yang dituju robot.
- **Pin A / Pin B**: titik tujuan yang dipasang guru di peta untuk misi bolak-balik.

## Sensor dan aktuator
- **Lidar**: sensor jarak berbasis laser yang berputar.
- **Scan**: satu putaran penuh hasil ukur lidar.
- **IMU**: modul berisi giroskop dan akselerometer.
- **Giroskop**: mengukur kecepatan berputar.
- **Akselerometer**: mengukur percepatan.
- **Encoder**: penghitung putaran poros motor.
- **Odometri**: perkiraan posisi dari putaran roda.
- **Drift**: penyimpangan yang menumpuk pelan-pelan.
- **Selip**: roda berputar tetapi robot tidak bergerak sejauh itu.
- **Kamera kedalaman (depth)**: kamera yang memberi jarak untuk tiap titik gambar.
- **Aktuator**: bagian yang menggerakkan sesuatu (motor, servo, buzzer, lampu).
- **Roda mecanum**: roda dengan rol miring yang memungkinkan gerak menyamping.
- **Servo**: motor kecil yang sudutnya bisa diatur, dipakai pada lengan robot.

## ROS
- **ROS**: kerangka kerja perangkat lunak robot; bukan sistem operasi.
- **Node**: satu program kecil dengan satu tugas.
- **Topic**: saluran bernama untuk pesan.
- **Message**: isi pesan yang berjenis tetap.
- **Publisher / subscriber**: pengirim / pembaca di sebuah topic.
- **Master / roscore**: pengatur yang mempertemukan node.
- **Service**: tanya-jawab sekali jalan antar node.
- **Action**: tugas panjang yang bisa dipantau (mis. menuju tujuan).
- **rosrun**: menjalankan satu node.
- **roslaunch**: menjalankan banyak node sesuai berkas launch.
- **Package (paket)**: folder berisi program, pengaturan, dan berkas launch yang saling terkait.
- **Bringup**: kumpulan program dasar yang dinyalakan agar robot hidup (driver, sensor).
- **`/cmd_vel`**: topic perintah kecepatan untuk menggerakkan robot.
- **Frame**: sistem koordinat milik satu bagian robot.
- **TF**: layanan yang mengatur hubungan antar frame.
- **Melodic**: versi ROS 1 yang dipakai di robot kita.

## Linux dan komputer
- **Raspberry Pi**: komputer papan tunggal yang menjadi otak robot.
- **Sistem operasi (OS)**: program induk yang mengatur perangkat keras.
- **Linux**: keluarga sistem operasi bebas; Raspberry Pi OS dan Ubuntu termasuk di dalamnya.
- **Terminal**: jendela untuk mengetik perintah.
- **Prompt**: tulisan sebelum kursor di terminal yang memberi tahu pengguna dan lokasi.
- **Host**: komputer fisik yang menjalankan Docker (di sini Raspberry Pi).
- **sudo**: menjalankan perintah sebagai administrator.
- **Service (systemd)**: program yang otomatis berjalan saat komputer menyala.
- **Folder rumah (`~`)**: folder pribadi pengguna, `/home/pi` untuk pengguna `pi`.

## Jaringan
- **IP address**: alamat perangkat di jaringan.
- **Router**: perangkat yang menghubungkan perangkat-perangkat dalam jaringan dan memberi alamat.
- **DHCP**: cara router membagikan alamat IP secara otomatis.
- **Port**: nomor "pintu" program di sebuah komputer.
- **WiFi / LAN**: jaringan nirkabel / berkabel.
- **Ping**: uji apakah perangkat lain terjangkau.
- **NoMachine**: program yang menampilkan layar komputer lain (desktop jarak jauh).
- **SSH**: sambungan terminal teks yang aman ke komputer lain.
- **Remote desktop**: melihat dan mengendalikan layar komputer lain dari jauh.
- **Client isolation**: pengaturan WiFi yang melarang perangkat saling berhubungan.

## Docker
- **Docker**: alat yang membungkus program beserta lingkungannya ke dalam container.
- **Image**: cetakan atau paket dasar untuk membuat container.
- **Container**: hasil menjalankan image; "kotak" tempat ROS berjalan.
- **`docker exec`**: menjalankan perintah di dalam container yang sedang hidup.
- **`docker cp`**: menyalin berkas antara host dan container.
- **Volume**: folder yang dibagi agar data tidak hilang saat container dibuat ulang.
- **`--net=host`**: container memakai jaringan host langsung.

## Panel kontrol
- **Panel / dashboard**: halaman web kontrol robot buatan sekolah (port 5000).
- **Teleop**: mengendalikan robot dengan tombol secara langsung.
- **Flask**: kerangka Python yang dipakai membuat server panel.
- **API**: pintu program yang bisa dipanggil oleh program lain (di sini oleh halaman panel).
