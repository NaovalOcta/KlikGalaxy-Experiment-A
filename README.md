# KlikGalaxy Experiment A — Homepage Product Discovery UX Redesign

Prototipe frontend akademik untuk membantu pengguna menemukan produk komputer dan perangkat IT dari beranda KlikGalaxy (Galaxy Solusindo). **Eksperimen A berawal dari kondisi PRD-only** dengan PRD v1.2, dataset beku, dan aplikasi starter. A2 melanjutkan A1 melalui arahan visual **Global Search + Category-first Storefront**, aset sintetis, dan simulasi promosi. Intervensi A2 dicatat pada [laporan A2](docs/a2-evidence/REPORT.md). Situs KlikGalaxy tetap menjadi objek redesign dan sumber data katalog.

## Masalah dan tujuan redesign

Audit dan kuesioner berbasis tugas pada situs asli menunjukkan bahwa Search sulit terlihat bagi sebagian responden, daftar kategori sulit dipindai, dan promosi bersaing dengan jalur penelusuran di beranda. Pengguna yang sudah mengetahui produk membutuhkan pencarian langsung dengan hasil yang relevan. Pengguna yang masih membandingkan pilihan membutuhkan kategori yang mudah dipahami dan filter untuk mempersempit daftar sesuai anggaran atau atribut produk.

Redesign memprioritaskan Search dan kategori sejak beranda, menjaga konteks penelusuran hingga ke daftar hasil, serta menyediakan interaksi yang responsif dan dapat dijalankan dengan keyboard.

## Product Requirements Document (PRD)

Eksperimen A menggunakan pendekatan PRD Only. PRD v1.2 memuat dasar riset, tujuan, ruang lingkup, kebutuhan fungsional (FR-001–FR-005), kebutuhan UX (UXR-01–UXR-07), kebutuhan nonfungsional (NFR-001–NFR-003), dan Acceptance Criteria (AC-01–AC-13).

**[Lihat Product Requirements Document (PRD v1.2)](docs/PRD.md)**

## Fitur yang tersedia

| Area | Perilaku yang dapat dicoba |
| --- | --- |
| **Beranda** | Gunakan Search pada header atau pilih salah satu dari tiga kategori bergambar. Beranda menempatkan kategori dan subkategori sebelum kampanye simulasi dan rak Laptop Kerja serta Laptop Gaming. |
| **Search Results** | Tekan Enter atau tombol **Cari**. Pencarian mengenali nama, model, merek, serta label kategori, subkategori, jenis produk, dan alias dalam katalog. Nama atau model yang cocok persis diprioritaskan. Judul menunjukkan konteks dan header menampilkan kata kunci untuk pencarian ulang. **Ubah kata kunci** pada hasil kosong mengembalikan fokus ke Search global. |
| **Category Product Listing** | Buka daftar kategori induk atau subkategori. Daftar induk mencakup produk turunannya. Pada daftar subkategori, breadcrumb mengarah ke induk dan navigasi subkategori memungkinkan perpindahan antar kelompok. Tautan kembali mengarah ke bagian kategori di beranda. |
| **Kartu produk** | Rak dan kedua jenis daftar memakai kartu yang sama. Kartu menampilkan nama lengkap, subkategori, merek dan model yang tersedia, harga simulasi, serta ilustrasi lokal dengan fallback sesuai subkategori. |
| **Detail produk (A3)** | `/produk/:productId` menampilkan identitas dan taksonomi katalog, harga simulasi, spesifikasi yang tersedia, ilustrasi lokal, serta produk sejenis. Tautan kontekstual mengembalikan pengguna ke daftar atau produk asal. Kandidat lokal A3 mencakup seluruh 100 ID beku. |
| **Filter produk** | Pada daftar yang memiliki produk, kombinasikan merek dengan harga minimum dan maksimum. Batas harga bersifat inklusif dan dapat dikosongkan. Filter aktif tercermin di URL melalui `min`, `max`, dan `brand` serta dapat dilepas satu per satu atau sekaligus. Rentang yang keliru memunculkan petunjuk koreksi sambil mempertahankan hasil valid terakhir. Kombinasi valid tanpa kecocokan menyediakan cara memulihkan daftar dalam konteks yang sama. |
| **Responsivitas dan aksesibilitas** | Panel filter ada di sisi daftar pada desktop dan terlipat pada layar sempit. Filter aktif tetap terlihat ketika panel tertutup. Penerapan filter yang valid menutup panel di smartphone dan memindahkan fokus ke hasil. Kontrol utama mendukung keyboard, indikator fokus terlihat, tautan lompat ke konten, label kontrol, dan pengumuman jumlah hasil. |

