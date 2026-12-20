# Simulasi TurtleBot3 dengan ROS 1 di Docker

Tujuan: guru dan siswa bisa berlatih sensor, `/cmd_vel`, topic, dan navigasi **tanpa robot fisik**, memakai robot simulasi TurtleBot3 di Gazebo. Versi ROS 1 dipilih supaya perintah dan konsepnya sama dengan robot AMR berbasis ROS 1.

> **CATATAN END-OF-LIFE (EOL), sampaikan ke guru:**
> ROS 1 sudah tidak dikembangkan lagi. **ROS Melodic berakhir dukungannya pada Mei 2023, ROS Noetic (rilis ROS 1 terakhir) pada Mei 2025.** Ubuntu 18.04 dan 20.04 yang menjadi pasangannya juga sudah melewati masa dukungan standar. Artinya tidak ada lagi pembaruan resmi, termasuk perbaikan kelemahan yang baru ditemukan.
> Karena itu **jangan memasang ROS 1 langsung di Ubuntu terbaru atau di komputer harian**. Jalankan di **Docker** memakai image ROS Noetic atau Melodic. Kontainer terisolasi, mudah dibuat ulang bila rusak, dan tidak mengubah sistem komputer. Pakai simulasi ini untuk belajar, bukan untuk sistem produksi baru.

> **Status pengujian:** langkah-langkah di bawah disusun dari dokumentasi resmi ROS dan TurtleBot3 serta praktik umum. **Belum diuji langkah demi langkah di komputer kelas Anda.** Jalankan sekali sendiri sebelum kelas, terutama bagian tampilan grafis (Gazebo dan RViz), yang paling bergantung pada komputer dan kartu grafis.

## Isi
- Pilih versi: Noetic atau Melodic
- Persiapan
- Menjalankan container
- Memasang paket TurtleBot3
- Mengendalikan dan mengamati robot
- Membuat peta dan menavigasi
- Hubungan dengan Materi 1 sampai 4
- Kegiatan siswa
- Bila ada masalah

## Pilih versi: Noetic atau Melodic

| | Noetic | Melodic |
|---|---|---|
| Image Docker | `osrf/ros:noetic-desktop-full` | `osrf/ros:melodic-desktop-full` |
| Python | 3 | 2.7 |
| Baris pertama skrip | `#!/usr/bin/env python3` | `#!/usr/bin/env python` |
| Kapan dipilih | untuk media baru (disarankan) | bila robot fisik di kelas memakai Melodic, supaya perintah identik |

Di bawah, contoh ditulis dengan **noetic**. Untuk Melodic, ganti kata `noetic` menjadi `melodic` (nama image, nama paket `ros-noetic-...`, dan lokasi `/opt/ros/noetic`).

## Persiapan

1. Pasang **Docker**:
   - Linux: ikuti petunjuk resmi Docker untuk distro Anda.
   - Windows 10/11: pasang **Docker Desktop** dengan **WSL2** aktif, dan Ubuntu dari WSL. Jalankan perintah di bawah dari terminal **Ubuntu (WSL)**.
2. Tarik image (sekali saja, ukurannya besar, beberapa GB):

```
docker pull osrf/ros:noetic-desktop-full
```

Image ini sudah berisi Gazebo, RViz, dan alat ROS (`desktop-full`).

## Menjalankan container

Gazebo dan RViz perlu menampilkan jendela. Pilih satu cara.

### Cara A: Linux (jendela tampil langsung)

Izinkan container memakai layar:

```
xhost +local:docker
```

Jalankan container bernama `tb3`:

```
docker run -it --name tb3 -e DISPLAY=$DISPLAY -v /tmp/.X11-unix:/tmp/.X11-unix osrf/ros:noetic-desktop-full
```

Bila komputer punya GPU NVIDIA dan jendelanya hitam atau lambat, ada cara tambahan (NVIDIA Container Toolkit). Bila grafisnya bermasalah, coba menambahkan `-e LIBGL_ALWAYS_SOFTWARE=1` (lebih lambat tetapi lebih tahan masalah).

### Cara B: Windows 11 dengan WSL2 (WSLg)

Dari terminal Ubuntu (WSL):

