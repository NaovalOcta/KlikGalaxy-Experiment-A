# KlikGalaxy Experiment A · Laporan implementasi A2

**Status: COMPLETE — A2 READY WITH LIMITATIONS**  
**Tanggal verifikasi: 27 November 2026, WIB**  
**Checkpoint lokal: v0.3.0**

A2 menerapkan **Alternative 2 — Global Search + Category-first Storefront** pada React/Vite yang sudah digunakan A1. Search tersedia langsung di header pada ketiga halaman. Beranda memprioritaskan kategori bergambar sebelum lima kampanye simulasi dan dua rak laptop. Kedua jenis daftar memadukan kartu bergambar, judul kontekstual, dan filter A1. Seluruh 100 produk mempunyai hasil pemetaan visual lokal. Bukti teknis mencakup F-01 hingga F-03 pada desktop dan smartphone emulasi.

Lampiran eksekusi hanya berisi teks. Komposisi A2 mengikuti arahan desain tertulis. Mockup Alternative 2, tangkapan redesign terdahulu yang terpisah dari bukti A0/A1, serta arsip A2-P belum dapat diperiksa. Tangkapan A0/A1 yang tersedia diperiksa dari repositori. Validasi kesetiaan terhadap gambar mockup masih terbuka.

## Baseline dan batas penelitian

A1 tersedia pada checkout, dengan laporan dan galeri historis serta 10 skenario Playwright baseline yang lulus pada pengulangan sebelum perubahan antarmuka. Riwayat dokumentasi menetapkan v0.2.1 sebagai checkpoint pemeliharaan dan v0.2.0 untuk implementasi A1. Kedua manifest npm saat awal masih 0.0.0. A2 mengambil kenaikan minor sesuai kebijakan internal dan menyinkronkan status paket ke 0.3.0. Publikasi, tag dan rilis GitHub untuk A2 belum tersedia.

Riset Worksheet 01–08 dan PRD v1.2 menentukan prioritas Search, kategori, konteks hasil, serta pemulihan filter. Penempatan formulir di header, kartu bergambar, kampanye, kurasi rak dan render sintetis adalah keputusan intervensi A2 berbasis brief yang disetujui. A0 dan A1 tetap tercatat menurut inputnya masing-masing. Lima spesifikasi tambahan Eksperimen B tidak digunakan. [PRD v1.2](../PRD.md) · [Bukti A1](../a1-evidence/REPORT.md) · [Matriks ketertelusuran](traceability-matrix.md).

## Pengerjaan per tahap

| Tahap | Implementasi dan bukti | Batas atau keputusan |
| --- | --- | --- |
| A2-0 | Audit PRD FR-001–005, UXR-01–07, NFR-001–003 dan AC-01–13. Catat hash. Verifikasi 100 ID unik, 31 merek, tiga kategori dan lima subkategori. Tinjau baseline render A1 dan jalankan 10 tes lama. | Arah visual diambil dari instruksi tertulis beserta screenshot A1. Pilot ImageGen dibuat, diekspor ke WebP dan didekode Chromium. |
| A2-1 | Audit 100 ID, siapkan 16 arketipe gambar utama, 13 WebP produk, tiga WebP kategori, lima WebP promosi dan lima SVG fallback. Rekam manifest, cek hash dan tinjau lembar kontak. | Visual tray dari atlas kabel ditolak. Visual kontekstual berbagi arketipe bila ciri SKU tidak dapat dikonfirmasi. [Bukti aset](asset-report.md). |
| A2-2 | Header navy dan Search global, kategori tampil sebagai konten utama, tiga kelompok taksonomi dan hitungan dari katalog. | Label dan tombol Search dipertahankan. Enter, tombol, dan tujuan navigasi diuji. |
| A2-3 | Kampanye utama dan dua pendamping, dua tambahan di kontrol lipat, rak Laptop Kerja dan Laptop Gaming, konteks katalog, serta footer. | Brand discovery opsional dilewati. Kurasi mengikuti subkategori, ketersediaan gambar, keberagaman merek, dan urutan dataset. |
| A2-4 | Kedua jenis daftar memakai tampilan, kartu, dan resolusi gambar yang sama. Panel filter, batas harga, status aktif, dan navigasi konteks tetap tersedia. | Kartu hasil smartphone tetap horizontal. Nama dan harga pertama terlihat pada viewport awal kueri laptop. |
| A2-5 | Chromium pada 360 × 800, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900, dan 1920 × 1080. Tinjau hierarki, potongan gambar, dan kondisi filter. | Label placeholder maksimum yang terpotong pada tablet dipendekkan. Pemindaian Impeccable atas sumber tidak melaporkan temuan. [Sumber hasil](validation/impeccable-source.json). |
| A2-6 | Build, type-check, lint, unit, E2E, integritas, bukti visual, dan dokumentasi. Versi npm dan lockfile menjadi 0.3.0. | Bukti 32 keadaan/viewport, manifest dan catatan validasi tersimpan di folder A2. |

