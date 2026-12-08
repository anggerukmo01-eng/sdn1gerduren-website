# Catatan Koreksi Data — Cek Pembayaran

Berkas ini mencatat koreksi terhadap `data-pembayaran.json` (data turunan
halaman Cek Pembayaran).

**Sumber data kini Backup Keuangan v6.11 (1 Des 2026)** — menggantikan v6.10.
Koreksi 1–9 di bawah ini SUDAH terserap ke dalam backup v6.11,
jadi bila data di-regenerasi dari v6.11, kesembilannya TIDAK perlu diterapkan lagi.
(Bila di-regenerasi dari v6.2/v6.3/v6.4/v6.5/v6.6/v6.7/v6.8/v6.9/v6.10 yang lama, terapkan yang sesuai.)

## Koreksi 1 — 30 November 2026

**Sumber:** Anggi (30 Nov 2026, 09:20 WIB): "Aji dan Arfan dibayarkan ke saya,
farel sudah bayar foto ke saya".

**Latar:** Dua transaksi 2026-11-16 di backup v6.2 (PENDING-AJI-20261116-001 dan
PENDING-ARFAN-20261116-001) tidak punya `officer` (None), sehingga penerima
item-itemnya tampil "Dibayarkan ke: —" di halaman.

**Yang diubah di `data-pembayaran.json` (10 item, hanya label penerima;
nominal TIDAK berubah):**
- Aji Pratama Putra (2 item, transaksi 2026-11-16): pt-1787548520762 (Buku 7 KIH,
  Rp10.000), pt-10 (Foto, Rp30.000).
- Muhammad Arfan as Shafar (8 item, transaksi 2026-11-16): pt-1 (Batik,
  Rp29.000 — bayar sebagian), pt-4 (Atribut, Rp25.000), pt-5 (Kaos Kaki,
  Rp30.000), pt-6 (Topi + Dasi, Rp35.000), pt-7 (LKS, Rp78.000), pt-8
  (Pramuka, Rp13.000), pt-1787548520762 (Buku 7 KIH, Rp10.000), pt-10 (Foto,
  Rp30.000).
- Penerima ke-10 item itu diubah menjadi: `Zaenul Kirom Anggi Pamukti, S.Pd.SD
  (Guru Kelas 1)` — sama seperti item lain yang officer-nya Anggi.
- Catatan: dari 10 item itu, 9 tampil sebagai baris "Dibayarkan ke:" di kelompok
  Sudah Dibayar; 1 item (Arfan pt-1, bayar sebagian) tampil di kelompok Belum
  Dibayar, yang tidak menampilkan baris penerima.

**Yang TIDAK diubah:**
- Foto Farel (Farell Adhitama, pt-10): sudah benar — Lunas Rp30.000
  (4 Nov 2026), penerima Anggi (Guru Kelas 1), kwitansi tetap "menunggu
  konfirmasi" (PENDING-FAREL-FOTO-001).
- Dua item KW-20260824-002 (pt-1 & pt-2, Muhammad Aksa Adzkiya Geza Kurniawan,
  2026-08-24): penerima TETAP "—" — Anggi tidak menyebutnya, jangan ditebak.

**Rekonsiliasi sesudah koreksi:** 20 siswa, total dibayar Rp6.562.000 (tetap).
Sisa "Dibayarkan ke: —" yang tampil: 2 (KW-20260824-002).

## Koreksi 2 — 30 November 2026

**Sumber:** Anggi (30 Nov 2026, 10:43 & 10:50 WIB, Ruang Memo): "Denis sudah
bayar foto, dibayarkan saya tanggal 26 oktober 2026", "Naura sudah membayar
101 ribu (masukan ke kategori pembayaran yang masih belum lunas) ke saya
tanggal 25 Oktober 2026", "Revisi untuk Alfan Foto sudah dibayarkan ke Bu
Aenal (30.000)", "Kenzie Bayar foto dan jurnal bulan Oktober ke saya" — lalu
"Langsung perbarui cek halaman dan data backup pembayaran agar bisa saya
tarik ke aplikasi keuangan langsung".

**Yang diubah (4 pembayaran baru, masuk ke backup v6.3 DAN ke
`data-pembayaran.json`; nominal total kelas berubah):**
- Denis Ardiansyah — Foto Rp30.000, dibayar ke Anggi (Guru Kelas 1),
  26 Okt 2026. Tidak ada di v6.2. Denis kini lunas semua (Rp466.000, sisa Rp0).
