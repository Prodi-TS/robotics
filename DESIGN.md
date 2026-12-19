# DESIGN.md — Media Ajar Robot AMR (SMK Telkom Jakarta)

Spesifikasi tampilan web utama. Semua halaman di repo ini mengikuti file ini.

## 1. Visual Theme & Atmosphere

- **Kesan:** lab robotika yang bersih dan terang. Teknologi terasa dari detail kecil, bukan dari neon.
- **Kata kunci:** terang, rapi, presisi, ramah siswa.
- **Satu kalimat:** "Kertas milimeter putih, garis biru listrik, dan Kura-Bot sebagai satu-satunya bagian yang berwarna penuh."
- Kesan teknologi dibangun dari tiga hal: grid tipis di latar, label huruf mono (`BAB 01`, `ZIP`), dan ikon bergaris tipis.

## 2. Color Palette & Roles

```css
:root {
  --bg: #f6f8fb;            --bg-rgb: 246, 248, 251;   /* latar halaman */
  --surface: #ffffff;       --surface-rgb: 255, 255, 255; /* kartu */
  --line: #dbe3ee;          --line-rgb: 219, 227, 238; /* garis, border, grid */
  --text: #0f172a;          --text-rgb: 15, 23, 42;    /* teks utama */
  --muted: #5b6b82;         --muted-rgb: 91, 107, 130; /* teks pendukung */
  --accent: #2563eb;        --accent-rgb: 37, 99, 235; /* biru listrik: tombol, tautan, label */
  --accent-strong: #1d4ed8; --accent-strong-rgb: 29, 78, 216; /* hover tombol */
  --accent-soft: #e8efff;   --accent-soft-rgb: 232, 239, 255; /* latar label, highlight */
  --cyan: #06b6d4;          --cyan-rgb: 6, 182, 212;   /* aksen kedua, dipakai sedikit */
  --ok: #059669;            --ok-rgb: 5, 150, 105;     /* status "Sudah tersedia" */
  --soon: #b45309;          --soon-rgb: 180, 83, 9;    /* status "Segera hadir" */
  --focus: #2563eb;
}
```

- Biru listrik hanya untuk hal yang bisa diklik atau label penting. Cyan dipakai sangat sedikit (garis lintasan, aksen ikon).
- Teks utama di atas putih: kontras 16:1. Biru di atas putih: 5.2:1 (lulus AA).

## 3. Typography Rules

```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap');
--font-display: "Space Grotesk", "Plus Jakarta Sans", system-ui, sans-serif;
--font-body: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
--font-mono: "JetBrains Mono", ui-monospace, "Cascadia Code", Consolas, monospace;
```

| Peran | Huruf | Ukuran | Tebal | Tinggi baris |
|---|---|---|---|---|
| H1 hero | display | clamp(34px, 5vw, 60px) | 700 | 1.05 |
| H2 bagian | display | clamp(26px, 3.2vw, 38px) | 700 | 1.15 |
| H3 kartu | display | 18px | 600 | 1.3 |
| Isi | body | 16–17px | 400 | 1.7 |
| Label/eyebrow | mono | 12px, spasi .08em, huruf besar | 500 | 1 |

- Bahasa Indonesia, jadi tidak perlu huruf CJK.
- **Dilarang:** Comic Sans, huruf script, Orbitron dan huruf "sci-fi" sejenis (inilah yang membuat kesan norak).

## 4. Component Stylings

**Tombol utama**
- default: latar `--accent`, teks putih, radius 10px, tinggi min 44px, padding 12px 20px.
- hover: latar `--accent-strong`, naik 1px. active: turun kembali, bayangan hilang.
- focus-visible: outline 3px `--focus`, offset 3px.
- disabled: opacity .5, kursor not-allowed.

**Tombol garis (ghost)**
- default: latar putih, border 1px `--line`, teks `--text`.
- hover: border `--accent`, teks `--accent`. active: latar `--accent-soft`. focus-visible dan disabled sama seperti tombol utama.

**Kartu bab**
- default: latar `--surface`, border 1px `--line`, radius 16px, bayangan level 1.
- hover: naik 4px, border `--accent`, bayangan level 2, panah "Masuk" bergeser 4px.
- focus-visible: outline 3px `--focus`.
- bab belum punya web: label "Segera hadir" berwarna `--soon`, kartu tetap bisa dibaca tetapi tidak bisa diklik (tidak ada hover naik).