Pendekatan pengerjaan memakai `using-superpowers` dan `brainstorming` untuk menyelaraskan instruksi eksekusi dan desain yang sudah disetujui. `impeccable` 4.10.0 (engine 0.1.27) memuat konteks, memberi rubrik critique/shape serta panduan craft dan detector. `frontend-design` melengkapi arah visual navy, biru dan kuning dengan tipografi Bahnschrift/Segoe UI lokal. `imagegen` dan Pillow dipakai untuk aset, `playwright-cli` dan Playwright terpasang untuk render serta alur, dan `systematic-debugging` serta `verification-before-completion` untuk pemeriksaan ulang. Inspeksi visual dilakukan melalui Chromium headless dan tangkapan layar.

## Perbandingan A1 dan A2

| Bagian | A1 | A2 |
| --- | --- | --- |
| Header dan Search | Header identitas/navigasi. Search di hero beranda dan area tersendiri pada Search Results. | Satu Search langsung di header, dengan kata kunci aktif di halaman hasil. |
| Beranda dan kategori | Hero blueprint mendahului tiga kartu, dengan ikon garis sebagai penanda jenis. | Tiga kategori induk bergambar di bagian awal. Tautan anak dan jumlah aktual tetap tersedia. |
| Promosi dan rak | Baris informasi ketersediaan promosi. | Lima kampanye simulasi dengan CTA kategori serta dua rak masing-masing empat produk. |
| Kartu produk | Visual generik untuk lima subkategori, dipakai pada daftar. | Kartu bersama dengan WebP dan SVG lokal, label visual representatif, harga simulasi, dan fallback penanganan gagal muat. |
| Search Results | Search ulang dalam judul daftar, grid desktop tiga kolom. | Query di header, area hasil terpisah dari bilah filter dan hingga empat kolom kartu. |
| Category Product Listing | Breadcrumb dan penanda subkategori, kartu generik. | Breadcrumb dan penanda tetap tersedia, dengan kartu dan tampilan filter yang senada dengan Search. |
| Ponsel | Search berdiri sendiri pada halaman hasil, kartu horizontal, filter lipat. | Search pada header, kategori dan kampanye bertumpuk, rak dua kolom, hasil horizontal, filter tetap lipat. Pada 390 × 844 nama dan harga pertama tetap berada sebelum batas viewport. |
| Informasi pendukung | Footer satu baris identitas katalog. | Footer dengan konteks akademik, navigasi, serta keterangan harga, visual, dan promo simulasi. |

[Beranda A1 1440 × 900](../a1-evidence/a1/beranda-desktop.png) · [Beranda A2 1440 × 900](a2/beranda-desktop.png) · [Hasil A1 390 × 844](../a1-evidence/a1/pencarian-smartphone.png) · [Hasil A2 390 × 844](a2/pencarian-smartphone.png).