- Naura Nurfatihah — Rp101.000 ke Anggi, 25 Okt 2026, dialokasikan LKS
  Rp78.000 + Buku 7 KIH Rp10.000 + Iuran Pramuka Rp13.000 (pas Rp101.000).
  Ketiganya kini lunas; total dibayar Naura Rp131.000, sisa Rp410.000
  (seragam: Batik, Kaos OR, Kerudung, Atribut, Kaos Kaki, Topi+Dasi).
- Muhammad Alfan Rafisqi — Foto Rp30.000, dibayar ke Bu Aenal (Bendahara).
  Tanggal bayar TIDAK tercatat (tidak ditampilkan tanggalnya di halaman);
  kemungkinan baris buku "Alfan = 30.000 + 5.000" (mergeNotes v6.2 poin 8),
  Rp5.000-nya masih belum jelas. Sisa Alfan tinggal KIH Rp10.000.
- Kenzie Azraqi Haidar Akbar — Foto Rp30.000 + Buku 7 KIH Rp10.000, dibayar
  ke Anggi (Guru Kelas 1), Oktober 2026. Tanggal pasti TIDAK tercatat (tidak
  ditampilkan tanggalnya di halaman). Kenzie kini lunas semua (Rp466.000,
  sisa Rp0).
- Kwitansi keempat pembayaran baru: "menunggu konfirmasi" (nomor kwitansi
  asli belum diketahui; kode PENDING- tidak ditampilkan).

**Tambahan di backup v6.3 (tidak tampak di halaman):** officer 2 transaksi
16 Nov 2026 (Aji + Arfan) diisi Anggi — Koreksi 1 di atas kini terserap ke
backup, bukan lagi tambalan halaman saja.

**Rekonsiliasi sesudah koreksi:** 20 siswa, total dibayar Rp6.763.000
(v6.2: Rp6.562.000; +Rp201.000), total sisa Rp3.132.000. Per jenis lunas:
LKS 15/20, Buku 7 KIH 11/20, Pramuka 15/20, Foto 12/20. Sisa "Dibayarkan
ke: —" tetap 2 (KW-20260824-002, Muhammad Aksa).

## Koreksi 3 — 30 November 2026

**Sumber:** Anggi (30 Nov 2026, 11:38 WIB, Ruang Memo): "revisi ulang untuk
Alfan jumlahnya 35 ribu ke Bu Aenal berarti sisa tinggal 5 ribu".

**Yang diubah:** total yang dibayar Alfan ke Bu Aenal adalah Rp35.000 =
Foto Rp30.000 (Koreksi 2) + Rp5.000 sisa. Rp5.000 itu dicatat sebagai
**Belum Dirinci** pada transaksi yang sama (PENDING-ALFAN-FOTO-001, total
transaksi 30.000 → 35.000) — masuk backup v6.4 DAN ke `data-pembayaran.json`
(baris "Belum Dirinci Rp5.000" di kelompok Sudah Dibayar Alfan, dibayarkan
ke Bu Aenal, tanpa tanggal karena tanggal bayar tidak tercatat).

**Yang TIDAK ditebak:** peruntukan Rp5.000 TIDAK disebutkan Anggi, jadi
tidak dialokasikan ke jenis apa pun — KIH Alfan tetap tampil belum bayar
Rp10.000. Bila ternyata Rp5.000 itu cicilan KIH, kabari: KIH Alfan jadi
terbayar Rp5.000 dan sisanya tinggal Rp5.000, dan baris Belum Dirinci-nya
dihapus. Ini sekaligus menyelesaikan baris buku "Alfan = 30.000 + 5.000"
(mergeNotes v6.2 poin 8) sebagai Foto + sisa belum dirinci.

**Rekonsiliasi sesudah koreksi:** 20 siswa, total dibayar Rp6.768.000
(v6.3: Rp6.763.000; +Rp5.000), total sisa Rp3.132.000 (tetap — Belum Dirinci
tidak mengurangi sisa jenis mana pun). Alfan: dibayar Rp461.000, sisa
Rp10.000 (KIH).

## Koreksi 4 — 30 November 2026

**Sumber:** Anggi (30 Nov 2026, 12:44 WIB, Ruang Memo): nomor 1 (Ishaq) dan
2 (Zany) difokuskan untuk pelunasan LKS, Pramuka, Foto, Jurnal; nomor 3
(Alfan) Rp5.000 untuk mencicil Buku Jurnal.