```
docker run -it --name tb3 -e DISPLAY=$DISPLAY -e WAYLAND_DISPLAY=$WAYLAND_DISPLAY -e XDG_RUNTIME_DIR=$XDG_RUNTIME_DIR -v /tmp/.X11-unix:/tmp/.X11-unix -v /mnt/wslg:/mnt/wslg osrf/ros:noetic-desktop-full
```

Perintah ini panjang. Bila terpotong saat disalin, simpan ke berkas skrip (contoh ada di `scripts/mulai-tb3.sh` pada skill ini) dan jalankan skripnya.

### Cara C: tanpa menyiapkan grafis (lewat browser)

Ada image pihak ketiga yang membawa desktop yang bisa dibuka di browser (noVNC), misalnya keluarga image `tiryoh/ros-desktop-vnc` yang tersedia untuk Melodic dan Noetic. Periksa petunjuk dan ketersediaan versi terbaru di Docker Hub sebelum memakainya. Cara ini paling gampang untuk guru yang tidak ingin mengatur grafis, tetapi memakai image dari pihak lain, jadi uji dulu.

### Setelah container berjalan

Prompt berubah menjadi `root@...:/#`. Itu tanda Anda sudah **di dalam container**. Perintah ROS dijalankan di sini.

Membuka terminal tambahan ke container yang sama (dari terminal komputer, bukan dari dalam container):

```
docker exec -it tb3 bash
```

Menjalankan lagi container yang sudah pernah dibuat (setelah komputer dimatikan):

```
docker start -ai tb3
```

Keluar dari container: `exit`. Menghapus container beserta isinya (bila ingin mulai dari nol):

```
docker rm tb3
```

Setiap terminal baru di dalam container perlu memuat lingkungan ROS:

```
source /opt/ros/noetic/setup.bash
```

Agar otomatis, jalankan sekali:

```
echo "source /opt/ros/noetic/setup.bash" >> ~/.bashrc
```

## Memasang paket TurtleBot3

Di dalam container (pengguna root, tanpa `sudo`):

```
apt update
```

```
apt install -y ros-noetic-turtlebot3 ros-noetic-turtlebot3-simulations
```

Paket pembuatan peta, bila belum ikut terpasang:

```
apt install -y ros-noetic-slam-gmapping ros-noetic-map-server
```

Pilih model robot (setiap terminal, atau masukkan ke `~/.bashrc`):

```
export TURTLEBOT3_MODEL=burger
```

| Model | Sensor penting | Cocok untuk |
|---|---|---|
| `burger` | lidar 2D, IMU, encoder; **tanpa kamera** | sensor dasar, navigasi |
| `waffle_pi` | lidar 2D, IMU, encoder, **kamera** | materi yang butuh kamera |

## Mengendalikan dan mengamati robot

**Terminal 1** (dunia simulasi):

```
roslaunch turtlebot3_gazebo turtlebot3_world.launch
```

Gazebo terbuka berisi dunia dengan tiang-tiang dan robot. Bila pertama kali lama, itu normal (mengunduh model).

**Terminal 2** (`docker exec -it tb3 bash`, lalu source) untuk menyetir dengan keyboard:

```
export TURTLEBOT3_MODEL=burger
```

```
roslaunch turtlebot3_teleop turtlebot3_teleop_key.launch
```

Tekan tombol yang tertulis di layar (umumnya `w` maju, `x` mundur, `a` dan `d` putar, `s` berhenti). Jendela terminal harus dalam fokus.

**Terminal 3** (tampilan data sensor):

```
roslaunch turtlebot3_gazebo turtlebot3_gazebo_rviz.launch
```

RViz menampilkan model robot dan titik-titik lidar.

Lalu amati dengan perintah ROS (Materi 4):

```
rostopic list
```

```
rostopic hz /scan
```

```
rostopic echo -n 1 /odom
```

```
rqt_graph
```

## Membuat peta dan menavigasi

Hentikan teleop dan Gazebo dari sesi sebelumnya bila perlu (Ctrl+C), lalu jalankan ulang dunia simulasi (Terminal 1).

**Membuat peta (SLAM)**, Terminal 2:

```
roslaunch turtlebot3_slam turtlebot3_slam.launch slam_methods:=gmapping
```

