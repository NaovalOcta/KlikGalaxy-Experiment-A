# KlikGalaxy Experiment A — Homepage Product Discovery UX Redesign

Prototipe frontend akademik untuk membantu pengguna menemukan produk komputer dan perangkat IT dari beranda KlikGalaxy (Galaxy Solusindo). **Eksperimen A menggunakan kondisi PRD-only**. PRD v1.2 menjadi masukan kebutuhan produk, bersama dataset beku, aplikasi starter, dan lingkungan pengerjaan yang sama. Aplikasi ini merupakan hasil eksperimen redesign untuk penelusuran katalog di desktop dan smartphone. Situs KlikGalaxy tetap menjadi objek redesign dan sumber data katalog.

## Masalah dan tujuan redesign

Audit dan kuesioner berbasis tugas pada situs asli menunjukkan bahwa Search sulit terlihat bagi sebagian responden, daftar kategori sulit dipindai, dan promosi bersaing dengan jalur penelusuran di beranda. Pengguna yang sudah mengetahui produk membutuhkan pencarian langsung dengan hasil yang relevan. Pengguna yang masih membandingkan pilihan membutuhkan kategori yang mudah dipahami dan filter untuk mempersempit daftar sesuai anggaran atau atribut produk.

Redesign memprioritaskan Search dan kategori sejak beranda, menjaga konteks penelusuran hingga ke daftar hasil, serta menyediakan interaksi yang responsif dan dapat dijalankan dengan keyboard. Dasar riset, tujuan, FR-001–FR-005, UXR-01–UXR-07, NFR-001–NFR-003, dan AC-01–AC-13 dijabarkan di [PRD v1.2](docs/PRD.md).

## Fitur yang tersedia

| Area | Perilaku yang dapat dicoba |
| --- | --- |
| **Beranda** | Mulai dari Search atau dari tiga kategori induk. Kartu kategori menampilkan jumlah produk dan tautan langsung ke subkategori. Keterangan harga simulasi dan status promosi tampil sebagai informasi pendukung. |
| **Search Results** | Tekan Enter atau tombol **Cari**. Pencarian mengenali nama, model, merek, serta label kategori, subkategori, jenis produk, dan alias dalam katalog. Nama atau model yang cocok persis diprioritaskan. Halaman hasil menampilkan kata kunci, jumlah produk, dan formulir untuk mencari ulang. Jika hasil kosong, tindakan **Ubah kata kunci** mengembalikan fokus ke kolom pencarian. |
| **Category Product Listing** | Buka daftar kategori induk atau subkategori. Daftar induk mencakup produk turunannya. Pada daftar subkategori, breadcrumb mengarah ke induk dan navigasi subkategori memungkinkan perpindahan antar kelompok. Tautan kembali mengarah ke bagian kategori di beranda. |
| **Kartu produk** | Kedua daftar memakai kartu yang sama. Kartu menampilkan nama, label jenis atau subkategori, merek dan model yang tersedia, harga simulasi dalam rupiah, serta ilustrasi generik. |
| **Filter produk** | Pada daftar yang memiliki produk, kombinasikan merek dengan harga minimum dan maksimum. Batas harga bersifat inklusif dan dapat dikosongkan. Filter aktif tercermin di URL melalui `min`, `max`, dan `brand` serta dapat dilepas satu per satu atau sekaligus. Rentang yang keliru memunculkan petunjuk koreksi sambil mempertahankan hasil valid terakhir. Kombinasi valid tanpa kecocokan menyediakan cara memulihkan daftar dalam konteks yang sama. |
| **Responsivitas dan aksesibilitas** | A1 menampilkan panel filter di sisi daftar pada desktop dan melipatnya pada layar sempit. Filter aktif tetap terlihat ketika panel tertutup. Penerapan filter yang valid menutup panel di smartphone dan memindahkan fokus ke hasil. Kontrol utama mendukung keyboard, indikator fokus terlihat, tautan lompat ke konten, label kontrol, dan pengumuman jumlah hasil. |

### Alur yang dapat dicoba

