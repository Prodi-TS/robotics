# Contoh kode: publisher dan subscriber ROS 1

Contoh ini mengikuti tutorial standar ROS dan cocok untuk latihan pertama: satu node mengirim teks ke topic `/amr_status`, satu node membacanya.

## Isi
- Pilih baris pertama sesuai versi ROS
- Menyiapkan package
- Kode publisher
- Kode subscriber
- Menjalankan
- Memeriksa dengan perintah ROS
- Kalau gagal

## Pilih baris pertama (shebang) sesuai versi ROS

Baris pertama file menentukan program Python mana yang menjalankan skrip. Ini sumber kesalahan paling sering saat memakai tutorial dari versi ROS lain.

| Versi ROS | Python | Baris pertama |
|---|---|---|
| ROS Melodic (Ubuntu 18.04) | Python 2.7 | `#!/usr/bin/env python` |
| ROS Noetic (Ubuntu 20.04) | Python 3 | `#!/usr/bin/env python3` |

Kode di bawah ditulis dengan sintaks yang jalan di keduanya. Di bawah ditulis versi Noetic (`python3`). **Untuk Melodic, ganti baris pertama menjadi `#!/usr/bin/env python`.**

**Penting: indentasi.** Python membedakan blok kode dari jumlah spasi di depan baris. Bila kode disalin dari dokumen Word atau slide, spasi itu sering hilang dan muncul `IndentationError`. Salin dari blok kode di bawah, dan pakai 4 spasi per tingkat.

## Menyiapkan package

Terminal pertama (workspace sudah dibuat, lihat Materi 4):

```
cd ~/catkin_ws/src
```

```
catkin_create_pkg amr_topic_example rospy std_msgs
```

```
mkdir -p amr_topic_example/scripts
```

## Kode publisher

Simpan sebagai `~/catkin_ws/src/amr_topic_example/scripts/status_publisher.py` (misalnya dengan editor `nano`; simpan dengan Ctrl+O lalu Enter, keluar dengan Ctrl+X).

```python
#!/usr/bin/env python3
import rospy
from std_msgs.msg import String


def main():
    # Nama node: status_publisher
    rospy.init_node('status_publisher', anonymous=False)

    # Publisher mengirim std_msgs/String ke topic /amr_status
    publisher = rospy.Publisher('/amr_status', String, queue_size=10)

    # 1 Hz = satu data per detik
    rate = rospy.Rate(1)
    counter = 0
    rospy.loginfo('Publisher aktif. Mengirim data ke topic /amr_status')

    # Berjalan selama ROS masih aktif
    while not rospy.is_shutdown():
        message = String()
        message.data = 'AMR aktif | Nomor data: {}'.format(counter)
        publisher.publish(message)
        rospy.loginfo('Data dipublish: %s', message.data)
        counter += 1
        rate.sleep()


if __name__ == '__main__':
    try:
        main()
    except rospy.ROSInterruptException:
        pass
```

## Kode subscriber

Simpan sebagai `~/catkin_ws/src/amr_topic_example/scripts/status_subscriber.py`.

```python
#!/usr/bin/env python3
import rospy
from std_msgs.msg import String


def status_callback(message):
    # Dipanggil setiap ada pesan baru dari /amr_status
    rospy.loginfo('Data diterima: %s', message.data)


def main():
    rospy.init_node('status_subscriber', anonymous=False)
    rospy.Subscriber('/amr_status', String, status_callback, queue_size=10)
    rospy.loginfo('Subscriber aktif. Membaca topic /amr_status')

    # Menjaga node tetap hidup sambil menunggu pesan
    rospy.spin()


if __name__ == '__main__':
    try:
        main()
    except rospy.ROSInterruptException:
        pass
```

Bagian yang perlu diterangkan ke siswa:
- `init_node`: memberi nama node ke Master.
- `Publisher(topic, tipe, queue_size)`: mendaftarkan diri sebagai pengirim.
- `Rate(1)` dan `rate.sleep()`: menjaga ritme 1 kali per detik.
- `Subscriber(topic, tipe, fungsi)`: setiap pesan baru memanggil fungsi (callback).
- `rospy.spin()`: tidak keluar, terus menunggu pesan.

## Menjalankan

1. Beri izin eksekusi:

```
chmod +x ~/catkin_ws/src/amr_topic_example/scripts/status_publisher.py
```

```
chmod +x ~/catkin_ws/src/amr_topic_example/scripts/status_subscriber.py
```

2. Bangun dan source:

```
cd ~/catkin_ws
```

```
catkin_make
```

```
source devel/setup.bash
```

3. Terminal 1: jalankan master.

```
roscore
```

4. Terminal 2 (di-source dulu): jalankan publisher.

```
rosrun amr_topic_example status_publisher.py
```

Keluaran yang diharapkan:

```
[INFO] Publisher aktif. Mengirim data ke topic /amr_status
[INFO] Data dipublish: AMR aktif | Nomor data: 0
[INFO] Data dipublish: AMR aktif | Nomor data: 1
```

5. Terminal 3 (di-source dulu): jalankan subscriber.

```
rosrun amr_topic_example status_subscriber.py
```

Keluaran yang diharapkan:

```
[INFO] Subscriber aktif. Membaca topic /amr_status
[INFO] Data diterima: AMR aktif | Nomor data: 3
```

Hentikan tiap program dengan Ctrl+C.

## Memeriksa dengan perintah ROS

```
rostopic list
```

```
rostopic echo /amr_status
```

```
rostopic type /amr_status
```

Hasil `type`: `std_msgs/String`.

```
rostopic hz /amr_status
```

Hasilnya sekitar 1 Hz karena `Rate(1)`.

Mengirim data manual (satu kali):

```
rostopic pub -1 /amr_status std_msgs/String "data: 'AMR berjalan secara manual'"
```

Alur komunikasinya (bagus untuk digambar siswa):

```
status_publisher.py  --(std_msgs/String)-->  /amr_status  --(std_msgs/String)-->  status_subscriber.py
```

## Kalau gagal

| Pesan atau gejala | Perbaikan |
|---|---|
| `[rospack] Error: package 'amr_topic_example' not found` | `cd ~/catkin_ws`, `catkin_make`, `source devel/setup.bash`, lalu `rospack profile` |
| `Permission denied` | `chmod +x` pada kedua skrip |
| `IndentationError` | indentasi hilang saat disalin; salin ulang dari blok kode |
| `env: 'python3': No such file or directory` atau `python: not found` | baris pertama tidak sesuai versi (lihat tabel shebang) |
| subscriber tidak menerima data | periksa urutan: `roscore` jalan, publisher jalan, nama topic sama (`/amr_status`), tipe pesan sama (`std_msgs/String`), `rostopic info /amr_status` menunjukkan keduanya, dan workspace sudah di-`source` di terminal itu |
| `Unable to communicate with master` | `roscore` belum jalan |
