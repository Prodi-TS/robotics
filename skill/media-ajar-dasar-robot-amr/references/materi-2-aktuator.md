# Materi 2. Aktuator robot AMR

Aktuator adalah "otot" robot: bagian yang mengubah perintah (sinyal listrik) menjadi gerak. Bagian ini di materi sumber (PT) hanya berupa daftar singkat, jadi penjelasannya di sini ditulis lebih lengkap.

## Isi
- Rantai dari perintah sampai roda berputar
- Motor DC
- Motor BLDC
- Servo
- Driver motor
- Encoder sebagai umpan balik
- Jenis roda dan kinematikanya
- Hubungan dengan topic /cmd_vel
- Keselamatan
- Latihan dan kesalahan umum

## Rantai dari perintah sampai roda berputar

```
keputusan (program)  ->  perintah kecepatan  ->  pengendali motor (mikrokontroler)
   ->  driver motor  ->  motor  ->  roda  ->  robot bergerak
                              ^                    |
                              +---- encoder <------+   (umpan balik)
```

Dua gagasan kunci:
- Komputer utama jarang memutar motor langsung. Ia mengirim **perintah tingkat tinggi** ("maju 0,2 meter per detik"), lalu **pengendali motor** dan **driver** yang mengatur arus ke motor.
- **Umpan balik**: encoder melaporkan kecepatan yang sebenarnya, sehingga pengendali bisa mengoreksi bila motor terlalu lambat atau terlalu cepat.

## Motor DC

- Motor dengan sikat (brushed). Putarannya mengikuti tegangan: makin besar tegangan, makin cepat. Membalik polaritas membalik arah.
- Sederhana dan murah. Sikatnya aus seiring waktu.
- Kecepatan diatur dengan **PWM** (Pulse Width Modulation): tegangan dinyalakan-dimatikan sangat cepat, dan lebar bagian "nyala" menentukan kecepatan rata-rata. Analogi: menekan-lepas pedal gas dengan sangat cepat.
- Biasanya dipasangi **gearbox** (roda gigi): mengorbankan kecepatan untuk mendapat **torsi** (tenaga putar) lebih besar. Robot yang berat butuh gearbox yang cocok.

## Motor BLDC

- BLDC (brushless DC) tidak memakai sikat. Pergantian arus di kumparan dilakukan secara elektronik, biasanya dengan bantuan sensor posisi rotor (sensor Hall).
- Lebih awet, lebih efisien, lebih senyap, dan tenaganya besar. Dipakai pada AMR industri dan motor roda (hub motor).
- Butuh **driver khusus BLDC** (sering disebut ESC atau BLDC driver), tidak bisa disambung langsung ke baterai seperti motor DC biasa.

## Servo

- **Servo hobi**: motor kecil + sensor posisi + rangkaian kontrol dalam satu kotak. Diberi sinyal PWM yang menyatakan **sudut tujuan**, lalu servo berputar sampai sudut itu tercapai dan menahannya.
- **Servo industri / smart servo**: motor + encoder + driver dengan kontrol lingkar tertutup (closed loop) yang ketat.
- Di robot AMR, servo sering dipakai pada **lengan robot (arm)**, penjepit, atau pemutar kamera, bukan pada roda penggerak utama.
- Perbedaan yang gampang diingat: motor biasa diatur **kecepatannya**, servo diatur **posisinya (sudutnya)**.

## Driver motor

- Motor tidak bisa disambung ke pin mikrokontroler, karena pin hanya kuat mengalirkan arus kecil. **Driver motor** adalah penguat daya yang menerima sinyal kecil dan mengalirkan arus besar ke motor.
- Rangkaian umum untuk motor DC: **H-bridge**, yang bisa membalik arah putaran dan, bersama PWM, mengatur kecepatan.
- Driver yang baik punya **pembatas arus** dan perlindungan panas. Sumber daya motor dan sumber daya logika biasanya dipisah atau diberi penyaring, supaya lonjakan arus motor tidak mereset komputer.

## Encoder sebagai umpan balik

- Encoder menghasilkan pulsa saat poros berputar. Encoder **kuadratur** punya dua kanal (A dan B) sehingga bisa mengetahui **arah** putaran, bukan hanya jumlahnya.
- Spesifikasi yang sering disebut: **CPR/PPR** (pulsa per putaran). Makin besar, makin halus pengukurannya.
- **Kontrol lingkar tertutup**: pengendali membandingkan kecepatan yang diminta dengan kecepatan terukur dari encoder, lalu menyesuaikan PWM. Metode yang paling umum disebut **PID**. Cukup diperkenalkan namanya dan idenya: "makin jauh dari target, makin kuat koreksinya".
- Tanpa umpan balik (lingkar terbuka), robot di lantai miring atau beban berat akan berjalan lebih lambat dari yang diminta.
- Encoder yang sama juga dipakai untuk odometri (lihat Materi 1).

## Jenis roda dan kinematikanya

Kinematika mempelajari gerak (arah, kecepatan, posisi) **tanpa** menghitung gaya dan massa. Pemula cukup kinematika. Inilah yang menjawab: "kalau robot harus maju 0,2 m/s sambil berbelok, tiap roda harus berputar seberapa cepat?"

