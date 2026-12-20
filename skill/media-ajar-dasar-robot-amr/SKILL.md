---
name: media-ajar-dasar-robot-amr
description: Pengetahuan dasar cara kerja robot AMR (ROSMASTER X3 Plus, Raspberry Pi 5, ROS Melodic, Docker) dan panduan menyusun media ajarnya untuk siswa SMK, ditulis untuk guru yang tidak nyaman dengan terminal. Mencakup sensor (lidar, IMU, odometri, kamera), ROS (node, topic, rosrun, roslaunch, cmd_vel), navigasi (peta, AMCL, move_base), Linux/Raspberry Pi OS, jaringan dan IP address, NoMachine, Docker (docker exec, docker cp). Pakai skill ini setiap kali guru atau siswa meminta slide, modul, LKPD, panduan praktikum, kuis, infografis, game, web belajar, atau sekadar penjelasan tentang salah satu topik itu, walau tidak menyebut kata "skill" atau "ROS".
---

# Dasar Robot AMR untuk Media Ajar

Skill ini membantu guru SMK membuat media ajar yang **benar secara teknis** dan **enak dipahami siswa**, tentang robot AMR (Autonomous Mobile Robot) yang dipakai di SMK Telkom Jakarta: ROSMASTER X3 Plus.

Pembaca utamanya guru yang mahir mengajar tetapi belum tentu nyaman dengan terminal. Karena itu isi media harus bisa dipakai tanpa guru harus memahami semuanya lebih dulu, dan setiap perintah harus bisa disalin tanpa salah.

## Cara memakai skill ini

1. **Tentukan dulu tiga hal**: topiknya apa, siapa pembacanya (kelas berapa, sudah pernah pakai Linux atau belum), dan bentuk medianya (slide, dokumen, kuis, game, web, infografis). Kalau guru tidak menyebut bentuknya, pilih yang paling cocok dengan tujuan (kuis dan latihan → game atau kuis interaktif, langkah praktikum → dokumen, pengenalan konsep → slide) dan sebutkan pilihan itu dalam satu kalimat. Jangan membuat guru menjawab banyak pertanyaan.
2. **Baca referensi yang relevan saja**, jangan semuanya:

| Topik yang diminta | Baca |
|---|---|
| Lidar, IMU, odometri, kamera, baterai | `references/sensor.md` |
| ROS, node, topic, rosrun, roslaunch, cmd_vel, TF | `references/ros.md` |
| Peta, lokalisasi (AMCL), move_base, "robot bingung posisinya" | `references/navigasi.md` |
| Linux, Raspberry Pi OS, terminal, service | `references/linux-raspberry-pi.md` |
| IP address, WiFi, port, NoMachine, panel web | `references/jaringan-nomachine.md` |
| Docker, container, `docker exec`, `docker cp` | `references/docker.md` |
| Gambaran besar: bagaimana semuanya tersambung | `references/alur-sistem.md` |
| Kesalahan yang sering terjadi di praktikum | `references/kesalahan-umum.md` |
| Cara menyusun media, gaya bahasa, konvensi proyek | `references/panduan-media.md` |
| Arti istilah | `references/glosarium.md` |

3. **Susun medianya** dengan pola di bawah, lalu periksa dengan daftar cek di akhir.

## Pola penjelasan yang dipakai di semua media

Siswa SMK belajar paling baik bila konsep abstrak dihubungkan ke sesuatu yang bisa mereka lihat atau lakukan. Karena itu setiap konsep dijelaskan dengan urutan:

1. **Analogi sehari-hari** (satu saja, yang tepat). Contoh: topic ROS seperti grup WhatsApp yang bisa diikuti banyak orang; IP address seperti alamat rumah.
2. **Gambar atau diagram** yang menunjukkan siapa berbicara ke siapa.
3. **Contoh nyata di robot kita**: nama topic, nama container, perintah, atau angka yang memang terbaca di robot.
4. **Coba sendiri**: satu langkah kecil yang bisa dikerjakan siswa dan hasilnya jelas.
5. **Cek pemahaman**: satu atau dua pertanyaan, termasuk satu yang menjebak (salah kaprah umum, lihat `kesalahan-umum.md`).

## Aturan yang menjaga isi tetap benar

- **Bedakan prinsip umum dari fakta robot kita.** Prinsip (misalnya cara lidar mengukur jarak) berlaku untuk robot mana pun. Fakta robot kita (nama topic, nama container, alamat IP, frekuensi sensor) hanya berlaku untuk unit ini dan bisa berbeda di unit lain. Tandai keduanya dengan jelas, misalnya "Di robot kita: …".
- **Jangan mengarang spesifikasi.** Bila angka seperti jangkauan lidar, resolusi kamera, atau kapasitas baterai tidak ada di referensi, tulis "lihat datasheet" atau minta guru memeriksa. Angka yang salah di materi akan diulang oleh puluhan siswa.
- **Alamat IP di referensi hanya contoh.** Alamat itu bisa berubah (diberikan otomatis oleh router). Jangan menuliskannya seolah-olah tetap.
- **Perintah harus pendek, satu per blok kode, dan menyebut di terminal mana ia dijalankan** (robot langsung atau di dalam container). Perintah panjang yang terpotong saat disalin adalah sumber masalah praktikum nomor satu. Lihat `references/kesalahan-umum.md`.
- **Beri peringatan keselamatan di tempat yang tepat**: sebelum perintah yang menggerakkan robot (area kosong, tangan jauh dari roda, tombol berhenti terjangkau) dan sebelum perintah yang menghapus atau mematikan sesuatu.
- **Bahasa Indonesia yang sederhana.** Istilah Inggris tetap dipakai bila memang istilah teknisnya (topic, node, container), tetapi dijelaskan saat pertama muncul.
- **Jangan menautkan ke materi pihak lain sebagai bagian inti** (video, kuis daring milik orang lain). Buat versi sendiri yang berdiri sendiri, supaya media tetap berfungsi dan tidak bergantung pada akun atau situs orang lain.

## Daftar cek sebelum menyerahkan media

- Setiap istilah teknis dijelaskan saat pertama muncul, atau ada di glosarium.
- Setiap perintah menyebut terminal tempat ia dijalankan dan hasil yang diharapkan.
- Tidak ada angka spesifikasi yang tidak bersumber dari referensi atau datasheet.
- Fakta khusus robot kita ditandai, dan alamat IP diberi catatan "contoh".
- Ada minimal satu latihan yang bisa dikerjakan dan satu pertanyaan pemahaman.
- Peringatan keselamatan ada di tempat perintah yang berisiko.
- Bila guru bagian dari proyek Media Ajar Robot AMR SMK Telkom Jakarta, konvensi tampilan dan kredit di `panduan-media.md` diikuti; bila bukan, tanyakan dulu.
- Di akhir jawaban, sebutkan dengan jujur bagian mana yang perlu diperiksa guru (misalnya soal kuis yang dibuat otomatis).