**Yang diubah (masuk backup v6.5 DAN ke `data-pembayaran.json`):**
- **Ishaq Abqori** (PENDING-ISHAQ-001, Rp250.000 ke Bu Aenal): LKS Rp78.000 +
  KIH Rp10.000 + Pramuka Rp13.000 + Foto Rp30.000 = Rp131.000 dilunasi;
  sisa **Rp119.000 tetap Belum Dirinci** (tidak ditebak ke seragam).
  Ishaq kini: dibayar Rp250.000, sisa Rp335.000 (seragam saja).
- **Zany Izz Hana** (PENDING-HANA-BU-AENAL-001, Rp100.000 ke Bu Aenal): dari
  keempat jenis itu hanya Foto yang masih belum bayar (LKS+Pramuka+KIH sudah
  lunas lewat KW-20260921-001 Rp101.000) — Foto Rp30.000 dilunasi; sisa
  **Rp70.000 tetap Belum Dirinci**. Zany kini: dibayar Rp201.000, sisa
  Rp410.000 (seragam saja).
- **Muhammad Alfan Rafisqi** (PENDING-ALFAN-FOTO-001, Rp35.000 ke Bu Aenal):
  Rp5.000 dipindah dari Belum Dirinci ke Buku 7 KIH sebagai **cicilan**
  (terbayar Rp5.000 dari Rp10.000); baris Belum Dirinci Alfan dihapus.
  Alfan kini: dibayar Rp461.000, sisa Rp5.000 (KIH).

**Yang TIDAK ditebak:** sisa Belum Dirinci Ishaq (Rp119.000) dan Zany
(Rp70.000) tetap belum dirinci — bila Anggi tahu peruntukannya (mis. ke
seragam), kabari agar dialokasikan.

**Rekonsiliasi sesudah koreksi:** 20 siswa, total dibayar Rp6.768.000
(TETAP — hanya realokasi, tidak ada uang baru), total sisa Rp2.966.000
(v6.4: Rp3.132.000; −Rp166.000). Per jenis lunas: LKS 16/20, KIH 12/20
(+ Alfan cicil Rp5.000), Pramuka 16/20, Foto 14/20. Belum Dirinci total
Rp189.000 (Ishaq Rp119.000 + Zany Rp70.000).

## Koreksi 5 — 30 November 2026

**Sumber:** Anggi (30 Nov 2026, 13:16 WIB, Ruang Memo): "Coba masukan yang 119
ke kategori yang ada sebagian dan seadanya sisa uang itu yang penting masuk
kategori dan tercatat serta terhitung."

**Yang diubah (masuk backup v6.6 DAN ke `data-pembayaran.json`):**
- **Ishaq Abqori** (PENDING-ISHAQ-001): sisa Belum Dirinci **Rp119.000**
  dialokasikan ke seragam, dari jenis termurah supaya sebanyak mungkin jenis
  lunas — Atribut Rp25.000 + Kaos Kaki Rp30.000 + Topi+Dasi Rp35.000
  (ketiganya LUNAS) + Kaos Olahraga **cicilan Rp29.000** dari Rp100.000
  (sisa Kaos OR Rp71.000). Batik Rp145.000 tetap belum bayar.
  **Belum Dirinci Ishaq HABIS.** Ishaq kini: dibayar Rp250.000, sisa
  **Rp216.000** (Batik Rp145.000 + Kaos OR Rp71.000).
- **Zany Izz Hana: TIDAK disentuh** — sisa Belum Dirinci Rp70.000 masih
  menunggu perintah Anggi.

**Rekonsiliasi sesudah koreksi:** 20 siswa, total dibayar Rp6.768.000
(TETAP — hanya realokasi), total sisa Rp2.847.000 (v6.5: Rp2.966.000;
−Rp119.000). Belum Dirinci total Rp70.000 (tinggal Zany Izz Hana).
## Koreksi 6 — 1 Desember 2026

**Sumber:** Anggi (1 Des 2026, 06:58 WIB, Ruang Memo): "tambahkan pembayaran
terbaru hari Jum'at 27 November 2026 atas nama Ishaq sebesar 176.00 ...
kategorikan uang sesuai Jumlah masing-masing dan masukan ke dalam backup
terbaru"; penerima dikonfirmasi Anggi 07:00 WIB: "Diterima Bu Aenal".