| Alur dan tujuan | Mulai dari | Contoh tindakan | Tujuan atau hasil |
| --- | --- | --- | --- |
| **F-01 — Pencarian langsung** untuk menemukan produk yang sudah diketahui | Beranda `/` | Ketik `laptop`, lalu tekan Enter atau klik **Cari**. | `/cari?q=laptop` menampilkan 51 laptop pada dataset beku. |
| **F-02 — Eksplorasi kategori** untuk menemukan alternatif dalam satu kelompok | Beranda `/` | Pilih **Laptop Gaming** pada kartu **Laptop**. | `/kategori/laptop/laptop-gaming` menampilkan 24 produk dan menyediakan tautan ke kategori induk `/kategori/laptop`. |
| **F-03 — Penyaringan** untuk membatasi pilihan menurut anggaran dan merek | `/cari?q=laptop` atau `/kategori/laptop` | Buka panel bila terlipat, isi minimum `10000000` dan maksimum `10499000`, pilih **Acer**, lalu klik **Terapkan filter**. | Tersisa satu produk pada masing-masing konteks. Gunakan **Hapus semua filter** untuk memulihkan daftar awal. |

## Pratinjau A1

Tangkapan layar A1 menggunakan viewport desktop 1440 × 900 dan smartphone 390 × 844. Contoh di bawah memperlihatkan dua jalur masuk di beranda dan posisi hasil ketika panel filter smartphone tertutup.

| Beranda desktop | Hasil pencarian smartphone |
| --- | --- |
| <img src="docs/a1-evidence/a1/beranda-desktop.png" width="560" alt="Beranda A1 di desktop dengan formulir pencarian dan tiga kartu kategori"> | <img src="docs/a1-evidence/a1/pencarian-smartphone.png" width="220" alt="Hasil pencarian laptop di A1 pada smartphone dengan panel filter tertutup dan harga produk pertama terlihat"> |

| Tampilan A1 | Desktop | Smartphone |
| --- | --- | --- |
| Beranda | [Beranda desktop](docs/a1-evidence/a1/beranda-desktop.png) | [Beranda smartphone](docs/a1-evidence/a1/beranda-smartphone.png) |
| Hasil pencarian | [Pencarian desktop](docs/a1-evidence/a1/pencarian-desktop.png) | [Pencarian smartphone](docs/a1-evidence/a1/pencarian-smartphone.png) |
| Daftar kategori | [Laptop Gaming desktop](docs/a1-evidence/a1/kategori-desktop.png) | [Laptop Gaming smartphone](docs/a1-evidence/a1/kategori-smartphone.png) |

[Laporan A1](docs/a1-evidence/REPORT.md) menautkan perbandingan A0/A1, keadaan terfilter, dan contoh validasi harga di smartphone.

## Teknologi

Versi berikut adalah resolusi dari [lockfile](package-lock.json) yang cocok dengan dependensi terpasang saat audit. Rentang dependensi tercatat di [package.json](package.json).

| Teknologi | Versi | Peran |
| --- | --- | --- |
| React dan React DOM | 19.3.1 | Komponen dan rendering antarmuka. |
| Vite | 8.3.8 | Server pengembangan, build, dan preview. |
| TypeScript | 6.0.3 | Tipe aplikasi dan konfigurasi. |
| Tailwind CSS dan plugin Vite | 4.3.5 | Utilitas CSS, dipadukan dengan gaya di `src/index.css`. |
| React Router | 8.5.2 | Rute sisi klien dan parameter URL. |
| Lucide React | 1.77.0 | Ikon antarmuka. |
| ESLint | 10.15.0 | Pemeriksaan kode. |
| Vitest | 5.1.1 | Pengujian unit katalog dan filter. |
| Playwright Test | 1.65.1 | Pengujian alur di browser. |

## Struktur dan aliran data

- [`src/`](src/)
  - `main.tsx` memasang aplikasi dan memuat `index.css`. `App.tsx` mengatur layout bersama dan rute.
  - `HomePage.tsx` memuat beranda. `ListingPage.tsx` memuat hasil pencarian dan daftar kategori melalui satu komponen daftar bersama.
  - `SearchForm.tsx`, `FilterPanel.tsx`, `ProductCard.tsx`, dan `ProductIllustration.tsx` menyediakan komponen antarmuka yang dapat digunakan ulang.
  - `catalog.ts` memuat data dan menentukan hasil pencarian atau kategori. `filters.ts` menangani validasi, penyaringan, dan format harga. Pengujian unit berada di `catalog.test.ts` dan `filters.test.ts`.
- [`shared-data/`](shared-data/) menyimpan data produk, taksonomi, manifest, dan bukti sumber katalog.
- [`public/`](public/) menyimpan aset statis seperti favicon dan diagram perangkat pada hero A1.
- [`e2e/`](e2e/) memuat skenario browser di `discovery.e2e.ts`. [`playwright.config.ts`](playwright.config.ts) mengatur browser, viewport, dan server pengujian.
- [`docs/`](docs/) memuat PRD dan bukti pengerjaan. Folder [`docs/a1-evidence/`](docs/a1-evidence/) berisi laporan serta tangkapan layar A0 dan A1.

