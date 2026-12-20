# Materi 4. Perintah ROS, workspace, dan package

Perintah di bab ini sama persis di ROS Melodic dan ROS Noetic. Di ROS 2 bentuknya berbeda (`ros2 topic list`, dst.), jadi beri label bila keduanya muncul.

## Isi
- Aturan umum memakai perintah ROS
- rosnode
- rosrun
- roslaunch
- rosmsg
- rostopic
- rosservice
- rosbag
- rosparam
- rospack
- roscore
- Workspace catkin
- Package: CMakeLists.txt dan package.xml
- Urutan latihan

## Aturan umum

- Semua perintah dijalankan di **terminal yang sudah punya lingkungan ROS** (sudah di-`source`). Bila muncul `command not found` atau tidak bisa terhubung ke master, periksa dulu terminalnya dan apakah `roscore` sudah berjalan.
- Hampir semua perintah `ros...` bisa dilengkapi dengan **Tab** (nama topic, node, package). Ajarkan siswa menekan Tab dua kali untuk melihat pilihan.
- Perintah yang menampilkan data terus-menerus dihentikan dengan **Ctrl+C**.

## rosnode: memeriksa node

| Perintah | Fungsi |
|---|---|
| `rosnode list` | menampilkan semua node yang sedang berjalan |
| `rosnode info nama_node` | menampilkan informasi rinci node (topic apa yang diterbitkan dan dilanggani) |
| `rosnode kill nama_node` | mengakhiri sebuah node |
| `rosnode ping nama_node` | menguji apakah node itu hidup |
| `rosnode machine` | daftar node pada mesin tertentu, atau daftar mesin |
| `rosnode cleanup` | menghapus catatan node yang sudah tidak bisa dihubungi (sisa node yang mati mendadak) |

## rosrun: menjalankan satu node

Bentuk: `rosrun nama_paket nama_executable`

ROS mencari package itu, memeriksa executable-nya ada, lalu menjalankannya. Contoh: `rosrun turtlesim turtlesim_node`. Untuk program Python buatan sendiri, file harus bisa dieksekusi (`chmod +x`).

## roslaunch: menjalankan banyak node dari file launch

Bentuk: `roslaunch nama_paket nama_file.launch`

File launch (XML) mengelompokkan banyak node yang harus jalan bersama. Fungsinya:
- **meluncurkan banyak node sekaligus** (lebih praktis daripada `rosrun` satu per satu);
- **mengatur parameter** yang dibutuhkan node (konfigurasi sensor, filter, kontrol);
- **mengatur urutan dan ketergantungan** peluncuran;
- **memberi nama dan namespace** supaya beberapa salinan node bisa berjalan berdampingan.

Analogi: `rosrun` seperti menyalakan satu lampu, `roslaunch` seperti menekan saklar utama yang menyalakan semua lampu ruangan sesuai daftar. Robot lengkap butuh puluhan node, jadi hampir selalu dijalankan dengan `roslaunch`.

## rosmsg: melihat tipe pesan

| Perintah | Fungsi |
|---|---|
| `rosmsg show tipe` | menampilkan isi sebuah tipe pesan (contoh: `rosmsg show geometry_msgs/Twist`) |
| `rosmsg list` | daftar semua tipe pesan |
| `rosmsg package nama_paket` | daftar pesan milik sebuah package |
| `rosmsg packages` | daftar package yang punya pesan |
| `rosmsg md5 tipe` | nilai pemeriksa (MD5) sebuah tipe; dipakai ROS untuk memastikan pengirim dan penerima memakai definisi yang sama |

(Untuk service, alat serupa bernama `rossrv`.)

## rostopic: berinteraksi dengan topic

| Perintah | Fungsi |
|---|---|
| `rostopic list` | daftar topic yang aktif |
| `rostopic echo /topic` | menampilkan pesan yang lewat di topic itu |
| `rostopic echo -n 1 /topic` | menampilkan satu pesan saja |
| `rostopic hz /topic` | menampilkan seberapa sering pesan terbit (frekuensi) |
| `rostopic bw /topic` | menampilkan bandwidth (banyaknya data per detik) |
| `rostopic info /topic` | siapa publisher dan subscriber-nya, dan tipenya |
| `rostopic type /topic` | menampilkan tipe pesan topic |
| `rostopic find tipe` | **mencari topic berdasarkan tipe pesannya** |
| `rostopic pub /topic tipe isi` | mempublikasikan data ke topic |

Contoh `pub` (satu kali, aman):