### Alur yang dapat dicoba

| Alur dan tujuan | Mulai dari | Contoh tindakan | Tujuan atau hasil |
| --- | --- | --- | --- |
| **F-01 — Pencarian langsung** untuk menemukan produk yang sudah diketahui | Beranda `/` | Ketik `laptop`, lalu tekan Enter atau klik **Cari**. | `/cari?q=laptop` menampilkan 51 laptop pada dataset beku. |
| **F-02 — Eksplorasi kategori** untuk menemukan alternatif dalam satu kelompok | Beranda `/` | Pilih **Laptop Gaming** pada kartu **Laptop**. | `/kategori/laptop/laptop-gaming` menampilkan 24 produk dan menyediakan tautan ke kategori induk `/kategori/laptop`. |
| **F-03 — Penyaringan** untuk membatasi pilihan menurut anggaran dan merek | `/cari?q=laptop` atau `/kategori/laptop` | Buka panel bila terlipat, isi minimum `10000000` dan maksimum `10499000`, pilih **Acer**, lalu klik **Terapkan filter**. | Tersisa satu produk pada masing-masing konteks. Gunakan **Hapus semua filter** untuk memulihkan daftar awal. |

## Pratinjau A2

| Tampilan A2 | Desktop 1440 × 900 | Smartphone 390 × 844 |
| --- | --- | --- |
| Beranda | [Viewport awal](docs/a2-evidence/a2/beranda-desktop.png) · [Halaman penuh](docs/a2-evidence/a2/beranda-desktop-penuh.png) | [Viewport awal](docs/a2-evidence/a2/beranda-smartphone.png) · [Halaman penuh](docs/a2-evidence/a2/beranda-smartphone-penuh.png) |
| Hasil pencarian | [Pencarian laptop](docs/a2-evidence/a2/pencarian-desktop.png) | [Pencarian laptop](docs/a2-evidence/a2/pencarian-smartphone.png) |
| Daftar kategori | [Laptop Gaming](docs/a2-evidence/a2/kategori-desktop.png) | [Laptop Gaming](docs/a2-evidence/a2/kategori-smartphone.png) |

[Laporan A2](docs/a2-evidence/REPORT.md) menautkan kondisi hasil kosong, filter aktif, validasi harga, dan perbandingan dengan [bukti historis A0/A1](docs/a1-evidence/REPORT.md).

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
  - `SearchForm.tsx`, `FilterPanel.tsx`, `ProductCard.tsx`, dan `Promotions.tsx` menyajikan kontrol dan konten storefront. `storefront.ts` menghubungkan aset, kategori, promosi, dan rak.
  - `catalog.ts` memuat data dan menentukan hasil pencarian atau kategori. `filters.ts` menangani validasi, penyaringan, dan format harga. Pengujian unit berada di `catalog.test.ts` dan `filters.test.ts`.