**Yang diubah (masuk backup v6.7 DAN ke `data-pembayaran.json`):**
- **Ishaq Abqori** (PENDING-ISHAQ-20261127-001, Rp176.000 ke Bu Aenal, Jumat
  27 Nov 2026): Kaos Olahraga Rp71.000 (LUNAS, 29.000 + 71.000 = 100.000) +
  Batik Identitas cicilan Rp105.000 dari Rp145.000 (sisa Batik Rp40.000).
  Alokasi dari jenis termurah supaya sebanyak mungkin jenis lunas (pola
  v6.6). Nomor kwitansi asli belum diketahui — tampil "menunggu konfirmasi".
- **Zany Izz Hana: TIDAK disentuh** — sisa Belum Dirinci Rp70.000 masih
  menunggu perintah Anggi.

**Rekonsiliasi sesudah koreksi:** 20 siswa, total dibayar Rp6.944.000
(v6.6: Rp6.768.000; +Rp176.000), total sisa Rp2.671.000 (v6.6: Rp2.847.000;
−Rp176.000). Belum Dirinci total Rp70.000 (tinggal Zany Izz Hana). Ishaq:
dibayar Rp426.000, sisa Rp40.000 (Batik saja) — BELUM lunas penuh. Saldo di
tangan guru TETAP Rp171.000 (uang diterima Bu Aenal); bendahara Rp6.597.000
→ Rp6.773.000.

## Koreksi 7 — 1 Desember 2026

**Sumber:** Anggi (1 Des 2026, 08:00 WIB, Ruang Memo): "Tambahkan pembayaran
hari ini, Geza melunasi 10 ribu uangnya ada disaya"; Anggi (1 Des 2026,
08:29 WIB): "Tambahkan juga hari ini pembayaran dari Aksan 36 ribu.
Langsung kategorikan jenis pembayaran sesuai nominal uangnya".

**Yang diubah (masuk backup v6.8 + v6.9 DAN ke `data-pembayaran.json`):**
- **Muhammad Aksa Adzkiya Geza Kurniawan** (PENDING-GEZA-20261201-001,
  Rp10.000 ke Anggi, 1 Des 2026): Buku 7 KIH Rp10.000 (LUNAS). KIH adalah
  satu-satunya tagihan Geza yang masih belum bayar di v6.7, jadi Geza kini
  LUNAS PENUH (Rp466.000). Nomor kwitansi asli belum diketahui — tampil
  "menunggu konfirmasi".
- **Aksan Arjun Allvaro** (PENDING-AKSAN-20261201-001, Rp36.000 ke Anggi,
  1 Des 2026): Kaos Kaki Rp30.000 (LUNAS) + Topi+Dasi Rp6.000 (LUNAS, 29.000
  + 6.000 = 35.000). Sisa Aksan di v6.8 persis Rp36.000, jadi Aksan kini
  LUNAS PENUH (Rp466.000). Nomor kwitansi asli belum diketahui — tampil
  "menunggu konfirmasi".
- **Penerima pembayaran Aksan dicatat Anggi** (asumsi mengikuti pembayaran
  Geza hari ini yang juga diterima Anggi). Bila ternyata diterima Bu Aenal,
  ubah status kedua item menjadi "Dibayar ke Guru Lain" di backup v6.9.
- **Zany Izz Hana: TIDAK disentuh** — sisa Belum Dirinci Rp70.000 masih
  menunggu perintah Anggi.

**Rekonsiliasi sesudah koreksi:** 20 siswa, total dibayar Rp6.990.000
(v6.7: Rp6.944.000; +Rp46.000), total sisa Rp2.625.000 (v6.7: Rp2.671.000;
−Rp46.000). Belum Dirinci total Rp70.000 (tinggal Zany Izz Hana). Siswa
lunas penuh 7 orang: Denis Ardiansyah, Eza Fathurohman, Farell Adhitama,
Kenzie Azraqi Haidar Akbar, Muhammad Rizki Wahyu Aji, Muhammad Aksa Adzkiya
Geza Kurniawan, Aksan Arjun Allvaro. Saldo di tangan guru Rp217.000
(v6.7: Rp171.000; +Rp46.000 — kedua pembayaran diterima Anggi); bendahara
TETAP Rp6.773.000.

## Koreksi 8 — 1 Desember 2026

