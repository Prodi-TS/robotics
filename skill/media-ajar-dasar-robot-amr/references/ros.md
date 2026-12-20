# ROS: sistem saraf robot

## Isi
- Apa itu ROS (dan apa yang bukan)
- Master, node, topic, message
- Publisher dan subscriber
- Service dan action (ringkas)
- Perintah dasar: rosrun, roslaunch, rostopic, rosnode
- Perintah gerak `/cmd_vel`
- Frame dan TF
- Versi: ROS Melodic di robot kita
- Latihan bertahap

## Apa itu ROS

ROS (Robot Operating System) **bukan sistem operasi** seperti Windows atau Linux. Ia kumpulan program dan aturan yang membuat bagian-bagian robot bisa saling berbicara. Linux tetap yang menjalankan komputernya, ROS berjalan di atas Linux.

**Analogi.** Robot seperti tubuh manusia. Sensor adalah mata dan telinga, motor adalah otot, program pengambil keputusan adalah otak, dan ROS adalah sistem saraf yang membawa pesan di antaranya.

## Master, node, topic, message

| Istilah | Arti | Analogi |
|---|---|---|
| **Node** | satu program kecil dengan satu tugas (membaca lidar, menggerakkan roda, merencanakan jalan) | satu petugas dengan satu pekerjaan |
| **Topic** | saluran bernama tempat pesan lewat, misalnya `/scan` | grup WhatsApp dengan nama tertentu |
| **Message** | isi pesan, selalu punya tipe tetap (daftar jarak, kecepatan, posisi) | satu kiriman di grup |
| **Master** (`roscore`) | yang mempertemukan node supaya saling menemukan | buku telepon |

Master hanya mempertemukan. Setelah node saling kenal, mereka langsung berkirim pesan tanpa lewat master.

## Publisher dan subscriber

- Node yang **mengirim** ke sebuah topic disebut **publisher**.
- Node yang **membaca** dari sebuah topic disebut **subscriber**.
- Satu topic boleh punya banyak publisher dan banyak subscriber. Pengirim tidak tahu siapa yang membaca, dan pembaca tidak perlu tahu siapa pengirimnya. Itu yang membuat bagian robot mudah diganti.

Contoh di robot kita: node lidar mempublikasikan `/scan`. Node pembuat peta, node lokalisasi, dan node penghindar halangan semuanya berlangganan `/scan` pada saat yang sama.

## Service dan action (ringkas)

- **Service**: tanya-jawab sekali jalan ("tolong lakukan X sekarang, lalu beri tahu hasilnya"). Contoh: meminta AMCL menyebar ulang partikelnya (`/global_localization`).
- **Action**: tugas yang lama dan bisa dipantau. Mengirim tujuan ke `move_base` adalah action: ada tujuan, ada status berjalan, ada hasil akhir (status tujuan terbaca di `/move_base/status`).

Untuk pemula cukup topic dulu. Service dan action disebut ketika siswa bertanya bagaimana robot "diminta berjalan ke titik".

## Perintah dasar

Semua dijalankan **di dalam container** robot (lihat `docker.md`).

| Perintah | Fungsi |
|---|---|
| `rostopic list` | daftar semua topic yang ada |
| `rostopic echo -n 1 /nama` | tampilkan satu pesan dari topic |
| `rostopic hz /nama` | seberapa sering pesan datang (Ctrl+C berhenti) |
| `rostopic info /nama` | siapa publisher dan subscriber-nya, apa tipenya |
| `rosnode list` | daftar node yang sedang hidup |
| `rosmsg show tipe` | isi sebuah tipe pesan |
| `rosrun paket program` | menjalankan **satu** node |
| `roslaunch paket berkas.launch` | menjalankan **banyak** node sekaligus sesuai berkas launch |

**rosrun vs roslaunch.** `rosrun` seperti menyalakan satu lampu. `roslaunch` seperti menekan saklar utama yang menyalakan semua lampu ruangan sesuai daftar di berkas launch. Robot yang lengkap butuh puluhan node, jadi hampir selalu dijalankan dengan `roslaunch`. Di robot kita, tombol atau skrip Bringup di dashboard menjalankan `roslaunch` untuk siswa.

Jangan mematikan `roscore` atau Bringup saat robot sedang dipakai, karena semua node ikut kehilangan master.

## Perintah gerak `/cmd_vel`

Semua gerakan robot, baik dari teleop, tombol panel, maupun navigasi otomatis, akhirnya berupa pesan di `/cmd_vel` bertipe `Twist`:

- `linear.x`: maju (+) atau mundur (-)
- `linear.y`: geser ke kiri (+) atau ke kanan (-), khusus roda mecanum
- `angular.z`: putar ke kiri (+) atau ke kanan (-)

Cara aman mengamatinya di kelas: nyalakan teleop di panel, lalu di terminal jalankan `rostopic echo /cmd_vel` dan lihat angkanya berubah saat tombol ditekan. Hindari meminta siswa mengirim perintah gerak lewat `rostopic pub` tanpa pengawasan, karena robot akan terus bergerak sampai dihentikan.

## Frame dan TF

Setiap bagian robot punya **frame**, yaitu sistem koordinatnya sendiri (titik nol dan arah sumbu). **TF** adalah layanan yang tahu hubungan antar frame, misalnya "lidar ada 10 cm di depan pusat robot".

Frame yang penting dan sering ditanyakan:

| Frame | Arti |
|---|---|
| `map` | peta, titik nol tetap; ke sini posisi "benar" dinyatakan |
| `odom` | titik nol di tempat robot menyala; halus tetapi menyimpang |
| `base_footprint` (atau `base_link`) | badan robot |
| `laser` | lidar |

Nama frame dapat sedikit berbeda antar robot. Di panel robot kita, posisi robot ditampilkan di frame `map`.

Analogi: `map` seperti denah gedung yang tidak pernah berubah, `odom` seperti "aku mengira sudah berjalan 5 langkah dari pintu masuk", dan lokalisasi adalah mencocokkan tebakan itu dengan denah.

## Versi: ROS Melodic di robot kita

- Robot memakai **ROS Melodic**, yang berjalan dengan **Python 2.7**. Program robot kita (termasuk dashboard) ditulis agar jalan di Python 2.7.
- Melodic sudah melewati masa dukungan resmi (berakhir Mei 2023), tetapi masih dipakai karena perangkat lunak robot dari pabrikan bergantung padanya.
- **ROS 2** adalah generasi berikutnya. Perbedaan yang gampang dijelaskan: ROS 2 tidak memakai master, dan perintahnya `ros2 topic list` (bukan `rostopic list`). Jangan mencampur perintah ROS 1 dan ROS 2 di satu materi tanpa memberi label.

## Latihan bertahap

1. **Lihat**: jalankan `rostopic list`, minta siswa menemukan topic yang mereka kenal (`/scan`, `/odom`, `/cmd_vel`).
2. **Ukur**: jalankan `rostopic hz /scan` dan catat angkanya. Bandingkan dengan `/odom`. Mengapa berbeda?
3. **Baca**: `rostopic echo -n 1 /odom`, lalu cari angka posisi x dan y.
4. **Hubungkan**: nyalakan teleop, gerakkan robot, amati `/cmd_vel` dan `/odom` berubah bersama-sama.
5. **Jelaskan**: siswa menggambar siapa publisher dan subscriber untuk `/scan`.