Browser memuat JSON produk dan taksonomi melalui bundel frontend. `catalog.ts` menentukan daftar dasar dari kata kunci atau kategori. Komponen daftar menerapkan filter URL pada daftar dasar, lalu merender jumlah hasil, kartu, atau tindakan pemulihan. Alur ini berjalan di sisi klien.

## Menjalankan secara lokal

Gunakan **Node.js 24.x dan npm**, kombinasi yang cocok dengan dependensi terkunci. Audit dilakukan pada Node.js 24.20.0 dan npm 11.6.4. Playwright memerlukan Chromium untuk E2E. Untuk menjalankan aplikasi, gunakan browser yang biasa dipakai.

Pada GitHub, cabang default `main` memuat starter. Cabang `development` memuat implementasi A1 seperti pada tangkapan layar. Perintah berikut mengambil cabang `development`.

```bash
git clone --branch development https://github.com/NaovalOcta/KlikGalaxy-Experiment-A.git
cd KlikGalaxy-Experiment-A
npm ci
npm run dev
```

Buka `http://localhost:5173` atau URL yang ditampilkan Vite di terminal. Perintah berikut membuat dan menyajikan hasil build secara lokal.

```bash
npm run build
npm run preview
```

Vite menulis hasil build ke `dist/`. Gunakan URL preview yang ditampilkan di terminal.

## Pengujian

| Perintah | Cakupan |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan. |
| `npm run typecheck` | Memeriksa tipe TypeScript untuk aplikasi dan konfigurasi. |
| `npm run lint` | Memeriksa kode TypeScript dan TSX dengan ESLint. |
| `npm test` | Menjalankan unit test, termasuk relevansi pencarian, integritas katalog, rentang harga, dan kombinasi filter. |
| `npx playwright install chromium` | Memasang browser Chromium bawaan Playwright. |
| `npm run test:e2e` | Menjalankan F-01–F-03 pada proyek desktop 1440 × 900 dan smartphone emulasi 390 × 844. |
| `npm run build` | Memeriksa tipe dan membuat bundel produksi lokal. |
| `npm run preview` | Menyajikan hasil build untuk ditinjau secara lokal. |

Playwright menjalankan Vite pada `127.0.0.1:4173`. Konfigurasi A1 menerima `KLIKGALAXY_TEST_PORT` untuk memakai port alternatif. `KLIKGALAXY_BROWSER` memilih kanal Chromium, misalnya `msedge` jika Microsoft Edge sudah terpasang. Perintah berikut memakai konfigurasi dari laporan A1.

```bash
KLIKGALAXY_TEST_PORT=4197 KLIKGALAXY_BROWSER=msedge npm run test:e2e
```

Gunakan sintaks berikut di PowerShell.

```powershell
$env:KLIKGALAXY_TEST_PORT = '4197'
$env:KLIKGALAXY_BROWSER = 'msedge'
npm run test:e2e
```

Bila sistem Linux melaporkan pustaka browser yang belum tersedia, Playwright menyediakan `npx playwright install --with-deps chromium` untuk memasangnya. [Laporan A1](docs/a1-evidence/REPORT.md) mencatat build dan lint lulus, serta 17/17 unit test dan 10/10 skenario Playwright lulus pada checkpoint akhir. Laporan itu juga mencatat pemeriksaan tambahan terhadap layout, fokus, dan kecocokan kartu dengan katalog.

## Dataset beku dan asal data

Dataset **1.0.0** memuat **100 produk dengan ID unik, 31 merek, 3 kategori induk, dan 5 subkategori**. Snapshot ini dibekukan untuk menjaga masukan katalog tetap sama sepanjang eksperimen.

| Kategori induk | Distribusi produk | Total |
| --- | --- | --- |
| Laptop | Laptop Kerja 27, Laptop Gaming 24 | 51 |
| Komponen PC | SSD 26 | 26 |
| Aksesori | Kabel Daya 20, Dudukan Laptop 3 | 23 |

| Berkas | Isi |
| --- | --- |
| [`products.json`](shared-data/products.json) | Rekaman produk, identitas, tipe, relasi kategori, dan nilai harga. |
| [`categories.json`](shared-data/categories.json) | Taksonomi, urutan kategori, jenis produk, dan alias pencarian. |
| [`dataset-manifest.json`](shared-data/dataset-manifest.json) | Versi, distribusi, cakupan verifikasi, status beku, dan checksum tiga berkas data. |
| [`data-provenance.csv`](shared-data/data-provenance.csv) | Jejak sumber dan status verifikasi per produk. |