| Penggerak | Susunan | Gerakan | Kelebihan | Kekurangan |
|---|---|---|---|---|
| **Diferensial** | dua roda penggerak kiri dan kanan, ditambah roda bebas (caster) | maju, mundur, belok, **putar di tempat** | sederhana, murah | tidak bisa bergeser menyamping |
| **Ackermann** | seperti mobil: roda depan dibelokkan | maju, mundur, belok dengan radius | stabil, cocok kecepatan tinggi dan di luar ruangan | tidak bisa putar di tempat, butuh ruang belok |
| **Omni / mecanum** | tiga atau empat roda khusus dengan rol miring | maju, **menyamping**, serong, putar | sangat lincah di ruang sempit | kontrol lebih rumit, rol mudah selip |

**Diferensial** (v = kecepatan maju robot, ω = kecepatan putar, L = jarak antar roda):

- roda kanan: v + ω·L/2
- roda kiri: v − ω·L/2

Kecepatan sama berarti lurus; berbeda berarti belok; berlawanan arah berarti putar di tempat.

**Mecanum** (vx maju, vy menyamping, ω putar; r jari-jari roda; lx dan ly setengah panjang dan setengah lebar jarak roda). Rumus umum untuk susunan roda yang lazim:

- depan-kiri: (vx − vy − (lx+ly)·ω) / r
- depan-kanan: (vx + vy + (lx+ly)·ω) / r
- belakang-kiri: (vx + vy − (lx+ly)·ω) / r
- belakang-kanan: (vx − vy + (lx+ly)·ω) / r

Tanda plus-minus bisa terbalik bila arah rol atau penomoran roda berbeda. Untuk siswa SMK, cukup rumus diferensial dan **cerita** mecanum: "kalau semua roda maju, robot maju; kalau roda depan-kiri dan belakang-kanan berputar berlawanan dengan dua lainnya, robot bergeser ke samping".

Memilih penggerak: ruang sempit dan banyak manuver, pilih mecanum atau diferensial; lintasan panjang berkecepatan tinggi, pilih Ackermann; paling sederhana dan murah, pilih diferensial.

## Hubungan dengan topic /cmd_vel

Di ROS 1, hampir semua robot beroda menerima perintah gerak lewat topic **`/cmd_vel`** bertipe `geometry_msgs/Twist`:

| Bidang | Arti | Satuan |
|---|---|---|
| `linear.x` | maju (+) / mundur (−) | meter per detik |
| `linear.y` | geser kiri (+) / kanan (−), hanya robot omni/mecanum | meter per detik |
| `angular.z` | putar kiri (+) / kanan (−) | radian per detik |

(`linear.z`, `angular.x`, `angular.y` ada di pesan tetapi tidak dipakai robot beroda di darat.)

Poin yang bagus untuk diajarkan:
- Pengirim `/cmd_vel` (teleop keyboard, program navigasi, program buatan siswa) **tidak perlu tahu** jenis roda. Yang mengubahnya menjadi putaran tiap roda adalah **driver robot** (node yang menjalankan kinematika di atas). Itu alasan program navigasi yang sama bisa dipakai di robot diferensial dan mecanum.
- Robot diferensial mengabaikan `linear.y`; robot Ackermann mengubah `angular.z` menjadi sudut kemudi.
- Hasilnya kembali lewat sensor: encoder terbit sebagai `/odom`. Jadi ada lingkaran: `/cmd_vel` memerintah, `/odom` melaporkan.
- Banyak driver robot **berhenti sendiri** bila beberapa saat tidak ada pesan `/cmd_vel` baru (pengaman waktu). Jangan menganggap itu rusak.

## Keselamatan

- Sebelum membuat robot (nyata) bergerak: area kosong, roda diangkat bila hanya menguji, tombol berhenti terjangkau.
- Pesan `/cmd_vel` yang dikirim terus-menerus lewat terminal membuat robot terus bergerak sampai dihentikan (Ctrl+C). Untuk pemula, gunakan teleop yang berhenti saat tombol dilepas.
- Motor yang tertahan (macet) menarik arus besar dan bisa memanaskan driver atau baterai.

## Latihan dan kesalahan umum

Latihan:
- Hitung kecepatan roda kiri dan kanan robot diferensial (L = 0,3 m) untuk v = 0,2 m/s dan ω = 0,5 rad/s.
- Ambil tiga skenario (gudang sempit, jalan luar ruangan, lantai licin) lalu pilih penggerak yang cocok dan jelaskan alasannya.
- Di simulasi: kirim `/cmd_vel` kecil lewat `rostopic pub -r 10` lalu amati `/odom` berubah.

Salah kaprah:
- "Servo sama dengan motor DC." (Servo punya sensor posisi dan kontrol bawaan, diatur sudutnya.)
- "Driver motor tidak perlu, sambung saja motor ke pin." (Pin tidak kuat mengalirkan arus motor.)
- "Roda mecanum membuat robot tidak pernah selip." (Rol miring justru membuatnya lebih mudah selip.)
- "Robot Ackermann bisa berputar di tempat." (Tidak bisa, butuh radius belok.)
