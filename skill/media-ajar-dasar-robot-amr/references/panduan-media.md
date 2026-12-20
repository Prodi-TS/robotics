# Panduan menyusun media ajar

## Isi
- Urutan belajar yang disarankan
- Menulis tujuan pembelajaran
- Panduan per bentuk media
- Menulis perintah untuk guru dan siswa yang belum nyaman dengan terminal
- Konvensi proyek Media Ajar Robot AMR SMK Telkom Jakarta
- Setelah media jadi

## Urutan belajar yang disarankan

Urutan ini berjalan dari yang paling nyata menuju yang paling abstrak, sehingga tiap langkah memakai yang sebelumnya.

1. **Gambaran besar** (`alur-sistem.md`): apa saja bagian robot dan bagaimana tersambung.
2. **Linux dan terminal** (`linux-raspberry-pi.md`): membaca prompt, perintah dasar.
3. **Jaringan dan akses jarak jauh** (`jaringan-nomachine.md`): IP, port, panel web, NoMachine.
4. **Docker** (`docker.md`): host vs container, masuk dan keluar.
5. **ROS** (`ros.md`): node, topic, rosrun, roslaunch.
6. **Sensor** (`sensor.md`): apa yang dirasakan robot dan topic-nya.
7. **Navigasi** (`navigasi.md`): peta, lokalisasi, perencanaan jalan.

Urutan boleh diubah bila guru hanya mengajar satu bab. Bila begitu, ingatkan prasyaratnya di awal media ("sebelum ini siswa perlu bisa membaca prompt terminal").

## Menulis tujuan pembelajaran

Tujuan yang baik menyebut sesuatu yang bisa **dilakukan dan dilihat**, bukan sekadar "memahami". Contoh:

- Siswa dapat membedakan terminal host dan container dari prompt-nya.
- Siswa dapat menjalankan `rostopic hz /scan` dan menyebutkan artinya.
- Siswa dapat menjelaskan mengapa sebaran AMCL kecil belum menjamin posisi benar.
- Siswa dapat menemukan alamat IP robot dan membuka panel dari browser.

Sesuaikan kedalaman dengan kelas. Untuk kelas X cukup konsep dan melihat; untuk kelas XI atau XII boleh meminta siswa menjalankan perintah, membaca keluaran, dan memperbaiki kesalahan sendiri.

## Panduan per bentuk media

**Slide**
- Satu gagasan per slide, judul berupa kalimat yang menyatakan gagasan itu ("Topic adalah saluran bernama"), bukan sekadar kata benda.
- Satu diagram sederhana lebih baik daripada satu paragraf. Diagram boleh dibuat dari kotak dan panah.
- Perintah terminal ditampilkan besar di kotak sendiri, satu per slide bila perlu.
- Taruh pertanyaan pemantik sebelum penjelasan, bukan sesudahnya.

**Dokumen modul atau LKPD**
- Susun per kegiatan: tujuan, alat dan bahan, peringatan keselamatan, langkah bernomor, "yang seharusnya terlihat", pertanyaan refleksi.
- Setiap langkah praktikum memuat perintah, terminal tempat menjalankannya, dan hasil yang diharapkan. Siswa yang tidak mendapat hasil itu harus tahu ke bagian mana mencari bantuan (`kesalahan-umum.md`).
- Beri tempat jawaban (tabel atau kotak kosong) untuk pertanyaan refleksi, dan rubrik singkat untuk guru.

**Kuis dan game**
- Gunakan salah kaprah di `kesalahan-umum.md` sebagai pengecoh.
- Sertakan penjelasan setelah jawaban. Siswa belajar dari penjelasan.
- Bila dibuat sebagai halaman web sendiri: satu berkas, tanpa tautan ke situs luar, layak dibuka dari HP, dan tidak menyimpan data pribadi siswa di server.
- Variasikan jenis soal: kenali sensor dari ciri, tebak keluaran perintah, pilih terminal yang tepat, urutkan langkah.

**Infografis**
- Satu pesan utama (misalnya aliran data dari sensor ke roda).
- Angka dan nama topic dicek ke referensi. Infografis menyebar, dan salah angka sulit ditarik kembali.

