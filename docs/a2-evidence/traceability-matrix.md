# Ketertelusuran PRD dan A2

Kriteria sumber menggunakan identitas pada [PRD v1.2](../PRD.md). Hasil di bawah merupakan pemeriksaan teknis/visual prototipe pada 27 November 2026. Metrik peserta tetap berada di luar pemeriksaan ini.

## Acceptance Criteria PRD

| AC | Requirement dan alur | Observasi dan bukti |
| --- | --- | --- |
| AC-01 | FR-001, FR-004, UXR-01 · F-01/F-02 | Search dalam header dan akses kategori terlihat serta dapat dimulai secara independen. [Beranda desktop](a2/beranda-desktop.png) · [Tes discovery](../../e2e/discovery.e2e.ts). |
| AC-02 | FR-002, UXR-05 · F-01 | Enter dan tombol menghasilkan urutan serta himpunan 51 laptop yang sama. Nama/model persis didukung tes katalog. [Tes discovery](../../e2e/discovery.e2e.ts) · [Tes katalog](../../src/catalog.test.ts). |
| AC-03 | FR-002, UXR-05 · F-01 | Kueri kosong memberi petunjuk. Kueri tanpa kecocokan menjaga konteks serta menyediakan aksi fokus dan pencarian ulang. [Keadaan kosong](a2/kueri-tanpa-hasil-smartphone.png) · [Tes discovery](../../e2e/discovery.e2e.ts). |
| AC-04 | FR-003, UXR-03/05 · F-02 | Laptop Gaming memuat 24 produk. Laptop induk memuat 51. Breadcrumb, tautan dan subkategori sesuai taksonomi. [Daftar kategori](a2/kategori-desktop.png) · [Tes discovery](../../e2e/discovery.e2e.ts). |
| AC-05 | FR-004, UXR-02/04 | Search dan kategori tampil sebelum promosi. Informasi prototipe menyertai kampanye di beranda dan footer. [Beranda desktop](a2/beranda-desktop-penuh.png) · [Tes storefront](../../e2e/storefront.e2e.ts). |
| AC-06 | FR-005, UXR-05, NFR-003 · F-03 | Harga inklusif dan merek digabungkan pada kedua daftar. Kombinasi uji menyisakan satu Acer dan konteks daftar tetap terbaca. [Hasil terfilter](a2/terfilter-desktop.png) · [Tes discovery](../../e2e/discovery.e2e.ts). |
| AC-07 | FR-005, UXR-05, NFR-003 · F-03 | Mengubah, melepas satu, serta menghapus semua filter memulihkan hasil sesuai konteks. Riwayat dan reload mempertahankan parameter yang diterapkan. [Tes discovery](../../e2e/discovery.e2e.ts). |
| AC-08 | FR-005, UXR-05, NFR-003 · F-03 | Hasil kosong karena filter menjelaskan penyebab dan menyediakan aksi pemulihan pada kedua daftar. [Search kosong](a2/kosong-smartphone.png) · [Kategori kosong](a2/kategori-kosong-smartphone.png). |
| AC-09 | FR-005, UXR-05, NFR-003 · F-03 | Maksimum lebih kecil dari minimum menampilkan pesan, menandai bidang invalid, memindah fokus, dan mempertahankan hasil valid terakhir. [Bukti smartphone](a2/filter-invalid-smartphone.png) · [Tes discovery](../../e2e/discovery.e2e.ts). |
| AC-10 | FR-002/003/005, UXR-06, NFR-003 · F-01/F-02/F-03 | Kedua daftar memakai kartu, filter, dan pemulihan serupa. Judul membedakan konteks dan harga disajikan sebagai simulasi. [Search](a2/pencarian-desktop.png) · [Kategori](a2/kategori-desktop.png). |
| AC-11 | FR-001/003, navigasi §5 · F-01/F-02 | Aksi kembali memberi tujuan eksplisit dan dapat dipakai untuk menemukan kembali Search atau kategori. Riwayat subkategori berfungsi. [Tes discovery](../../e2e/discovery.e2e.ts). |
| AC-12 | NFR-001 · F-01/F-02/F-03 | Label, fokus, Enter, skip link, status hasil, panel expanded dan kontrol filter diperiksa melalui DOM dan keyboard. [Tes discovery](../../e2e/discovery.e2e.ts) · [Validasi harga](a2/filter-invalid-smartphone.png). |
| AC-13 | UXR-07, NFR-002 · F-01/F-02/F-03 | Seluruh alur diuji di desktop 1440 × 900 dan smartphone emulasi 390 × 844. Pemeriksaan layout mencakup empat ukuran tambahan. [Hasil Chromium](validation/browser.json). |

## Kriteria visual A2

| Kriteria | Observasi dan bukti |
| --- | --- |
| A2-VAC-01, 16 | Panggung promosi bergambar, rak empat kartu, kategori bergambar, ruang konsisten, dan warna navy/biru/kuning tampak pada render. Kecocokan terhadap gambar mockup sebelumnya belum dapat diperiksa. [Beranda utuh](a2/beranda-desktop-penuh.png). |
| A2-VAC-02, 03 | Search terlihat dalam header beranda/daftar. Semua kategori mendahului promosi dan dapat dipilih secara langsung. [Desktop](a2/beranda-desktop.png) · [Smartphone](a2/beranda-smartphone.png). |
| A2-VAC-04, 05, 06 | Tiga kategori bergambar, lima kampanye simulasi, dan dua rak produk dengan CTA kategori tersedia. [Tes storefront](../../e2e/storefront.e2e.ts) · [Kampanye tambahan](a2/inspirasi-lainnya-desktop.png). |
| A2-VAC-07, 08, 09, 17 | Semua ID memiliki pemetaan yang mengikuti kelompok produk. Kartu memberi label ilustrasi, jalur fallback diuji, dan aset diperiksa lewat manifest dan lembar kontak. [Bukti aset](asset-report.md) · [Hasil Chromium](validation/browser.json). |
| A2-VAC-10, 11 | Beranda dan kedua jenis daftar memakai kartu bersama. Kedua jenis daftar menampilkan penyaring, status aktif, dan pemulihan dengan konteks yang sesuai. [Beranda](a2/beranda-desktop-penuh.png) · [Daftar kategori](a2/kategori-desktop.png). |
| A2-VAC-12, 13 | Pemeriksaan 18 kombinasi halaman/viewport tidak mendapati overflow. Pada Search smartphone 390 × 844, batas bawah nama produk pertama 446 px dan harga 513 px. [Hasil Chromium](validation/browser.json) · [Search smartphone](a2/pencarian-smartphone.png). |
| A2-VAC-14, 15, 19 | CTA menuju penelusuran kategori. Harga kartu berasal dari data beku. Nama produk mengikuti snapshot, termasuk istilah promosi yang menjadi bagian judul sumber. Tiga tipe halaman dan tiga alur discovery tercakup. [Tes storefront](../../e2e/storefront.e2e.ts) · [Konfigurasi rute](../../src/App.tsx). |
| A2-VAC-18 | Fokus keyboard, nama kontrol, pesan validasi dan teks status diperiksa. Pengujian pembaca layar aktual dan audit kepatuhan menyeluruh belum tersedia. [Tes discovery](../../e2e/discovery.e2e.ts) · [Laporan A2](REPORT.md). |
| A2-VAC-20 | 32 tangkapan halaman dan keadaan dari Chromium. [Indeks tangkapan](REPORT.md#tangkapan-layar). |