```
rostopic pub -1 /amr_status std_msgs/String "data: 'halo'"
```

`-1` berarti kirim sekali; `-r 2` berarti kirim terus 2 kali per detik. **Hati-hati**: `pub` yang berulang ke topic perintah gerak membuat robot terus bergerak sampai dihentikan.

## rosservice: berinteraksi dengan service

| Perintah | Fungsi |
|---|---|
| `rosservice list` | daftar service yang aktif |
| `rosservice info /service` | informasi tentang service |
| `rosservice type /service` | tipe service |
| `rosservice args /service` | nama-nama argumen yang diminta service |
| `rosservice call /service argumen` | memanggil service dengan argumen |
| `rosservice find tipe` | **mencari service berdasarkan tipenya** |
| `rosservice uri /service` | alamat ROSRPC service |

Catatan untuk media: di slide sumber, `rosservice find` tertulis "menemukan topik berdasarkan jenisnya". Itu keliru. `rosservice find` mencari **service**, sedangkan yang mencari **topic** berdasarkan tipe adalah `rostopic find`.

## rosbag: merekam dan memutar ulang data

Berguna untuk debugging, analisis, dan menguji ulang tanpa robot: rekam data topic sekali, putar ulang berkali-kali.

| Perintah | Fungsi |
|---|---|
| `rosbag record /topic1 /topic2` | merekam topic tertentu ke file `.bag` |
| `rosbag record -a` | merekam semua topic (berat) |
| `rosbag play berkas.bag` | memutar ulang isi rekaman, waktu tersinkron |
| `rosbag info berkas.bag` | merangkum isi rekaman |
| `rosbag check` | memeriksa apakah rekaman bisa dimainkan di sistem sekarang atau perlu dimigrasi |
| `rosbag compress` | **mengkompres** berkas rekaman |
| `rosbag decompress` | **mendekompresi** berkas rekaman (kebalikan compress) |
| `rosbag filter` | membuat rekaman baru berisi pesan terpilih saja |
| `rosbag fix` | memperbaiki pesan dalam rekaman agar bisa diputar di sistem sekarang |
| `rosbag reindex` | membangun ulang indeks rekaman yang rusak atau terpotong |
| `rosbag help` | bantuan |

Catatan untuk media: di slide sumber, `decompress` tertulis "mengkompres". Yang benar: `compress` mengkompres, `decompress` mendekompresi.

## rosparam: parameter server

| Perintah | Fungsi |
|---|---|
| `rosparam list` | daftar parameter |
| `rosparam get nama` | membaca nilai parameter |
| `rosparam set nama nilai` | mengubah parameter |
| `rosparam delete nama` | menghapus parameter |
| `rosparam dump berkas` | menyimpan parameter ke berkas |
| `rosparam load berkas` | memuat parameter dari berkas |

## rospack: informasi package

| Perintah | Fungsi |
|---|---|
| `rospack find nama_paket` | menunjukkan lokasi package |
| `rospack list` | daftar semua package yang dikenal |
| `rospack depends nama_paket` | ketergantungan package |
| `rospack profile` | membangun ulang catatan lokasi package (dipakai setelah menambah package baru) |
| `rospack help` | cara pakai |

`rospack` bekerja dengan membaca `package.xml` setiap package.

## roscore

Menjalankan Master, Parameter Server, dan rosout (lihat Materi 3). Biarkan terminalnya terbuka. Hentikan dengan Ctrl+C.

## Workspace catkin

**Workspace** adalah folder tempat proyek ROS dikelola, seperti gudang yang memuat banyak package. Sistem build ROS 1 bernama **catkin**. Empat folder utamanya:

| Folder | Isi |
|---|---|
| `src` | source space: kode sumber package. **Satu-satunya yang diisi manusia.** |
| `build` | hasil antara kompilasi (cache, berkas CMake) |
| `devel` | hasil jadi untuk pengembangan: program, pustaka, dan skrip `setup.bash` |
| `install` | ruang instalasi (jarang dipakai di pembelajaran dasar) |

Membuat workspace:

```
mkdir -p ~/catkin_ws/src
```

```
cd ~/catkin_ws
```

```
catkin_make
```

```
source devel/setup.bash
```

`source devel/setup.bash` memberi tahu terminal ini di mana package workspace berada. **Harus diulang di setiap terminal baru**, atau ditaruh di `~/.bashrc` supaya otomatis.

## Package

