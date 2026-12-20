#!/usr/bin/env python3
"""Periksa apakah kredit wajib ada di media yang akan diserahkan.

Pemakaian:
    python3 cek_kredit.py berkas1 [berkas2 ...]

Jenis berkas yang dibaca: .html .htm .md .txt .js .json .css .svg
.docx .pptx .xlsx (teks diambil dari XML di dalamnya) dan .pdf
(butuh perintah pdftotext; bila tidak ada, dilaporkan tidak bisa diperiksa).

Kode keluar: 0 bila SEMUA berkas memuat kredit, 1 bila ada yang tidak.
"""
import html
import re
import subprocess
import sys
import zipfile

KREDIT = ("Dikembangkan oleh SMK Telkom Jakarta \u00b7 "
          "Didukung Program Bantuan PjBL Tahap 2 Kemendikdasmen")


def normal(teks):
    teks = html.unescape(teks)
    teks = teks.replace("\u00a0", " ")
    teks = re.sub(r"\s+", " ", teks)
    return teks.strip()


def teks_dari_zip(path):
    bagian = []
    with zipfile.ZipFile(path) as z:
        for nama in z.namelist():
            if not nama.endswith(".xml"):
                continue
            if not re.match(r"(word|ppt|xl)/", nama):
                continue
            data = z.read(nama).decode("utf-8", "ignore")
            # batas paragraf menjadi spasi, lalu buang semua tag
            data = re.sub(r"</(a:p|w:p|si)>", " ", data)
            data = re.sub(r"<[^>]+>", "", data)
            bagian.append(data)
    return " ".join(bagian)


def baca(path):
    low = path.lower()
    if low.endswith((".docx", ".pptx", ".xlsx")):
        return teks_dari_zip(path)
    if low.endswith(".pdf"):
        try:
            return subprocess.run(["pdftotext", path, "-"], check=True,
                                  capture_output=True).stdout.decode("utf-8", "ignore")
        except Exception:
            return None
    with open(path, encoding="utf-8", errors="ignore") as f:
        return f.read()


def main(argv):
    if not argv:
        print(__doc__)
        return 2
    target = normal(KREDIT)
    semua_ada = True
    for path in argv:
        try:
            isi = baca(path)
        except Exception as e:
            print("TIDAK BISA DIBACA  %s (%s)" % (path, e))
            semua_ada = False
            continue
        if isi is None:
            print("TIDAK BISA DIPERIKSA  %s (butuh pdftotext; periksa dengan mata)" % path)
            semua_ada = False
            continue
        isi = normal(isi)
        isi_alt = isi.replace("\u2022", "\u00b7").replace(" - ", " \u00b7 ")
        if target in isi or target in isi_alt:
            print("ADA     %s" % path)
        else:
            print("TIDAK ADA  %s" % path)
            semua_ada = False
    if not semua_ada:
        print("\nKredit belum lengkap. Tambahkan persis kalimat ini di sampul, "
              "slide penutup, atau footer:\n  " + KREDIT)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