**Sumber:** Anggi (1 Des 2026, 10:07 WIB, Ruang Memo): "Tambahkan Hari ini
pembayaran Azziz 200 ribu, langsung kategorikan sesuai nominal dan cek
kurang berapa".

**Yang diubah (masuk backup v6.10 DAN ke `data-pembayaran.json`):**
- **Mahruri Nur Azziz** (PENDING-AZZIZ-20261201-001, Rp200.000 ke Anggi,
  1 Des 2026): dirinci dari jenis termurah (pola Koreksi 6) — Buku 7 KIH
  Rp10.000 (LUNAS) + Iuran Pramuka Rp13.000 (LUNAS) + Foto Rp30.000 (LUNAS)
  + Topi+Dasi Rp35.000 (LUNAS) + Buku LKS Rp78.000 (LUNAS) + Kaos OR
  cicilan Rp34.000/100.000 (Sebagian). Nomor kwitansi asli belum diketahui
  — tampil "menunggu konfirmasi".
- **Penerima pembayaran Azziz dicatat Anggi** (asumsi mengikuti pembayaran
  Geza/Aksan hari ini yang juga diterima Anggi). Bila ternyata diterima
  Bu Aenal, ubah status keenam item menjadi "Dibayar ke Guru Lain" di
  backup v6.10.
- **Zany Izz Hana: TIDAK disentuh** — sisa Belum Dirinci Rp70.000 masih
  menunggu perintah Anggi.

**Rekonsiliasi sesudah koreksi:** 20 siswa, total dibayar Rp7.190.000
(v6.9: Rp6.990.000; +Rp200.000), total sisa Rp2.425.000 (v6.9: Rp2.625.000;
−Rp200.000). Belum Dirinci total Rp70.000 (tinggal Zany Izz Hana). Azziz
dibayar Rp400.000, kurang Rp66.000 (tinggal Kaos OR saja). Siswa lunas
penuh tetap 7 orang: Denis Ardiansyah, Eza Fathurohman, Farell Adhitama,
Kenzie Azraqi Haidar Akbar, Muhammad Rizki Wahyu Aji, Muhammad Aksa Adzkiya
Geza Kurniawan, Aksan Arjun Allvaro. Saldo di tangan guru Rp417.000
(v6.9: Rp217.000; +Rp200.000 — pembayaran diterima Anggi); bendahara
TETAP Rp6.773.000.

## Koreksi 9 — 1 Desember 2026

**Sumber:** Anggi (1 Des 2026, 10:15 WIB, Ruang Memo): "Tambahkan hari ini
pembayaran Lathif 10 ribu". Penerima dikonfirmasi Anggi 1 Des 2026
10:12 WIB: "Uang yang hari ini semua masuk ke saya" — mencakup Geza,
Aksan, Azziz, dan Lathif, jadi pembayaran ini diterima Anggi (Guru
Kelas 1), bukan asumsi.

**Yang diubah (masuk backup v6.11 DAN ke `data-pembayaran.json`):**
- **Muhammad Lathif Al Fatih** (PENDING-LATHIF-20261201-001, Rp10.000 ke
  Anggi, 1 Des 2026): Buku 7 KIH Rp10.000 (LUNAS). KIH adalah satu-satunya
  tagihan Lathif yang masih belum bayar di v6.10, jadi Lathif kini LUNAS
  PENUH (Rp466.000) — siswa ke-8 yang lunas penuh. Nomor kwitansi asli
  belum diketahui — tampil "menunggu konfirmasi".
- **Zany Izz Hana: TIDAK disentuh** — sisa Belum Dirinci Rp70.000 masih
  menunggu perintah Anggi.

**Rekonsiliasi sesudah koreksi:** 20 siswa, total dibayar Rp7.200.000
(v6.10: Rp7.190.000; +Rp10.000), total sisa Rp2.415.000 (v6.10:
Rp2.425.000; −Rp10.000). Belum Dirinci total Rp70.000 (tinggal Zany Izz
Hana). Siswa lunas penuh 8 orang: Denis Ardiansyah, Eza Fathurohman,
Farell Adhitama, Kenzie Azraqi Haidar Akbar, Muhammad Rizki Wahyu Aji,
Muhammad Aksa Adzkiya Geza Kurniawan, Aksan Arjun Allvaro, Muhammad
Lathif Al Fatih. Saldo di tangan guru Rp427.000 (v6.10: Rp417.000;
+Rp10.000 — pembayaran diterima Anggi); bendahara TETAP Rp6.773.000.