**Package** adalah satu paket folder dan file berisi kode yang melakukan satu fungsi tertentu. Hanya dua berkas yang **wajib**: `CMakeLists.txt` dan `package.xml`.

Membuat package:

```
cd ~/catkin_ws/src
```

```
catkin_create_pkg my_pkg rospy std_msgs roscpp
```

(Argumen setelah nama package adalah package yang dibutuhkan: `rospy` untuk Python, `roscpp` untuk C++, `std_msgs` untuk tipe pesan standar.) Setelah itu jalankan `catkin_make` di folder workspace.

Isi umum sebuah package:

| Isi | Fungsi |
|---|---|
| `CMakeLists.txt` | aturan kompilasi package |
| `package.xml` | deskripsi (metadata) package |
| `src/` | kode sumber C++ atau Python |
| `scripts/` | skrip Python atau shell yang dijalankan langsung |
| `include/` | berkas header C++ |
| `launch/` | file launch |
| `config/` | berkas konfigurasi parameter |
| `msg/`, `srv/`, `action/` | definisi pesan, service, dan action buatan sendiri |
| `meshes/`, `urdf/` | model 3D dan deskripsi robot |

### CMakeLists.txt

Berkas aturan sistem kompilasi. Saat `catkin_make` berjalan, ia menemukan `CMakeLists.txt` setiap package lalu membangun sesuai aturan di dalamnya. Fungsi-fungsi yang paling sering muncul:

| Fungsi | Arti |
|---|---|
| `cmake_minimum_required()` | versi CMake minimum |
| `project()` | nama package |
| `find_package()` | menemukan package lain yang dibutuhkan saat kompilasi |
| `catkin_python_setup()` | mengaktifkan dukungan modul Python |
| `add_message_files()`, `add_service_files()` | mendaftarkan berkas `.msg` dan `.srv` buatan sendiri |
| `generate_messages()` | membuat kode dari definisi pesan |
| `catkin_package()` | informasi khusus catkin tentang package (wajib) |
| `include_directories()` | lokasi berkas header |
| `add_executable()` | menghasilkan program yang bisa dijalankan (C++) |
| `add_dependencies()` | mengatur target yang harus dibuat lebih dulu |
| `target_link_libraries()` | menautkan pustaka ke program |
| `catkin_install_python()` | memasang skrip Python agar bisa dijalankan dengan `rosrun` |

### package.xml

Manifest package (berkas XML di folder induk package). Isi umum:

| Elemen | Arti |
|---|---|
| `<package>` | elemen induk |
| `<name>` | nama package |
| `<version>` | versi |
| `<description>` | deskripsi |
| `<maintainer>` | kontak pemelihara |
| `<license>` | lisensi |
| `<buildtool_depend>` | alat build yang dipakai (misalnya catkin) |
| `<depend>` | ketergantungan umum (build dan run) |
| `<build_depend>` | dibutuhkan saat membangun |
| `<build_export_depend>` | dibutuhkan paket lain yang memakai package ini saat membangun |
| `<exec_depend>` | dibutuhkan saat dijalankan |

## Urutan latihan

1. **Lihat**: `rostopic list`, `rosnode list`, lalu `rqt_graph`.
2. **Ukur**: `rostopic hz` pada dua topic berbeda dan bandingkan.
3. **Baca**: `rostopic echo -n 1` dan `rosmsg show` pada tipe yang sama; cocokkan bidangnya.
4. **Rekam dan putar**: `rosbag record` 10 detik, hentikan, lalu `rosbag info` dan `rosbag play`.
5. **Buat**: workspace, package, lalu publisher dan subscriber (`contoh-kode-publisher-subscriber.md`).
6. **Debug**: sengaja salah nama topic di subscriber, lalu cari penyebabnya dengan `rostopic list` dan `rostopic info`.

## Kesalahan umum

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| `command not found` untuk perintah `ros...` | lingkungan ROS belum di-source, atau terminal salah | source setup ROS, atau buka terminal yang benar |
| `Unable to communicate with master` | `roscore` belum jalan | jalankan `roscore` di terminal lain |
| `package 'xxx' not found` | workspace belum dibangun atau belum di-source | `catkin_make`, `source devel/setup.bash`, lalu `rospack profile` |
| `Permission denied` saat `rosrun` skrip | skrip belum bisa dieksekusi | `chmod +x` pada skrip |
| subscriber tidak menerima data | nama topic atau tipe pesan tidak sama, publisher belum jalan | `rostopic list` dan `rostopic info /topic` |