- [`shared-data/`](shared-data/) menyimpan data produk, taksonomi, manifest, dan bukti sumber katalog.
- [`public/assets/`](public/assets/) menyimpan WebP sintetis dan SVG fallback.
- [`supplemental-data/`](supplemental-data/) menyimpan manifest aset, pemetaan katalog, rak, dan data promosi A2.
- [`e2e/`](e2e/) memuat skenario browser untuk alur discovery, promosi, rak, dan pemulihan jika gambar gagal dimuat. [Konfigurasi Playwright](playwright.config.ts).
- [`docs/`](docs/) memuat PRD serta bukti historis dan A2. [Laporan A2](docs/a2-evidence/REPORT.md).
- [`test-results/`](test-results/) menyimpan bukti Playwright historis. Output baru dihasilkan ke `.playwright-results/`, yang diabaikan Git.
- [`vercel.json`](vercel.json) mendefinisikan routing dan header hosting. [`.gitignore`](.gitignore) mengecualikan metadata Vercel lokal, berkas environment lokal, dan output pengujian baru.

Browser memuat JSON produk dan taksonomi melalui bundel frontend. `catalog.ts` menentukan daftar dasar dari kata kunci atau kategori. Komponen daftar menerapkan filter URL pada daftar dasar, lalu merender jumlah hasil, kartu, atau tindakan pemulihan. Alur ini berjalan di sisi klien.

## Menjalankan secara lokal

Gunakan **Node.js 24.x dan npm**, kombinasi yang cocok dengan dependensi terkunci. Baseline eksekusi A3 memakai Node.js 24.20.0 dan npm 11.19.0. Playwright memerlukan Chromium untuk E2E. Untuk menjalankan aplikasi, gunakan browser yang biasa dipakai.

Pada checkpoint kandidat lokal 12 Desember 2026, checkout `development` memuat A3 `0.4.0`. Pemilik telah menerima tiga tangkapan desktop—Advan Air Neo Core 5 320 (Rp 10.699.000), Kingston NV3 1TB (Rp 3.059.000), dan kabel Datafast CPU 3M (Rp 36.000)—serta mengotorisasi alur rilis Git. Persetujuan itu mencakup visual kandidat lokal; verifikasi hosted dan perangkat fisik tetap merupakan gerbang terpisah. Riwayat Preview dan Production di bawah adalah snapshot historis, bukan bukti hosted A3.

```bash
npm ci
npm run dev
```

Buka `http://localhost:5173` atau URL yang ditampilkan Vite di terminal. Perintah berikut membuat dan menyajikan hasil build secara lokal.

```bash
npm run build
npm run preview
```

Vite menulis hasil build ke `dist/`. Gunakan URL preview yang ditampilkan di terminal.

## Hosting dan Deployment

KlikGalaxy Experiment A menggunakan Vercel Hobby dengan integrasi GitHub bawaan. Konfigurasi proyek menampilkan preset Vite dan Node.js 24.x. Log build Preview 27 November 2026 mencatat build dari akar repositori, instalasi `npm ci`, dan eksekusi skrip `build` di `package.json` (`npm run build`) dengan keluaran Vite di `dist/`.

[`vercel.json`](vercel.json) menetapkan rewrite SPA terbatas ke `index.html` untuk `/cari` dan daftar kategori serta subkategori. Berkas ini juga mengatur `X-Robots-Tag: noindex, nofollow` untuk pengendalian pengindeksan. Akses Preview dibatasi oleh Vercel Standard Protection.