Terminal 3: teleop. Jalankan robot pelan-pelan mengelilingi dunia sampai petanya tampak lengkap di RViz. Simpan peta (Terminal 4):

```
rosrun map_server map_saver -f ~/map
```

Menghasilkan `map.pgm` (gambar) dan `map.yaml` (keterangan).

**Navigasi**: tutup SLAM, lalu:

```
roslaunch turtlebot3_navigation turtlebot3_navigation.launch map_file:=$HOME/map.yaml
```

Di RViz: pilih **2D Pose Estimate** dan klik posisi awal robot di peta, lalu **2D Nav Goal** dan klik tujuan. Robot berjalan sendiri sambil menghindari halangan.

## Hubungan dengan Materi 1 sampai 4

| Kegiatan di simulasi | Konsep |
|---|---|
| `rostopic hz /scan`, titik lidar di RViz | Materi 1: lidar |
| `/odom` berubah saat robot berjalan; bandingkan dengan posisi di Gazebo | Materi 1: encoder dan odometri |
| `rostopic echo /imu` saat robot berputar | Materi 1: IMU |
| `waffle_pi`: tampilan `/camera/rgb/image_raw` di `rqt_image_view` | Materi 1: kamera |
| teleop menerbitkan `/cmd_vel`, `rostopic echo /cmd_vel` | Materi 2: `/cmd_vel` dan penggerak diferensial |
| `rqt_graph` saat teleop jalan | Materi 3: node, topic, publisher, subscriber |
| semua perintah di atas, ditambah `rosbag record` dan `rosbag play` | Materi 4 |
| SLAM dan navigasi | bab navigasi (`references/navigasi-konsep.md`) |

## Kegiatan siswa

1. **Pengamat sensor**: catat frekuensi `/scan`, `/odom`, `/imu` dengan `rostopic hz`, lalu jelaskan mengapa berbeda.
2. **Tabrak halangan?**: arahkan robot ke dinding dengan teleop dan amati angka `/scan` di depan robot mengecil.
3. **Diam dan jalan**: kirim `/cmd_vel` dengan `rostopic pub -r 10` (aman di simulasi), lalu hentikan dengan Ctrl+C. Apa yang terjadi pada robot dan pada `/odom`?
4. **Rekam dan putar**: `rosbag record /scan /odom` selama berkeliling, lalu putar ulang dengan `rosbag play` tanpa Gazebo dan amati di `rostopic echo`.
5. **Proyek mini** (siswa menulis sendiri program Python, dibimbing guru): buat satu node yang **berlangganan `/scan`** dan **menerbitkan `/cmd_vel`**: robot maju selama jarak depan aman, lalu berhenti atau berbelok bila ada halangan. Arahkan siswa dulu menggambar diagram node dan topic sebelum menulis kode. Jangan berikan kode jadi; beri petunjuk bertahap.

## Bila ada masalah

| Gejala | Kemungkinan penyebab dan langkah |
|---|---|
| `cannot connect to X server` atau jendela tidak muncul | Linux: jalankan `xhost +local:docker` lagi; Windows: pastikan menjalankan dari terminal Ubuntu (WSL) dan WSLg aktif |
| Gazebo hitam, patah-patah, atau menutup sendiri | kartu grafis tidak dipakai; coba `-e LIBGL_ALWAYS_SOFTWARE=1`, tutup program lain, kecilkan jendela |
| `command not found: roslaunch` | terminal belum di-source: `source /opt/ros/noetic/setup.bash` |
| `Package 'turtlebot3_gazebo' not found` | paket belum terpasang atau `TURTLEBOT3_MODEL` belum diatur; ulangi langkah pemasangan |
| `Unable to communicate with master` | master belum jalan; `roslaunch` biasanya menjalankannya otomatis, atau jalankan `roscore` di terminal terpisah |
| Robot tidak bergerak saat teleop | jendela teleop tidak dalam fokus, atau terminal teleop belum memuat `TURTLEBOT3_MODEL` |
| Container hilang setelah komputer dimatikan | cek `docker ps -a`; jalankan lagi dengan `docker start -ai tb3`. Isi container hilang bila dihapus dengan `docker rm` |
| Ingin menyimpan hasil ke komputer | dari terminal komputer: `docker cp tb3:/root/map.yaml .` |
