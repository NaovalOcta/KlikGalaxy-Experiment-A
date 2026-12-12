# Changelog

Riwayat perubahan KlikGalaxy Experiment A dikelompokkan menurut checkpoint pengembangan internal, dari yang terbaru. Strukturnya mengadaptasi [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Tanggal pada judul merujuk pada implementasi atau penetapan checkpoint. Publikasi dan deployment penting dicatat dalam [riwayat deployment](#riwayat-deployment).

## [Unreleased]

Bagian ini menampung perubahan yang belum dikaitkan dengan checkpoint pengembangan internal.

<a id="v0-4-0"></a>

## [v0.4.0] - 2026-12-12

**A3 · Product Detail Page Extension & Functional Parity.** Pada checkpoint kandidat lokal sebelum sinkronisasi Git, perubahan berada di `development` dan belum memiliki commit A3, tag, atau deployment A3. Pada 12 Desember 2026 pemilik menerima visual desktop untuk tiga produk contoh dan mengotorisasi alur commit, push, PR, serta merge setelah gerbang wajib lulus. Persetujuan visual ini bukan bukti hosted atau perangkat fisik. PRD v1.2, dataset beku v1.0.0, aset A2 v1.0.0, dan bukti eksperimen sebelumnya tetap terlindungi.

### Ditambahkan

- Menambahkan rute `/produk/:productId` yang menyelesaikan ID katalog secara persis untuk 100 produk. Halaman menyajikan nama, merek/model tersedia, taksonomi, harga simulasi, ilustrasi lokal, spesifikasi utama, spesifikasi lengkap, dan maksimal empat produk sejenis.
- Menambahkan spesifikasi utama dan rinci dengan urutan khusus tipe produk, penyaringan nilai kosong, daftar untuk nilai array, pembungkusan teks panjang, serta label yang mempertahankan caveat data katalog.
- Menjadikan kartu A2 pada beranda, Search, Category dan produk sejenis sebagai satu tautan native yang dapat dibuka melalui keyboard, sentuhan, tab baru, dan modifier-click.
- Menambahkan pemulihan konteks produk melalui URL, hasil, posisi gulir, fokus kartu, navigasi Back/Forward, dan fallback kategori yang benar untuk kunjungan langsung atau state yang tidak valid.
- Menyimpan spesifikasi A3, fixture parity seluruh produk, checklist sembilan paket, traceability, hasil QA, metrik, laporan akhir, serta galeri visual kandidat.

### Diubah

- Memperluas layout A2 dengan overview produk, breadcrumb taksonomi, tautan kembali, tabel spesifikasi, dan rak produk sejenis tanpa mengganti palet, tipografi, shell, formatter harga, atau media lokal A2.
- Menambahkan rewrite Vercel terbatas untuk `/produk/:productId`; rewrite Search/kategori dan header `X-Robots-Tag: noindex, nofollow` tetap ada.
- Memperbarui versi aplikasi lokal pada `package.json` dan dua bidang versi akar `package-lock.json` menjadi `0.4.0`; rentang dan resolusi dependensi tetap sama.

### Diperbaiki

- Mempertahankan layout horizontal kartu Search dan Category A2 pada smartphone setelah pembungkus tautan produk ditambahkan. Perbandingan dengan enam viewport baseline A2 berakhir dengan perbedaan geometri maksimum 0 px.

### Bukti dan batas checkpoint kandidat lokal

- Typecheck, lint, build, Vitest dan Playwright mencakup semua 100 rute PDP serta regresi storefront. Hasil final dan satu skip khusus proyek smartphone dijelaskan di [QA A3](docs/a3-evidence/QA-RESULTS.md).
- Verifikasi kandidat lokal dilakukan pada preview Vite di Microsoft Edge Chromium. Rewrite hosting hanya diperiksa statis; bukti tersebut tidak membuktikan perilaku hosted A3. Pengujian peserta, perangkat fisik, Firefox, Safari, dan pembaca layar aktual tidak termasuk dalam checkpoint ini.
- Penerimaan visual pemilik pada 12 Desember 2026 mencakup tangkapan desktop Advan Air Neo Core 5 320, Kingston NV3 1TB, dan Datafast CPU 3M. [Laporan kandidat A3](docs/a3-evidence/REPORT.md) merekam batas bukti lokal; status hosted hanya dapat dinyatakan dari hasil eksekusi rilis.

<a id="v0-3-0"></a>

## [v0.3.0] - 2026-11-27

**A2 · Global Search + Category-first Storefront.** Implementasi fungsional A2 ditetapkan melalui commit [`393b767`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/commit/393b767ebc6afe15ef6c711fe16c4574d1033ca0) di `development`. A2 menggunakan arahan Alternative 2, aset sintetis, dan materi kampanye simulasi sebagai intervensi tambahan terhadap baseline A1. PRD v1.2 dan dataset beku v1.0.0 tetap menjadi rujukan produk.

### Ditambahkan

- Menyimpan 13 ilustrasi raster produk, tiga ilustrasi kategori, lima karya promosi, dan lima SVG fallback lokal. Manifest merekam asal, metode, dimensi, ukuran dan SHA-256. Pemetaan visual mencakup semua 100 ID katalog.
- Menambahkan lima kampanye eksplorasi yang diberi label simulasi. Tiga komposisi ditampilkan langsung dan dua dapat dibuka melalui **Inspirasi lainnya**. Seluruh CTA membuka daftar kategori yang sudah tersedia.
- Menambahkan rak Laptop Kerja dan Laptop Gaming berisi empat produk per rak. Kurasi menggunakan keanggotaan taksonomi, gambar yang tersedia, variasi merek, dan urutan dataset.
- Menambahkan pengujian struktur storefront dan fallback di Playwright serta pengujian checksum, pemetaan, rute promosi, dan rak di Vitest. Menyimpan bukti visual dan matriks PRD/A2. [Laporan A2](docs/a2-evidence/REPORT.md).

### Diubah

- Memindahkan Search dari hero beranda dan area judul Search Results ke header bersama. Search mengisi ulang kueri dari URL dan dapat dipakai langsung dalam ketiga jenis halaman.
- Mengganti ikon kategori dengan komposisi perangkat yang sesuai dengan masing-masing kelompok. Kartu menayangkan jumlah katalog yang dihitung dari data dan menyediakan tautan anak di bawah identitas kategori.
- Menyamakan kartu di beranda, Search Results, dan Category Product Listing. Nama produk lengkap, metadata, dan harga beku tetap tersedia. Label ilustrasi menyertai gambar lokal.
- Memadatkan judul daftar, memakai grid empat kolom saat ruang memadai, dan menjaga kartu hasil horizontal di smartphone. Daftar tetap memakai panel filter desktop dan filter lipat pada lebar 700 piksel ke bawah.
- Memuat gambar kategori serta kampanye utama sejak awal dan menunda gambar daftar di luar bagian awal. Menyediakan dimensi intrinsik gambar dan reaksi terbatas untuk kegagalan pemuatan.
- Menambah konteks akademik, tautan navigasi, serta keterangan harga, ilustrasi, dan promosi pada bagian pendukung dan footer.
- Menyinkronkan versi aplikasi lokal pada manifest npm dan bagian akar lockfile, dengan resolusi dependensi yang sama.

### Diperbaiki

- Memusatkan tindakan **Ubah kata kunci** pada satu formulir pencarian. Menjaga fokus keyboard, status filter aktif, konteks daftar, serta pemulihan ketika hasil atau kata kunci tidak menemukan produk.
- Mengganti petunjuk input harga maksimum yang terpotong pada tablet dengan teks singkat. Validasi rentang dan batas harga inklusif tetap berlaku.

### Pemeliharaan dan Persiapan Deployment v0.3.0

**27 November 2026 — Konfigurasi hosting dan pengujian.** Commit [`9fc459f`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/commit/9fc459fb0ed1ff5285f7d4dff7da86461c752560) dilakukan setelah implementasi A2.

- Menambahkan [`vercel.json`](vercel.json) dengan rewrite SPA terbatas untuk halaman pencarian, kategori, dan subkategori, serta konfigurasi `X-Robots-Tag: noindex, nofollow` untuk pengendalian pengindeksan.
- Memperbarui [`.gitignore`](.gitignore) untuk mengecualikan `.vercel/`, berkas environment lokal dengan pengecualian `.env.example`, dan `.playwright-results/`.
- Mengarahkan hasil pengujian baru ke `.playwright-results/` melalui [konfigurasi Playwright](playwright.config.ts), sehingga tujuh berkas bukti historis di [`test-results/`](test-results/) terjaga.
- Mempertahankan versi aplikasi `0.3.0`, kode A2, skenario pengujian, PRD v1.2, dataset beku v1.0.0, dan paket aset A2 v1.0.0.

QA lokal untuk konfigurasi tersebut mencatat typecheck, lint, build, **21/21** unit test, **14/14** skenario Playwright, serta smoke test desktop dan smartphone emulasi lulus.

**28 November 2026 — Verifikasi hosted dan dokumentasi.** SHA, pemicu Git, status `READY`, pengalihan autentikasi untuk akses anonim, dan isolasi Production terverifikasi. Pemeriksaan rute, aset, header aplikasi, dan alur browser Preview masih menunggu akses terautentikasi. Revisi dokumentasi ini menjelaskan hosting, alur pengembangan dan rilis, serta kebijakan satu urutan versi untuk Development dan Production. Versi aplikasi tetap `0.3.0`. [Hosting dan Deployment di README](README.md#hosting-dan-deployment).

<a name="v0-2-1"></a>

## [v0.2.1] - 2026-11-26

**Dokumentasi dan pemeliharaan proyek · Selesai.** Checkpoint dokumentasi ditetapkan pada 26 November 2026. Checkpoint ini mencatat perombakan dokumentasi sebelumnya dan penetapan versi internal pada revisi ini. Implementasi fungsional yang didokumentasikan adalah A1 pada v0.2.0.

### Ditambahkan

- Menetapkan versi internal untuk empat checkpoint yang selesai. Kebijakan versi mengatur kenaikan MINOR untuk milestone substansial, PATCH untuk perubahan kecil yang kompatibel, dan pemakaian **Unreleased** sebelum perubahan masuk checkpoint.
- Menambahkan tabel riwayat versi dan tautan per versi di README. Ringkasan status memisahkan versi internal, versi frontend terbaru, milestone A0/A1, versi PRD dan dataset, metadata npm, tag Git, dan status rilis publik.

### Diubah

- Mengembangkan README dari panduan singkat menjadi dokumentasi proyek. README menjelaskan masalah hierarki informasi di situs asli, kondisi eksperimen PRD-only, tujuan redesign, dan contoh rute serta hasil untuk F-01, F-02, dan F-03.
- Melengkapi README dengan pratinjau A1 pada desktop dan smartphone, tautan ke galeri A0/A1, struktur repositori, lokasi komponen, aliran data, dan versi teknologi berdasarkan lockfile. Petunjuk clone menyebut A1 sebagai implementasi yang sudah terverifikasi di cabang `development`.
- Memperjelas instalasi, build, dan pengujian, termasuk pilihan kanal Chromium, port Playwright, serta sumber hasil pengujian historis. Uraian katalog menambahkan distribusi produk, provenance, dan batas penggunaan foto, harga, serta informasi stok. Bagian cakupan menjelaskan fitur yang berada di luar PRD dan batas evaluasi prototipe.
- Mengganti pengelompokan CHANGELOG dari riwayat commit dan milestone menjadi riwayat versi internal. A1 memperoleh entri v0.2.0 dengan rincian perubahan per kategori dan rujukan bukti.

**Bukti.** Perubahan tercatat di [README](README.md) dan CHANGELOG ini. Validasi checkpoint mencakup keselarasan versi, urutan entri, tautan dan anchor, serta kecocokan rujukan dengan konfigurasi npm, PRD, katalog, dan bukti implementasi.

<a name="v0-2-0"></a>

## [v0.2.0] - 2026-11-22

**A1 · Penyempurnaan UI/UX katalog · Selesai.** Iterasi terkontrol A1-0 sampai A1-5 menyempurnakan tampilan dan interaksi A0 dengan katalog serta skenario penelusuran yang sama. Tanggal pada judul berasal dari [laporan A1](docs/a1-evidence/REPORT.md). Implementasi dan bukti A1 tercatat di cabang `development` melalui commit [`dd437e1`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/commit/dd437e16890b0610accacb1db0bf5e99fbbb2a53) bertanggal 26 November 2026 WIB.

### Ditambahkan

- Menambahkan panel **Filter produk** yang dapat dibuka dan ditutup di smartphone. Di A0, formulir lengkap selalu tampil di atas daftar. Dengan panel A1 tertutup, pengguna langsung melihat jumlah hasil dan kartu produk serta tetap dapat melihat dan melepas filter aktif (F-03, AC-07, AC-13).
- Menambahkan diagram perangkat untuk hero beranda dan lima ilustrasi generik untuk kartu Laptop Kerja, Laptop Gaming, SSD, Kabel Daya, dan Dudukan Laptop. Daftar memberi keterangan bahwa gambar mewakili jenis produk.
- Menambahkan `KLIKGALAXY_TEST_PORT` agar server Playwright dapat memakai port lain saat 4173 terpakai. Pemeriksaan asal permintaan mengikuti `baseURL` pengujian.

### Diubah

- Menyatukan palet, tipografi, spasi, dan gaya kontrol antarlayar. Header menggunakan navy dan tombol Search beraksen kuning. Lebar maksimum kontainer desktop bertambah dari 1200 px menjadi 1280 px. Tipografi merek dan ukuran navigasi disesuaikan untuk layar sempit. Gaya fokus dibedakan agar terlihat pada permukaan terang dan gelap.
- Menyusun ulang hero dengan judul, deskripsi, dan kontrol Search yang lebih ringkas. Petunjuk kolom pencarian dipendekkan agar terbaca pada lebar 360 px. Kartu kategori dibedakan melalui warna permukaan dan ikon, dengan nama, jumlah produk, dan tautan subkategori. Informasi harga simulasi dan status promosi ditempatkan setelah kategori (AC-01, AC-05).
- Memadatkan judul, breadcrumb, tautan kembali, dan navigasi subkategori di kedua halaman daftar. Jumlah produk dan ringkasan filter aktif berada di dekat grid, dengan kueri atau kategori asal tetap terlihat (AC-06, AC-10, AC-11).
- Memperjelas hierarki nama, label subkategori, harga, dan metadata pada kartu yang dipakai kedua daftar. Nama panjang membungkus pada lebar sempit dan kartu smartphone menempatkan ilustrasi di samping isi. Kartu menampilkan model bila merek kosong dan model tersedia. Harga tetap memakai penanda **Harga simulasi** (AC-10).
- Menutup panel smartphone setelah filter valid diterapkan dan mengarahkan fokus ke judul hasil. Masukan harga yang keliru menjaga panel terbuka, mengarahkan fokus ke isian terkait, dan mempertahankan draf serta hasil valid terakhir. Validasi rentang dan parameter filter terapan di URL meneruskan perilaku A0 (AC-07–AC-09, AC-12).
- Memperluas skenario Playwright untuk perpindahan fokus ke kategori, pembukaan filter dengan keyboard dan sentuhan, fokus setelah penerapan, serta pemulihan dari rentang harga tidak valid pada kedua jenis daftar.

### Diperbaiki

- Menunjukkan status aktif **Kategori** pada halaman kategori dan subkategori. Tautan menuju kategori di beranda kini memindahkan fokus dan menggulir ke bagian tujuan sehingga tab berikutnya dapat melanjutkan penelusuran kategori (AC-11, AC-12).

### Bukti dan validasi historis

- Laporan A1 mencatat build dan lint lulus, **17/17** tes Vitest lulus, serta **10/10** tes Playwright lulus di Edge Chromium pada port 4197. Pemeriksaan luapan horizontal mencakup lima viewport dari 360 × 800 hingga 1920 × 1080. QA tambahan memeriksa kueri panjang, kategori tak dikenal, pemulihan draf filter, fokus dalam mode forced colors, reflow, dan kontras sampel. [Laporan A1](docs/a1-evidence/REPORT.md).
- QA A1 mencatat gangguan sementara ketika judul hasil kehilangan nama di pohon aksesibilitas selama iterasi. Penyesuaian struktur akhir mempertahankan judul yang dapat dikenali sekaligus menyediakan pengumuman jumlah hasil. Impeccable membantu memeriksa pemenggalan judul, keterbacaan merek, dan susunan kontrol Search. [Catatan QA dan Impeccable](docs/a1-evidence/REPORT.md).
- Untuk kueri `laptop` pada viewport 390 × 844, laporan mencatat awal nama produk pertama bergeser dari sekitar y=748 pada A0 ke y=412 pada A1. Posisi produk tampil sekitar **336 px lebih awal** dan harga pertama terlihat saat panel tertutup. Angka ini mengukur posisi elemen pada layar. [Tangkapan layar A0](docs/a1-evidence/a0/pencarian-smartphone.png) · [Tangkapan layar A1](docs/a1-evidence/a1/pencarian-smartphone.png).
- Audit mencocokkan nama, harga, label simulasi, dan metadata pada 100 kartu dengan katalog. Laporan mencatat hash PRD dan empat berkas dataset sama dengan baseline audit A1-0. Checksum tiga berkas data juga cocok dengan manifest. [Manifest dataset](shared-data/dataset-manifest.json) · [Laporan A1](docs/a1-evidence/REPORT.md).

<a name="v0-1-0"></a>

## [v0.1.0] - 2026-11-22

**A0 · Implementasi awal sekali jalan · Selesai.** Baseline fungsional Eksperimen A mengubah starter menjadi prototipe Product Discovery berbahasa Indonesia. Implementasi awal tercatat pada commit [`8cd468c`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/commit/8cd468c68b061cfb898102488b0f8471b41a8e15).

### Ditambahkan

- Menyediakan layout React bersama untuk header, navigasi, konten, dan footer. React Router menghubungkan beranda `/`, hasil pencarian `/cari`, serta daftar induk dan subkategori melalui `/kategori/:categoryId/:subcategoryId?`. Rute yang tidak dikenal mengarah kembali ke beranda.
- Memuat produk dan taksonomi dari JSON beku di sisi klien. Beranda menyediakan Search dan navigasi kategori sebagai dua jalur independen. Tiga kartu kategori induk menampilkan jumlah produk dan tautan langsung ke subkategori. Informasi harga simulasi dan status promosi ditempatkan setelah jalur penelusuran (F-01, F-02, AC-01, AC-05).
- Menjalankan pencarian melalui tombol **Cari** atau Enter. Formulir merapikan spasi, menolak kueri kosong dengan petunjuk koreksi, dan menyimpan kata kunci sebagai parameter `q`. Halaman hasil menampilkan kueri, jumlah hasil, dan formulir pencarian ulang. Pada hasil kosong, tindakan **Ubah kata kunci** mengembalikan fokus ke kolom Search (F-01, AC-02, AC-03).
- Mengindeks nama, model, merek, label taksonomi, jenis produk, dan alias. Pencarian menormalkan kapitalisasi, diakritik, serta tanda baca, lalu memprioritaskan kecocokan nama atau model secara persis. Pengenalan jenis membantu membatasi hasil `laptop` pada produk laptop (AC-02).
- Menampilkan daftar berdasarkan relasi kategori dan subkategori. Daftar induk mencakup produk turunannya. Breadcrumb mengarah ke kategori induk, sementara navigasi subkategori menyediakan alternatif dalam kelompok yang sama. Kategori tidak dikenal menyediakan tautan kembali ke bagian kategori di beranda (F-02, AC-04, AC-11).
- Menggunakan satu komponen kartu untuk hasil pencarian dan daftar kategori. Kartu menampilkan nama, label jenis atau subkategori, merek dan model yang tersedia, harga rupiah dengan label **Harga simulasi**, serta ikon generik per jenis. Laptop Kerja dan Laptop Gaming memakai ikon laptop yang sama pada A0 (AC-10).
- Menambahkan filter harga minimum, harga maksimum, dan merek pada daftar yang memiliki produk. Batas harga inklusif dapat dikosongkan. Opsi merek berasal dari daftar dasar. Filter dapat digabung dan tersimpan sebagai `min`, `max` dan `brand` di URL dengan konteks kueri atau kategori tetap tersedia (F-03, AC-06).
- Menampilkan filter aktif yang dapat dilepas satu per satu atau sekaligus. Kombinasi tanpa kecocokan menyediakan pesan dan tindakan pemulihan dalam konteks daftar yang sama. Masukan nonnumerik atau rentang terbalik memunculkan petunjuk koreksi dan mempertahankan hasil valid terakhir (AC-07–AC-09).
- Menambahkan tautan lompat ke konten, label formulir, indikator fokus, pengumuman jumlah hasil, dan pengelolaan fokus menuju judul halaman atau hasil. Tata letak beranda, grid, dan formulir menyesuaikan lebar desktop serta smartphone (AC-12, AC-13).
- Menambahkan tes Vitest untuk relevansi pencarian, integritas katalog, batas harga, dan kombinasi filter. Playwright menguji Enter dan tombol pencarian, pemulihan kueri kosong dan tanpa hasil, navigasi kategori, serta siklus filter pada kedua jenis daftar. Konfigurasi menyiapkan viewport 1440 × 900 dan 390 × 844. Commit menyimpan tangkapan layar pengujian.

### Diubah

- Mengganti layar dan gaya starter dengan identitas KlikGalaxy, favicon, bahasa dokumen Indonesia, deskripsi HTML, dan judul halaman sesuai konteks penelusuran.
- Menambahkan skrip npm `typecheck`, `test`, dan `test:e2e` serta menyesuaikan konfigurasi TypeScript untuk berkas tooling dan E2E.

**Bukti dan validasi historis.** Audit A1-0 mencatat build lokal dan **17/17** tes Vitest lulus pada A0. Port 4173 sedang terpakai saat audit baseline. Rangkaian Playwright penuh pertama yang lulus pada port alternatif dicatat pada A1-1. [Laporan dan galeri pembanding](docs/a1-evidence/REPORT.md).

<a name="v0-0-1"></a>

## [v0.0.1] - 2026-11-22

**Inisialisasi proyek · Selesai.** Checkpoint ini menyediakan starter dan masukan eksperimen untuk A0. Rujukan historisnya adalah commit [`685320a`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/commit/685320a9c4efa4004eb99929416eb02e61539b52) pada cabang `main`.

### Ditambahkan

- Menyiapkan layar starter, entry point React, template HTML, aset awal, serta konfigurasi Vite, plugin React dan Tailwind CSS, TypeScript, dan ESLint.
- Mendeklarasikan React, React Router, serta Lucide React sebagai dependensi runtime. Dependensi pengembangan mencakup Vitest dan Playwright. Lockfile mencatat resolusi paket. Skrip awal mencakup `dev`, `build`, `lint`, dan `preview`.
- Menyertakan PRD v1.2 sebagai dokumen kebutuhan beranda, pencarian, daftar kategori, dan penyaringan. [PRD v1.2](docs/PRD.md).
- Menyertakan dataset beku v1.0.0 dengan 100 produk ber-ID unik, 31 merek, 3 kategori induk, dan 5 subkategori. Taksonomi, provenance, dan manifest menyediakan relasi katalog, jejak sumber, serta checksum untuk masukan A0 dan A1. [Manifest dataset](shared-data/dataset-manifest.json) · [Provenance](shared-data/data-provenance.csv).

**Bukti.** Diff commit inisialisasi memuat starter, konfigurasi, manifest npm, lockfile, PRD, dan empat berkas dataset.

## Riwayat Deployment

| Tanggal | Lingkungan | Cabang dan commit | Versi aplikasi | Pemicu, status, dan rekaman |
| --- | --- | --- | --- | --- |
| 27 November 2026 | Production | `main` · `685320a` | Belum dirilis | Deployment manual dari sumber Git untuk validasi infrastruktur (`INITIAL_INFRASTRUCTURE`). React Starter berstatus `READY`. [Rekaman deployment](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-a/EqeCCEwXco4padN2o515RBqt7tHV). |
| 27 November 2026 | Preview | `development` · `9fc459f` | `0.3.0` | Preview otomatis dari integrasi GitHub Vercel, berstatus `READY` dengan status commit GitHub `success`. [Rekaman deployment](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-a/F1dL1aRbgHNjQsQgh37nr64WS7GK). |

Vercel menyimpan riwayat operasional setiap deployment. Bagian ini mencatat peristiwa yang penting bagi proyek, termasuk verifikasi kandidat yang signifikan, rilis Production, dan rollback. Rebuild atau Preview otomatis dari perubahan dokumentasi pada checkpoint yang sama tidak memerlukan entri baru.

## Kebijakan versi pengembangan

KlikGalaxy memakai `MAJOR.MINOR.PATCH` sebagai kebijakan versi internal yang terinspirasi [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html). Prototipe saat ini berjalan tanpa kontrak API publik formal.

| Komponen | Aturan |
| --- | --- |
| MAJOR | `0` menandai pengembangan eksperimental. `1.0.0` dapat ditetapkan setelah baseline stabil disepakati. |
| MINOR | Naik untuk fitur yang bermakna, perubahan UI/UX atau responsivitas yang substansial, dan iterasi besar dalam cakupan PRD. Setel ulang PATCH ke nol. |
| PATCH | Naik untuk perbaikan bug, penyempurnaan UI/UX kecil, koreksi aksesibilitas, pemeliharaan teknis, atau dokumentasi yang dicatat sebagai checkpoint mandiri. |
| Tanpa kenaikan | Deployment ulang, persiapan hosting, penyempurnaan dokumentasi, dan verifikasi yang masih terkait dengan checkpoint yang sama. |

Development dan Production memakai satu urutan versi aplikasi. Checkpoint yang selesai dapat diberi versi secara retrospektif sebelum publikasi, deployment, atau pemberian tag. Versi pengembangan antara dua rilis Production tetap tercatat walaupun tidak semuanya dipublikasikan. A0 dan A1 tetap mengidentifikasi milestone eksperimen. Tahap A1-0 hingga A1-5 tercakup dalam v0.2.0. **Unreleased** hanya menampung perubahan yang belum masuk checkpoint internal.

Versi aplikasi mengidentifikasi checkpoint. Milestone menandai tahap fungsional, SHA mengidentifikasi revisi sumber, dan ID deployment mengidentifikasi satu deployment. Beberapa revisi pemeliharaan dan deployment dapat memakai versi yang sama. SHA commit menyediakan jejak perubahan untuk pemeliharaan tanpa checkpoint baru.

Versi Production mengikuti versi sumber yang berhasil diterapkan dari `main`. Catat versi sebagai dipublikasikan setelah memverifikasi keberhasilan deployment, SHA dan versi sumber, penetapan domain stabil, serta pemeriksaan fungsi hosted yang relevan. Publikasi pertama menggunakan versi checkpoint terpilih. Penetapan `1.0.0` membutuhkan keputusan tersendiri untuk baseline stabil. Rollback memulihkan versi deployment yang kembali melayani domain Production, sementara riwayat pengembangan tetap tercatat.

Checkpoint A3 **0.4.0** pada 12 Desember 2026 telah diterima secara visual oleh pemilik, yang mengotorisasi alur commit, push, PR, dan merge dengan syarat gerbang wajib lulus. Versi pada `package.json` dan kedua bidang versi akar `package-lock.json` tersinkron; status publikasi Production mengikuti hasil verifikasi hosted pada eksekusi rilis. PRD berada pada versi **1.2**, dataset beku **1.0.0**, dan paket aset A2 **1.0.0**. [Ringkasan status versi di README](README.md#milestone-dan-status-versi).