**Label (chip)**: huruf mono 12px, latar `--accent-soft`, teks `--accent`, radius 6px.

**Navigasi**: tempel di atas, latar putih 85% + blur 10px. Saat halaman digulir, muncul garis bawah dan bayangan level 1. Tautan aktif bergaris bawah biru.

**Baris file unduhan**: kotak jenis file (mono), nama, bab, ukuran; tombol "Unduh" bergaya ghost. Hover baris: latar `--bg`.

**Filter**: tombol chip; yang aktif berlatar `--accent` dan teks putih. Bisa dipilih dengan keyboard.

## 5. Layout Principles

- Lebar konten maksimal 1160px, padding samping 24px (16px di HP).
- Jarak antarbagian: 96px (64px di HP). Skala jarak: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Hero: dua kolom (teks 1.2fr, Kura-Bot 1fr).
- 5 bab: 5 kolom di desktop, 2 kolom di tablet, 1 kolom di HP, disambung garis putus-putus cyan (lintasan robot).
- Latar halaman: grid 48px dari garis `--line` dengan opacity rendah, memudar ke bawah.

## 6. Depth & Elevation

```css
--shadow-1: 0 1px 2px rgba(var(--text-rgb), .06), 0 1px 1px rgba(var(--text-rgb), .04);
--shadow-2: 0 12px 28px -12px rgba(var(--accent-rgb), .28), 0 2px 6px rgba(var(--text-rgb), .06);
--shadow-kura: 0 24px 40px rgba(var(--text-rgb), .16);
```

Hanya tiga tingkat. Tidak ada bayangan berwarna-warni.

## 7. Animation & Interaction (L2, sedang)

- **Masuk halaman:** judul hero muncul per baris (naik 16px + memudar, 0.6s, jeda 0.08s).
- **Gulir:** elemen `.reveal` muncul saat terlihat (IntersectionObserver, naik 20px, 0.6s, `cubic-bezier(.2,.7,.2,1)`), kartu bab bergiliran 0.07s.
- **Kura-Bot:** melayang pelan naik-turun 6px (4s), bayangan ikut mengecil.
- **Lintasan bab:** titik biru berjalan di sepanjang garis putus-putus (CSS, 6s).
- **Navigasi:** bayangan muncul setelah digulir 8px.
- **Angka ringkas:** menghitung naik sekali saat terlihat.
- **Penurunan gerak:** `@media (prefers-reduced-motion: reduce)` mematikan semua animasi dan transisi; elemen langsung tampil.
- Tanpa library: CSS + JavaScript kecil saja (ringan untuk HP siswa).

## 8. Do's and Don'ts

**Do**
1. Pakai satu warna utama (biru listrik); cyan hanya sebagai aksen kecil.
2. Semua warna lewat variabel CSS.
3. Semua isi (bab, laporan, file) diatur di `data.js`, supaya guru bisa menambah tanpa mengubah tampilan.
4. Tampilkan status jujur: bab tanpa web ditandai "Segera hadir", bukan tautan mati.
5. Tombol dan tautan minimal 44 × 44px.

**Don't**
1. Jangan pakai gradasi pelangi, neon, atau teks bercahaya.
2. Jangan pakai huruf "sci-fi" (Orbitron, Audiowide).
3. Jangan pakai gambar robot dari internet; maskot hanya Kura-Bot.
4. Jangan isi laporan atau unduhan dengan foto, angka, atau file contoh palsu.
5. Jangan pakai efek blur pada elemen yang bergerak.
6. Jangan pakai emoji sebagai ikon.

## 9. Responsive Behavior

| Lebar | Perubahan |
|---|---|
| ≥ 1024px | Hero 2 kolom, bab 5 kolom, laporan 3 kolom |
| 640–1023px | Hero 2 kolom lebih rapat, bab 2–3 kolom, lintasan disembunyikan |
| < 640px | Semua 1 kolom, Kura-Bot di atas judul (240px), menu jadi tombol ☰, baris unduhan bertumpuk |

Tidak boleh ada gulir menyamping di lebar 360px.
