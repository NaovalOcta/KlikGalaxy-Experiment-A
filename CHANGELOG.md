# Changelog

Riwayat perubahan utama KlikGalaxy Experiment A, disusun dari yang terbaru. Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). A0 dan A1 menandai tahap implementasi, sedangkan hash commit menunjuk riwayat kode.

## [Unreleased]

### A1 — Iterasi UI/UX terkontrol

Tercatat pada 22 November 2026 dalam [laporan A1](docs/a1-evidence/REPORT.md), dengan bukti perbandingan beranda, hasil pencarian, kategori, dan filter. Perubahan A1 diperiksa pada checkout lokal. Cabang `development` di GitHub masih menunjuk A0 saat audit.

#### Ditambahkan

- Panel **Filter produk** yang dapat dilipat di smartphone, sehingga daftar tampil lebih awal. Filter aktif tetap terlihat saat panel tertutup dan dapat dihapus langsung dari daftar.
- Diagram perangkat pada hero dan lima variasi ilustrasi generik pada kartu, mencakup Laptop Kerja, Laptop Gaming, SSD, Kabel Daya, dan Dudukan Laptop.
- Opsi port alternatif untuk server Playwright melalui `KLIKGALAXY_TEST_PORT`.

#### Diubah

- Menata kembali palet, tipografi, spasi, serta kontrol di beranda dan kedua daftar. Beranda memprioritaskan Search dan kartu kategori, dengan informasi harga simulasi dan status promosi di bagian pendukung.
- Memadatkan judul, breadcrumb, navigasi kategori, dan area di atas hasil. Kartu bersama di kedua daftar memperjelas nama dan harga, menata nama panjang, serta menampilkan merek dan model jika tersedia.
- Memperjelas jumlah hasil dan ringkasan filter aktif. Penerapan filter yang valid menutup panel di smartphone dan mengarahkan fokus ke hasil. Masukan harga yang keliru tetap mempertahankan daftar valid terakhir dan mengarahkan fokus ke isian yang perlu dikoreksi.
- Memperluas pemeriksaan E2E terhadap navigasi keyboard, perpindahan fokus, dan interaksi sentuh pada pengaturan filter.

#### Diperbaiki

- Menandai navigasi **Kategori** sebagai aktif di halaman daftar kategori. Tautan menuju kategori beranda kini memindahkan fokus ke bagian tujuan dan menggulir ke sana.
- Memulihkan nama judul hasil yang sempat hilang dari pohon aksesibilitas selama iterasi A1, sekaligus mempertahankan pengumuman jumlah hasil.

## Milestone historis

### A0 — Implementasi awal sekali jalan · 2026-11-22

Baseline fungsional Eksperimen A pada cabang `development`, tercatat di commit [`8cd468c`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/commit/8cd468c68b061cfb898102488b0f8471b41a8e15).

#### Ditambahkan

- Pencarian katalog menurut nama, model, merek, label kategori dan jenis, serta alias. Hasil pencarian menampilkan kata kunci dan menyediakan formulir untuk mencari ulang.
- Daftar kategori dan subkategori dengan navigasi induk, kartu produk dengan harga simulasi, serta pesan dan tindakan pemulihan untuk daftar kosong.
- Filter harga minimum, harga maksimum, dan merek yang dapat dikombinasikan di kedua daftar. Filter menyimpan status di URL, memvalidasi rentang harga, serta dapat dilepas satu per satu atau sekaligus.
- Navigasi keyboard, tautan lompat ke konten, dan pengelolaan fokus. Pengujian unit Vitest dan skenario E2E Playwright mencakup pencarian, kategori, serta filter pada desktop dan smartphone. Commit ini juga menyimpan tangkapan layar pengujian.

#### Diubah

- Mengganti layar starter dengan beranda katalog responsif berbahasa Indonesia. Search dan kategori menjadi akses utama, didampingi status promosi dan penanda harga simulasi.
- Memperbarui identitas KlikGalaxy, favicon, metadata HTML, dan judul halaman. Menambahkan skrip `typecheck`, `test`, dan `test:e2e` ke konfigurasi npm.

### Inisialisasi repositori · 2026-11-22

Setup awal pada cabang `main`, tercatat di commit [`685320a`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/commit/685320a9c4efa4004eb99929416eb02e61539b52).

#### Ditambahkan

- Starter React, TypeScript, dan Vite, beserta konfigurasi, dependensi, lockfile, dan skrip pengembangan awal.
- [PRD v1.2](docs/PRD.md) untuk redesign alur penelusuran dari beranda KlikGalaxy.
- [Dataset beku 1.0.0](shared-data/dataset-manifest.json) dengan 100 produk, 31 merek, 3 kategori induk, dan 5 subkategori, disertai data taksonomi dan catatan sumber.

## Kebijakan versi aplikasi

Versi aplikasi mengikuti konvensi `MAJOR.MINOR.PATCH` yang terinspirasi [Semantic Versioning](https://semver.org/spec/v2.0.0.html) dan disesuaikan untuk prototipe frontend. Fase `0.x.y` menandai pengembangan eksperimental. Naikkan MINOR untuk penambahan kemampuan yang bermakna dan gunakan PATCH untuk koreksi atau pemeliharaan yang kompatibel. MAJOR berlaku untuk perubahan yang memutus kontrak kompatibilitas publik setelah kontrak tersebut ditetapkan. Prototipe saat ini berjalan tanpa kontrak API publik.

| Identitas | Nilai dan makna |
| --- | --- |
| Aplikasi | `0.0.0` adalah placeholder di [`package.json`](package.json). Tag dan rilis resmi belum dapat dikonfirmasi. |
| PRD | `1.2` adalah versi kebutuhan produk. |
| Dataset | `1.0.0` adalah versi katalog beku. |
| Milestone | A0 dan A1 menandai tahap pengerjaan. |
| Commit | Hash mengidentifikasi perubahan di riwayat repositori. |

`0.1.0` dapat dipertimbangkan sebagai versi rilis pertama setelah disepakati oleh pengelola. Sampai ada rilis terverifikasi, catat perubahan baru di **Unreleased**. Gunakan judul versi dan tanggal untuk entri rilis yang memiliki bukti publikasi. [README](README.md) menjelaskan cara menjalankan serta memeriksa prototipe.
