# Ikon Aplikasi

Stok ikon untuk semua aplikasi (favicon web app Apps Script, dll.): simbol emas di atas latar marun, garis emas di bawah.
Repo ini **publik** agar file PNG bisa dipakai langsung sebagai favicon. Isinya hanya gambar ikon, tanpa kode aplikasi atau data.

![Katalog](katalog-ikon.png)

## Link favicon
```
https://raw.githubusercontent.com/satgasim/ikon-aplikasi/v1/png/192/NN-nama.png
```
Contoh: `https://raw.githubusercontent.com/satgasim/ikon-aplikasi/v1/png/192/01-contact-center.png`

(jsDelivr tidak dipakai: cache-nya menyimpan 404 dari saat repo masih privat.)

`@v1` = branch versi tetap (jangan diubah). Ikon baru → buat branch baru (mis. `v2`) untuk ikon baru.

## Pasang di Apps Script
```javascript
var out = HtmlService.createTemplateFromFile('Index').evaluate().setTitle('Nama Aplikasi');
try { out.setFaviconUrl('https://raw.githubusercontent.com/satgasim/ikon-aplikasi/v1/png/192/01-contact-center.png'); } catch (e) {}
return out;
```

## Daftar ikon
01 contact-center · 02 publikasi · 03 chat · 04 surat · 05 telepon · 06 dokumen · 07 arsip · 08 checklist · 09 tabel · 10 grafik-batang · 11 grafik-pai · 12 paspor · 13 stempel · 14 globe · 15 pesawat · 16 kartu-identitas · 17 kalender · 18 absensi · 19 tim · 20 apel · 21 penghargaan · 22 kantor · 23 pengaturan · 24 pengawasan

Ukuran: `png/32`, `png/64`, `png/192`, `png/512`; master `svg/`. Ikon baru: `templat-ikon.svg` atau `buat-ikon.js`.

## Lisensi simbol
Material Symbols Rounded (Google), Apache 2.0 — lihat `LISENSI-MATERIAL-SYMBOLS.txt`.