**Web belajar**
- Tampilan sederhana dan cepat dibuka di jaringan sekolah yang sering lambat.
- Hindari memuat pustaka atau huruf dari situs luar bila bisa; jaringan sekolah kadang memblokirnya.
- Sediakan unduhan untuk guru lain bila diinginkan, dengan petunjuk pemakaian singkat.

## Menulis perintah untuk pembaca yang belum nyaman dengan terminal

Pengalaman di kelas menunjukkan hal-hal ini sering menjadi penghalang. Perlakukan sebagai aturan penulisan:

1. **Satu perintah per blok kode**, tidak di tengah kalimat. Blok kode tidak ikut terpotong saat disalin.
2. **Perintah pendek.** Bila terpaksa panjang, pecah jadi beberapa langkah dengan nama berkas yang tidak panjang.
3. **Sebut tempatnya**: "di terminal robot (host)" atau "di dalam container". Tunjukkan prompt yang akan terlihat, misalnya `pi@raspberrypi` atau `root@raspberrypi`.
4. **Sebut hasil yang diharapkan** setelah tiap perintah penting, supaya siswa tahu berhasil atau tidak.
5. **Jelaskan satu istilah baru pada satu waktu.** Jangan menumpuk dua konsep baru dalam satu langkah.
6. **Peringatan sebelum perintah berisiko**, bukan sesudahnya.
7. **Nama berkas persis** seperti yang diminta. Ingatkan bahwa Windows menambah " (1)" pada unduhan ganda.

Contoh format satu langkah yang baik:

> **Langkah 3. Masuk ke container.** Di terminal robot (prompt `pi@raspberrypi`), ketik:
>
> ```
> docker exec -it rosmaster_x3plus_pi5 bash
> ```
>
> Prompt akan berubah menjadi `root@raspberrypi:/#`. Itu tanda Anda sudah di dalam container. Bila tertulis `Error: No such container`, nama container salah: jalankan `docker ps` dan lihat nama di kolom paling kanan.

## Konvensi proyek Media Ajar Robot AMR SMK Telkom Jakarta

Bagian ini berlaku **bila guru bagian dari proyek itu**. Bila guru dari sekolah lain atau tidak jelas, tanyakan satu kali apakah konvensi ini dipakai; bila guru punya gaya sendiri, ikuti gaya guru.

- **Struktur:** proyek memiliki lima bab: Embedded System dan ROS; Navigasi Otonom dan Pemetaan Lingkungan; Computer Vision; Arm Robot dan Object Handling; Integrasi dan Optimasi Sistem Robot. Materi skill ini terutama untuk bab pertama dan kedua.
- **Maskot:** Kura-Bot, robot kura-kura orisinal buatan proyek. Jangan memakai karakter atau gambar bermerk dari luar.
- **Gaya tampilan:** putih dengan biru listrik (`#2563eb`) sebagai warna utama, sedikit aksen cyan, kesan teknologi tetapi tidak norak. Huruf judul Space Grotesk, isi Plus Jakarta Sans, label JetBrains Mono. Bila medianya berbentuk slide atau dokumen, ikuti warna dan kesan yang sama.
- **Kredit** (ditampilkan di media atau halaman yang dibagikan):
  *"Dikembangkan oleh SMK Telkom Jakarta · Didukung Program Bantuan PjBL Tahap 2 Kemendikdasmen"*. Bila ada keraguan tentang nama resmi lembaga pendukung, tanyakan guru atau lihat surat penetapan bantuan.
- **Berdiri sendiri:** media tidak boleh bergantung pada tautan ke kuis atau video milik pihak lain. Buat versi sendiri.
- **Boleh diunduh sekolah lain:** media web sebaiknya bisa diunduh dan dipakai ulang, dengan petunjuk pemakaian.
- **Data siswa** tidak dikirim ke server. Bila perlu menyimpan kemajuan, simpan di peramban perangkat itu sendiri dan ingatkan siswa memakai satu perangkat sampai selesai.

## Setelah media jadi

- Sebutkan terus terang bagian mana yang dibuat Claude dan perlu diperiksa guru (soal kuis, ringkasan, angka).
- Tawarkan satu langkah berikutnya yang nyata (misalnya membuat soal tambahan atau versi untuk kelas lain), jangan daftar panjang.
- Jangan mengklaim sudah diuji pada robot atau siswa bila belum.