| Lingkungan | Cabang dan fungsi | Status pada 28 November 2026 |
| --- | --- | --- |
| [Preview](https://klikgalaxy-exp-a-git-development-naovaloctas-projects.vercel.app) | `development`, verifikasi dengan akses terautentikasi | A2 v0.3.0 dari commit `9fc459f` berstatus `READY`. Permintaan anonim diarahkan ke autentikasi Vercel. [Rekaman deployment Preview](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-a/F1dL1aRbgHNjQsQgh37nr64WS7GK). |
| [Production](https://klikgalaxy-exp-a.vercel.app) | `main`, hosting publik | Domain stabil menyajikan React Starter dari commit `685320a` untuk validasi infrastruktur. Aplikasi KlikGalaxy belum dirilis ke Production. |

Alias Preview mengikuti deployment cabang terbaru. Gunakan [URL deployment spesifik](https://klikgalaxy-exp-pt6ego8gy-naovaloctas-projects.vercel.app) saat memverifikasi commit `9fc459f`. [Riwayat deployment penting](CHANGELOG.md#riwayat-deployment).

### Alur pengembangan dan rilis

1. Kerjakan perubahan di `development` dan jalankan QA lokal sesuai cakupan. Tentukan apakah perubahan membentuk checkpoint versi aplikasi, lalu perbarui dokumentasi dan CHANGELOG bila relevan.
2. Pengembang meninjau diff, lalu melakukan commit dan push ke `development` secara manual. Integrasi GitHub Vercel memicu Preview secara otomatis.
3. Pengembang atau agen memverifikasi Preview berdasarkan SHA dan meninjau kesiapan rilis.
4. Setelah persetujuan rilis, pengembang membuat dan menggabungkan Pull Request dari `development` ke `main` secara manual. Integrasi GitHub Vercel memicu deployment Production dari `main`.
5. Verifikasi SHA, versi aplikasi, domain stabil, dan fungsi yang relevan pada Production sebelum mencatat versi sebagai telah dipublikasikan.

QA lokal dan verifikasi hosted merupakan bagian dari peninjauan operasional. Vercel menjalankan instalasi dan build. Lint, unit test, dan Playwright dijalankan secara terpisah sesuai kebutuhan QA. Alur ini menggunakan integrasi GitHub Vercel tanpa GitHub Actions.

## Pengujian

| Perintah | Cakupan |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan. |
| `npm run typecheck` | Memeriksa tipe TypeScript untuk aplikasi dan konfigurasi. |
| `npm run lint` | Memeriksa kode TypeScript dan TSX dengan ESLint. |
| `npm test` | Menjalankan unit test pencarian, filter, integritas katalog, manifest aset, spesifikasi PDP, kemiripan produk, dan pemulihan riwayat. |
| `npm test -- src/storefront.test.ts` | Memeriksa checksum, berkas aset, pemetaan produk, tujuan promosi, dan keanggotaan rak. |
| `npx playwright install chromium` | Memasang browser Chromium bawaan Playwright. |
| `npm run test:e2e` | Menjalankan alur F-01 sampai F-03, hierarki A2, kartu produk, Product Detail Page, pemulihan riwayat, dan gambar fallback pada desktop 1440 × 900 dan smartphone emulasi 390 × 844. |
| `npm run build` | Memeriksa tipe dan membuat bundel produksi lokal. |
| `npm run preview` | Menyajikan hasil build untuk ditinjau secara lokal. |

Playwright menjalankan Vite pada `127.0.0.1:4173`. Konfigurasi menerima `KLIKGALAXY_TEST_PORT` untuk memakai port alternatif. `KLIKGALAXY_BROWSER` memilih kanal Chromium, misalnya `msedge` jika Microsoft Edge sudah terpasang. Perintah berikut memakai konfigurasi dari laporan A1.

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

Sejak commit `9fc459f`, Playwright menulis hasil baru ke `.playwright-results/`. Skenario yang ada dipertahankan bersama bukti akademik historis di `test-results/`.

- **QA A2 terdahulu.** Hasil dan bukti visual implementasi A2 tersedia dalam [laporan A2](docs/a2-evidence/REPORT.md).
- **QA lokal konfigurasi deployment, 27 November 2026.** Typecheck, lint, build, 21/21 unit test, 14/14 skenario Playwright, dan smoke test desktop serta smartphone emulasi lulus. Tujuh berkas bukti Playwright historis lolos pemeriksaan integritas.
- **Verifikasi hosted, 28 November 2026.** Identitas dan pemicu Preview, pengalihan autentikasi untuk akses anonim, serta isolasi Production terverifikasi. Verifikasi rute, aset, header aplikasi, dan alur browser pada Preview memerlukan akses terautentikasi dan masih tertunda.

## Kandidat lokal A3 v0.4.0

A3 menambahkan Product Detail Page untuk semua 100 produk beku. Halaman mengambil identitas dan atribut hanya dari katalog, mengikuti urutan spesifikasi per tipe, memakai ilustrasi lokal A2, dan menautkan produk sejenis dengan jalur kembali yang menjaga daftar, filter, posisi, serta fokus. Kartu lama di beranda, Search, dan Category tetap menjadi satu tautan produk.

Pada checkpoint kandidat lokal 12 Desember 2026, perubahan A3 berada di working tree `development` dengan baseline HEAD `bbfcd03147668469131a0f782edee1c16150d9aa`. Pemilik menerima visual desktop dan mengotorisasi commit, push, PR, serta merge dengan syarat seluruh gerbang rilis lulus. QA kandidat yang tercatat dijalankan pada preview production lokal; status Vercel Preview dan Production harus dibaca dari bukti rilis yang terverifikasi, bukan disimpulkan dari tes lokal. Lihat [spesifikasi A3](docs/A3-PRODUCT-DETAIL-SPEC.md), [laporan kandidat](docs/a3-evidence/REPORT.md), dan [indeks bukti](docs/a3-evidence/evidence-index.md).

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

Identitas dan nama lengkap produk mengikuti snapshot KlikGalaxy. Harga ditampilkan sebagai simulasi. Manifest dataset mencatat 100 referensi gambar dan nol aset foto yang dapat digunakan kembali. A2 menyediakan ilustrasi sintetis berlandaskan konteks katalog dan skema SVG untuk fallback. Kartu menandai visual sebagai ilustrasi produk. [Provenance dan inventaris visual A2](docs/a2-evidence/asset-report.md).

## Cakupan dan batas evaluasi

Cakupan prototipe meliputi beranda, hasil pencarian, daftar kategori, penyaringan, serta ekstensi Product Detail Page A3 untuk 100 produk pada web desktop dan smartphone. A3 menambahkan informasi katalog dan tautan produk sejenis sesuai kontrak parity; ini bukan redesign menyeluruh halaman produk. Di luar cakupan terdapat keranjang, checkout dan pembayaran, autentikasi dan akun, backend atau API produksi, administrasi serta inventaris katalog, wishlist, fitur sorting baru, dan aplikasi mobile terpisah.

Bukti A2 berasal dari Chromium headless, termasuk emulasi smartphone dan viewport tablet. Kesetiaan terhadap mockup visual tidak dapat diperiksa karena lampiran yang tersedia hanya memuat arahan tertulis. Pengujian Safari, Firefox, perangkat fisik, pembaca layar aktual, dan peserta belum dilakukan. Ukur keberhasilan tugas, durasi, dan persepsi kemudahan melalui pengujian peserta.

## Milestone dan status versi

| Milestone | Peran | Perubahan utama |
| --- | --- | --- |
| **A0 — Implementasi awal sekali jalan** | Baseline fungsional yang dihasilkan dari masukan Eksperimen A. | Menghadirkan Search, navigasi kategori dan subkategori, kartu produk, filter harga dan merek, pemulihan hasil kosong, serta pengujian awal. |
| **A1 — Iterasi UI/UX terkontrol** | Penyempurnaan implementasi A0 dengan katalog dan skenario penelusuran yang sama. | Menata ulang hero dan kategori, memperjelas hierarki kartu serta harga, memperkenalkan lima ilustrasi generik, merapatkan daftar, dan melipat panel filter smartphone sambil mempertahankan status filter. |
| **A2 — Global Search + Category-first Storefront** | Iterasi dari A1 dengan komposisi visual yang disetujui dan aset sintetis. | Memindahkan Search ke header, mengutamakan kategori bergambar, menambahkan kampanye simulasi dan rak, serta menyatukan tampilan kartu di seluruh katalog. |
| **A3 — Product Detail Page Extension & Functional Parity** | Ekstensi di atas storefront A2 yang menjaga identitas visual dan masukan eksperimen. | Menambah PDP bagi 100 ID katalog, spesifikasi berurutan, media A2, navigasi asal/serupa, dan bukti regresi. Pemilik menerima visual desktop kandidat pada 12 Desember 2026; gerbang hosted tetap dicatat terpisah. |

| Identitas | Status |
| --- | --- |
| Versi pengembangan internal pada checkpoint kandidat 12 Desember 2026 | **0.4.0**, kandidat A3 di `development`; visual desktop diterima pemilik dan alur rilis diotorisasi. |
| Milestone fungsional pada checkpoint kandidat | **A3**, Product Detail Page untuk 100 ID katalog. Checkpoint sebelumnya A2 `0.3.0`; dokumentasi `0.2.1` dan implementasi A1 `0.2.0`. |
| Versi PRD | **1.2**. |
| Versi dataset beku | **1.0.0**. |
| Status publikasi pada checkpoint kandidat 12 Desember 2026 | Pemilik menerima visual A3 `0.4.0` dan mengotorisasi alur rilis. Status Production harus mengikuti verifikasi hosted pada eksekusi rilis; snapshot lingkungan 28 November di atas bersifat historis. |
| Tag Git | Belum terkonfirmasi. |
| Paket aset A2 | **1.0.0**. |
| Metadata paket npm | **0.4.0** di `package.json` dan kedua bidang versi akar `package-lock.json`; dependensi terkunci tidak berubah. |

| Versi pengembangan | Checkpoint |
| --- | --- |
| [v0.0.1](CHANGELOG.md#v0-0-1) | Inisialisasi proyek. |
| [v0.1.0](CHANGELOG.md#v0-1-0) | Implementasi awal A0. |
| [v0.2.0](CHANGELOG.md#v0-2-0) | Penyempurnaan UI/UX A1. |
| [v0.2.1](CHANGELOG.md#v0-2-1) | Dokumentasi dan pemeliharaan. |
| [v0.3.0](CHANGELOG.md#v0-3-0) | Storefront A2 dan aset katalog representatif. |
| [v0.4.0](CHANGELOG.md#v0-4-0) | Ekstensi PDP A3; visual desktop diterima pemilik pada 12 Desember 2026, verifikasi hosted terpisah. |

Development dan Production memakai satu urutan versi aplikasi yang ditetapkan pada checkpoint internal. Deployment dan verifikasi pada checkpoint yang sama mempertahankan versinya. Aturan MAJOR, MINOR, PATCH, publikasi, rollback, dan penggunaan **Unreleased** tercantum di [kebijakan versi pengembangan](CHANGELOG.md#kebijakan-versi-pengembangan).

## Dokumentasi dan pemeliharaan

- [Laporan A1 dan galeri A0/A1](docs/a1-evidence/REPORT.md) memuat checkpoint, hasil verifikasi, dan batas evaluasi.
- [Laporan A2](docs/a2-evidence/REPORT.md), [matriks ketertelusuran](docs/a2-evidence/traceability-matrix.md), dan [manifest aset](supplemental-data/asset-manifest.json).
- [Laporan A3](docs/a3-evidence/REPORT.md), [ketertelusuran kebutuhan](docs/a3-evidence/REQUIREMENTS-TRACEABILITY.md), [hasil QA](docs/a3-evidence/QA-RESULTS.md), [metrik evaluasi](docs/a3-evidence/EVALUATION-METRICS.md), dan [indeks bukti](docs/a3-evidence/evidence-index.md).
- [Manifest dataset](shared-data/dataset-manifest.json) dan [provenance](shared-data/data-provenance.csv) mendokumentasikan isi dan asal katalog.
- [CHANGELOG](CHANGELOG.md) memuat riwayat perubahan dan kebijakan versi aplikasi.

Pemilik dokumen PRD adalah **Naoval Ramadian Octaviansyah**, dengan repositori di bawah akun [NaovalOcta](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A). Ketentuan lisensi belum tercantum di repositori yang diperiksa. Proyek ini disusun untuk keperluan akademik dan evaluasi prototipe frontend.