## Hasil pemeriksaan

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run build` | Lulus. Vite melaporkan satu chunk JavaScript 595,08 kB minified dan 131,85 kB gzip, melampaui ambang peringatan 500 kB sebelum gzip. |
| `npm run typecheck` dan `npm run lint` | Lulus. |
| `npm test` | 21/21 lulus, termasuk 4 tes integritas A2. |
| `npm run test:e2e` | 14/14 lulus. Cakupan F-01–F-03, CTA dan rak, pemulihan gambar, desktop dan smartphone. |
| Dekode dan dimensi aset | 26/26 terbaca di Chromium 159.0.8154.6, dimensi cocok dengan manifest. SHA-256, ukuran, dan tidak adanya duplikasi diperiksa di Vitest. [Hasil browser](validation/browser.json). |
| Build preview | Kelima subkategori memuat 100/100 gambar kartu di browser, tanpa error runtime atau respons gagal selama pemeriksaan. [Pemeriksaan produksi](validation/production.json). |
| Responsivitas | 18 kombinasi tiga jenis halaman dan enam ukuran layar. Seluruh kombinasi tercatat tanpa overflow dokumen atau gambar gagal pada pemeriksaan. Search `laptop` di 390 × 844 memperlihatkan batas bawah nama produk pertama di 446 px dan harga di 513 px. |
| Aksesibilitas teramati | Skip link, fokus tampak, Search dengan Enter, tautan kategori, panel filter, status hasil, dan umpan balik kesalahan diperiksa lewat keyboard/DOM. Delapan pasangan warna teks inti pada build preview berada pada 6,33:1 hingga 16,65:1. [Pemeriksaan produksi](validation/production.json). |
| PRD dan A2 | AC-01–13 dan A2-VAC-01–20 ditautkan ke hasil uji, kode, atau tangkapan yang relevan. Kecocokan gambar mockup dan pengujian pembaca layar tetap terbuka. [Matriks](traceability-matrix.md). |
| Integritas | PRD, empat berkas katalog dan 18 artefak historis cocok dengan hash sebelum A2. [Checksum baseline](validation/baseline.sha256). |

## Tangkapan layar

| Halaman atau keadaan | Desktop 1440 × 900 | Smartphone 390 × 844 |
| --- | --- | --- |
| Beranda | [Awal](a2/beranda-desktop.png) · [Penuh](a2/beranda-desktop-penuh.png) | [Awal](a2/beranda-smartphone.png) · [Penuh](a2/beranda-smartphone-penuh.png) |
| Search Results | [Laptop](a2/pencarian-desktop.png) | [Laptop](a2/pencarian-smartphone.png) |
| Category Product Listing | [Laptop Gaming](a2/kategori-desktop.png) | [Laptop Gaming](a2/kategori-smartphone.png) |
| Filter aktif | [Terfilter](a2/terfilter-desktop.png) | [Terfilter](a2/terfilter-smartphone.png) |
| Hasil kosong | [Filter Search](a2/kosong-desktop.png) · [Filter kategori](a2/kategori-kosong-desktop.png) · [Kueri tanpa hasil](a2/kueri-tanpa-hasil-desktop.png) | [Filter Search](a2/kosong-smartphone.png) · [Filter kategori](a2/kategori-kosong-smartphone.png) · [Kueri tanpa hasil](a2/kueri-tanpa-hasil-smartphone.png) |
| Filter terbuka dan rentang invalid | [Rentang invalid](a2/filter-invalid-desktop.png) | [Filter terbuka](a2/filter-terbuka-smartphone.png) · [Rentang invalid](a2/filter-invalid-smartphone.png) |

[Beranda tablet](a2/beranda-tablet.png) · [Kategori tablet](a2/kategori-tablet.png) · [Beranda 360 px](a2/beranda-compact.png) · [Beranda 1024 px](a2/beranda-intermediate.png) · [Beranda 1920 px](a2/beranda-wide.png) · [Kampanye tambahan](a2/inspirasi-lainnya-desktop.png).

## Batas yang masih relevan

| Batas | Dampak terhadap penggunaan prototipe dan tindak lanjut |
| --- | --- |
| Mockup visual dan arsip A2-P belum tersedia. | Arahan tertulis memungkinkan penilaian fungsi dan hierarki. Bandingkan screenshot A2 secara langsung jika referensi dapat diakses kembali. |
| Semua foto produk bersifat sintetis atau skematis. | Cocok untuk tugas menemukan kategori/produk dari label, merek, model dan harga. Tugas yang mengandalkan rupa fisik SKU memerlukan foto yang telah diverifikasi dan diizinkan. |
| Satu chunk aplikasi melampaui ambang peringatan build. | Build preview tersedia. Ukuran transfer dan waktu penayangan pada jaringan nyata belum diukur. Pengukuran performa jaringan perlu dilakukan jika prototype dinilai lewat koneksi terbatas. |
| Satu mesin browser dan viewport emulasi. | Temuan berlaku pada Chromium pengujian. Evaluasi Safari/Firefox, perangkat nyata, pembaca layar aktual dan pengujian peserta masih diperlukan untuk klaim lintas lingkungan dan metrik UX. |

Satu `git status --short --branch` dijalankan pada pemeriksaan awal sebelum larangan Git di lampiran terbaca. Perintah tersebut bersifat baca-saja. Implementasi dan bukti dibuat di checkout lokal. Tidak ada commit, tag, push, deploy, unggahan ke penyimpanan eksternal, atau penggunaan desktop interaktif.