Identitas produk bersumber dari situs KlikGalaxy dan harga ditampilkan sebagai simulasi. Katalog tidak terhubung ke inventaris aktual. Manifest mencatat 100 referensi gambar serta nol aset foto yang dapat digunakan kembali. Kartu A1 memakai ilustrasi generik berdasarkan jenis produk. Model ditampilkan jika tersedia dalam dataset.

## Cakupan dan batas evaluasi

Cakupan prototipe meliputi beranda, hasil pencarian, daftar kategori, dan penyaringan pada web desktop serta smartphone. Di luar cakupan PRD terdapat redesign keranjang, redesign menyeluruh halaman detail produk, checkout dan pembayaran, autentikasi dan akun, backend atau API produksi, administrasi serta inventaris katalog, wishlist, fitur sorting atau rekomendasi baru, dan aplikasi mobile terpisah.

Bukti A1 berasal dari pemeriksaan teknis dan visual berbasis Chromium di Edge dengan emulasi smartphone. Safari, Firefox, perangkat fisik, serta pembaca layar aktual berada di luar pengujian yang tercatat. Keberhasilan tugas, durasi, dan persepsi kemudahan masih perlu diukur lewat pengujian peserta.

## Milestone dan status versi

| Milestone | Peran | Perubahan utama |
| --- | --- | --- |
| **A0 — Implementasi awal sekali jalan** | Baseline fungsional yang dihasilkan dari masukan Eksperimen A. | Menghadirkan Search, navigasi kategori dan subkategori, kartu produk, filter harga dan merek, pemulihan hasil kosong, serta pengujian awal. |
| **A1 — Iterasi UI/UX terkontrol** | Penyempurnaan implementasi A0 dengan katalog dan skenario penelusuran yang sama. | Menata ulang hero dan kategori, memperjelas hierarki kartu serta harga, memperkenalkan lima ilustrasi generik, merapatkan daftar, dan melipat panel filter smartphone sambil mempertahankan status filter. |

| Identitas | Status |
| --- | --- |
| Versi pengembangan internal saat ini | **0.2.1**, checkpoint dokumentasi dan pemeliharaan. |
| Milestone fungsional terbaru | **A1**, pada **0.2.0** sebagai versi pengembangan frontend substansial terbaru. |
| Versi PRD | **1.2**. |
| Versi dataset beku | **1.0.0**. |
| Rilis publik | Belum terkonfirmasi. |
| Tag Git | Belum terkonfirmasi. |
| Metadata paket npm | **0.0.0** di `package.json` dan metadata akar `package-lock.json`. |

| Versi pengembangan | Checkpoint |
| --- | --- |
| [v0.0.1](CHANGELOG.md#v0-0-1) | Inisialisasi proyek. |
| [v0.1.0](CHANGELOG.md#v0-1-0) | Implementasi awal A0. |
| [v0.2.0](CHANGELOG.md#v0-2-0) | Penyempurnaan UI/UX A1. |
| [v0.2.1](CHANGELOG.md#v0-2-1) | Dokumentasi dan pemeliharaan. |

Versi pengembangan ditetapkan pada checkpoint internal yang telah selesai. Penomorannya terinspirasi SemVer dan dapat digunakan sebelum publikasi, deployment, atau pemberian tag. Aturan MAJOR, MINOR, PATCH, dan penggunaan **Unreleased** tercantum di [kebijakan versi pengembangan](CHANGELOG.md#kebijakan-versi-pengembangan).

## Dokumentasi dan pemeliharaan

- [PRD v1.2](docs/PRD.md) memuat dasar riset, kebutuhan, ruang lingkup, dan Acceptance Criteria.
- [Laporan A1 dan galeri A0/A1](docs/a1-evidence/REPORT.md) memuat checkpoint, hasil verifikasi, dan batas evaluasi.
- [Manifest dataset](shared-data/dataset-manifest.json) dan [provenance](shared-data/data-provenance.csv) mendokumentasikan isi dan asal katalog.
- [CHANGELOG](CHANGELOG.md) memuat riwayat perubahan dan kebijakan versi aplikasi.

Pemilik dokumen PRD adalah **Naoval Ramadian Octaviansyah**, dengan repositori di bawah akun [NaovalOcta](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A). Ketentuan lisensi belum tercantum di repositori yang diperiksa. Proyek ini disusun untuk keperluan akademik dan evaluasi prototipe frontend.
