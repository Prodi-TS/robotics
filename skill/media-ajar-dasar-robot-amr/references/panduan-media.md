# Panduan menyusun media ajar

## Isi
- Urutan belajar yang disarankan
- Menulis tujuan pembelajaran
- Panduan per bentuk media
- Menulis perintah untuk pembaca yang belum nyaman dengan terminal
- Kredit wajib
- Setelah media jadi

## Urutan belajar yang disarankan

Kerangka materi dasar ini berurutan dari yang paling nyata ke yang paling abstrak, dan tiap langkah memakai yang sebelumnya. **Urutannya tetap:**

1. **Sensor** (`materi-1-sensor.md`): apa yang dirasakan robot.
2. **Aktuator** (`materi-2-aktuator.md`): bagaimana robot bergerak, dan topic `/cmd_vel`.
3. **Komunikasi ROS** (`materi-3-komunikasi-ros.md`): master, node, publisher, subscriber, topic, service, action, tipe message.
4. **Perintah dan package ROS** (`materi-4-perintah-paket-ros.md`): perintah `ros...`, workspace catkin, package.

Setelah empat bagian itu: navigasi (`navigasi-konsep.md`) dan simulasi (`simulasi-turtlebot3-ros1.md`).

Bila guru hanya mengajar satu bagian, ingatkan prasyaratnya di awal media ("sebelum ini siswa perlu bisa membaca prompt terminal" atau "perlu sudah mengenal topic").

## Menulis tujuan pembelajaran

Tujuan yang baik menyebut sesuatu yang bisa **dilakukan dan dilihat**, bukan sekadar "memahami". Contoh:
- Siswa dapat menyebutkan tiga sensor AMR dan besaran yang diukurnya.
- Siswa dapat menghitung kecepatan roda kiri dan kanan robot diferensial dari v dan ω.
- Siswa dapat menjalankan `rostopic hz /scan` dan menjelaskan artinya.
- Siswa dapat membedakan publisher dan subscriber pada diagram `rqt_graph`.

Sesuaikan kedalaman dengan kelas: untuk kelas pemula cukup konsep dan melihat; untuk kelas lanjut siswa menjalankan perintah, membaca keluaran, dan memperbaiki kesalahan sendiri.

## Panduan per bentuk media

**Slide**
- Satu gagasan per slide; judul berupa kalimat yang menyatakan gagasan ("Topic adalah saluran bernama"), bukan sekadar kata benda.
- Satu diagram sederhana lebih baik daripada satu paragraf. Diagram boleh kotak dan panah.
- Perintah terminal ditampilkan besar di kotak sendiri, satu per slide bila perlu.
- Pertanyaan pemantik sebelum penjelasan, bukan sesudahnya.
- Slide penutup memuat kredit (lihat bagian Kredit wajib).

**Dokumen modul atau LKPD**
- Susun per kegiatan: tujuan, alat dan bahan, peringatan keselamatan, langkah bernomor, "yang seharusnya terlihat", pertanyaan refleksi.
- Setiap langkah praktikum memuat perintah, terminal tempat menjalankannya, dan hasil yang diharapkan.
- Beri tempat jawaban untuk pertanyaan refleksi dan rubrik singkat untuk guru.
- Kredit di sampul atau footer.

**Kuis dan game**
- Pakai salah kaprah di `kesalahan-umum.md` sebagai pengecoh.
- Sertakan penjelasan setelah jawaban.
- Bila berupa halaman web: satu berkas, tanpa tautan ke situs luar, layak dibuka dari HP, tidak menyimpan data pribadi siswa di server. Kredit di footer.
- Variasikan jenis soal: kenali sensor dari ciri, tebak keluaran perintah, hitung kecepatan roda, urutkan langkah.

**Infografis**
- Satu pesan utama (misalnya aliran data dari sensor ke roda). Angka dan nama topic dicek ke referensi karena infografis menyebar dan salah angka sulit ditarik kembali. Kredit di sudut bawah.

**Web belajar**
- Tampilan sederhana dan cepat dibuka di jaringan sekolah yang sering lambat; hindari memuat pustaka atau huruf dari situs luar bila bisa. Kredit di footer.

**Video**
- Kredit di kartu pembuka atau penutup, dan di deskripsi video.

## Menulis perintah untuk pembaca yang belum nyaman dengan terminal

1. **Satu perintah per blok kode**, tidak di tengah kalimat. Blok kode tidak ikut terpotong saat disalin.
2. **Perintah pendek.** Bila terpaksa panjang, pecah menjadi beberapa langkah atau simpan dalam skrip.
3. **Sebut tempatnya**: terminal komputer atau di dalam container. Tunjukkan prompt yang akan terlihat.
4. **Sebut hasil yang diharapkan** setelah tiap perintah penting.
5. **Jelaskan satu istilah baru pada satu waktu.**
6. **Peringatan sebelum perintah berisiko**, bukan sesudahnya. Perintah yang menggerakkan robot nyata, atau yang menghapus sesuatu, selalu diberi peringatan di depannya.
7. **Nama berkas persis** seperti yang diminta; Windows menambah " (1)" pada unduhan ganda.

Contoh satu langkah yang baik:

> **Langkah 3. Masuk ke container.** Di terminal komputer, ketik:
>
> ```
> docker exec -it tb3 bash
> ```
>
> Prompt berubah menjadi `root@...:/#`. Itu tanda Anda sudah di dalam container. Bila tertulis `No such container`, nama salah: jalankan `docker ps -a` dan lihat nama di kolom paling kanan.

## Kredit wajib

Setiap media yang dibuat dengan skill ini (slide, modul, LKPD, kuis, game, infografis, video, web belajar) memuat kredit **persis** seperti ini:

> Dikembangkan oleh SMK Telkom Jakarta · Didukung Program Bantuan PjBL Tahap 2 Kemendikdasmen

Letaknya: sampul, **atau** slide penutup, **atau** footer, sesuai bentuk media (tabel di bawah). Tidak boleh dilewatkan, tidak boleh diubah kata-katanya, dan tidak boleh dipendekkan.

| Bentuk media | Tempat kredit |
|---|---|
| Slide | slide penutup (atau sampul) |
| Dokumen modul / LKPD | sampul, atau footer setiap halaman |
| Kuis / game / web belajar | footer halaman, tampil di layar awal atau akhir |
| Infografis | bagian bawah gambar |
| Video | kartu penutup dan deskripsi |

Periksa dengan skrip sebelum menyerahkan media:

```
python3 scripts/cek_kredit.py berkas-media
```

## Setelah media jadi

- Sebutkan terus terang bagian mana yang dibuat Claude dan perlu diperiksa guru (soal kuis, ringkasan, angka).
- Tawarkan satu langkah berikutnya yang nyata (misalnya soal tambahan atau versi untuk kelas lain), bukan daftar panjang.
- Jangan mengklaim sudah diuji pada robot atau siswa bila belum. Khusus simulasi: langkah di `simulasi-turtlebot3-ros1.md` belum diuji di komputer pengguna, jadi minta pengguna mencobanya sendiri sekali lebih dulu.
