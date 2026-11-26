# KlikGalaxy — Laporan iterasi A1

**Eksperimen A · PRD v1.2 · 22 November 2026**

Ketiga alur Product Discovery diverifikasi pada desktop 1440 × 900 dan smartphone 390 × 844 melalui Edge berbasis Chromium. Pada pencarian `laptop` di smartphone, awal nama produk pertama berpindah dari y≈748 pada A0 ke y≈412 pada A1, sekitar 336 px lebih awal pada viewport yang sama. Nama lengkap dan harga produk pertama terlihat dengan panel filter tertutup.

## A1-0 — Audit baseline dan arah desain

**Status:** Selesai. Pemeriksaan aplikasi bersifat baca-saja.

Repository memiliki router React untuk beranda, `/cari`, serta `/kategori/:categoryId/:subcategoryId?`. Kedua daftar sudah memakai komponen kartu, filter, dan status bersama. Filter disimpan di URL dan pencarian mengutamakan kecocokan jenis atau identitas produk. Implementasi memakai React 19.3.1, Vite 8.3.8, TypeScript 6.0.3, Tailwind 4.3.5, React Router 8.5.2, dan Lucide React 1.77.0. Baseline dibangun dan dijalankan secara lokal. Vitest baseline lulus 17 tes. Rangkaian Playwright baseline memakai port 4173 yang sudah terpakai, sehingga bukti A0 yang baru direkam dengan Edge terhadap port 4197. Rangkaian penuh Playwright pertama yang lulus pada port ini adalah checkpoint A1-1.

| Hipotesis A0 | Temuan dari kode dan tampilan |
| --- | --- |
| G-01, G-02 | Search dan kategori sudah tampak pada desktop. Visual hero berupa ikon generik melayang, sehingga peran hero sebagai etalase katalog masih lemah. |
| G-03, G-08 | Kartu sudah memakai nama, kategori, merek, model jika tersedia, serta harga simulasi. Ukuran hierarki harga dan metadata terlalu dekat dengan nama produk. |
| G-04 | Satu ikon laptop mewakili Laptop Kerja dan Laptop Gaming. Manifest menunjukkan 0 aset foto yang dapat dipakai. |
| G-05 | Form filter lengkap berada di atas daftar smartphone. Di 390 × 844, nama produk pertama untuk `laptop` mulai sekitar y=748 dan harganya berada di bawah viewport. |
| G-06 | Header memiliki jalur Beranda dan Kategori. Jalur Kategori belum diberi penanda aktif di halaman kategori. Tautan lompat kategori menggulir tanpa memindahkan fokus ke bagian kategori. |
| G-07 | Panel judul daftar dan jarak antarelemen menambah ruang sebelum grid. Nama produk pertama pada Search desktop mulai sekitar y=592. |
| G-09 | Promosi yang belum tersedia memakai panel berikon dan memiliki bobot visual setara dengan informasi harga simulasi. |
| G-10, G-11 | Pemeriksaan awal mengonfirmasi keterbatasan visibilitas hasil dan nama produk panjang. Keyboard, keadaan kosong, validasi harga, dan 12 produk tanpa model diperiksa lebih lanjut selama implementasi dan QA. |

**Arah desain.** Header navy dan tombol Search kuning mempertahankan identitas KlikGalaxy. Hero memakai diagram perangkat generik, sementara ketiga kategori memakai warna permukaan, label, dan jumlah yang membantu pemindaian. Daftar menggunakan ruang yang lebih rapat, kartu berharga sejajar dalam satu baris, dan pengalaman smartphone dengan hasil tampil sebelum pengguna membuka formulir filter. Ilustrasi bersifat generik per jenis. Beranda mengutamakan Search dan kategori sehingga pratinjau produk opsional ditiadakan. Kartu menampilkan merek dan model yang tersedia, tanpa menambah rincian dari tebakan judul atau memasukkan spesifikasi panjang ke kartu.

## A1-1 hingga A1-5 — Perubahan dan pemeriksaan

| Tahap | Perubahan | Verifikasi checkpoint |
| --- | --- | --- |
| A1-1 · Selesai | `App.tsx` dan `index.css` menyatukan warna, tipografi, lebar kontainer, kontrol, fokus, dan status navigasi. Konfigurasi Playwright menerima port alternatif dengan default 4173. | 10 tes Playwright lulus. Render dan smoke test desktop serta smartphone memeriksa navigasi, Search, konteks hasil, dan overflow. |
| A1-2 · Selesai | `HomePage.tsx`, `index.css`, dan `public/catalog-blueprint.svg` menata hero, akses Search, kartu induk dan tautan subkategori. Promosi dan penanda harga simulasi tampil sebagai informasi sekunder. | Typecheck dan 10 tes Playwright lulus. Tangkapan layar desktop dan smartphone diperiksa. |
| A1-3 · Selesai | `ProductCard.tsx`, `ProductIllustration.tsx`, `ListingPage.tsx`, dan `index.css` memperjelas judul, breadcrumb, jumlah hasil, status filter serta harga. Lima tampilan ilustrasi mencakup Laptop Kerja, Laptop Gaming, SSD, Kabel Daya, dan Dudukan Laptop. | Typecheck, 17 tes Vitest, dan 10 tes Playwright lulus. Search dan kategori mempertahankan konteks serta nama dan harga produk. |
| A1-4 · Selesai | `ListingPage.tsx`, `FilterPanel.tsx`, dan `index.css` menambahkan panel filter lipat di smartphone. Filter aktif tetap tampil ketika panel tertutup. Penerapan valid menutup panel dan memindahkan fokus ke hasil. Input tidak valid mempertahankan keadaan sebelumnya. `App.tsx` mengarahkan fokus ke bagian kategori dan `e2e/discovery.e2e.ts` menguji fokus, keyboard, dan tap. | Pemeriksaan awal mendapati teks status membuat judul hasil tak bernama di pohon aksesibilitas. Setelah struktur status diperbaiki, seluruh 10 tes Playwright lulus. Typecheck dan lint lulus. |
| A1-5 · Selesai | Tipografi merek mobile, penggalan judul produk, dan kontrol Search di hero disempurnakan berdasarkan hasil render. Petunjuk di `SearchForm.tsx` diringkas agar utuh di lebar 360 px. Daftar menyatakan visual kartu sebagai ilustrasi jenis produk. | Build, 17 tes Vitest, 10 tes Playwright, lint, audit tambahan, serta detektor Impeccable final selesai. |

## Pemeriksaan akhir

- `npm run build` lulus, termasuk `tsc -b`. `npm test` lulus 17/17. `npm run lint` selesai tanpa kesalahan.
- `npm run test:e2e` dengan `KLIKGALAXY_TEST_PORT=4197` dan `KLIKGALAXY_BROWSER=msedge` lulus 10/10, masing-masing lima skenario di desktop dan smartphone. Cakupan termasuk pencarian Enter/tombol, kecocokan model, pemulihan kueri kosong, navigasi induk–subkategori, dan filter pada kedua daftar.
- Playwright memeriksa empat keadaan halaman di viewport 360 × 800, 390 × 844, 768 × 1024, 1440 × 900, dan 1920 × 1080. Semua pemeriksaan lebar scroll lulus. Tidak ada kesalahan runtime pada pemeriksaan tersebut.
- Perbandingan browser atas lima subkategori mencocokkan nama, harga, label harga simulasi, serta metadata yang ditampilkan pada seluruh 100 kartu. Pemeriksaan tambahan mencakup kueri panjang, kategori tak dikenal, draft filter yang dipertahankan saat panel dibuka ulang, fokus pada emulasi forced colors, serta reflow 720 px dan zoom CSS 200%. Kontrol utama yang diukur di smartphone mencapai minimal 44 × 44 px. Pasangan kontras yang disampel lulus target 4,5:1 untuk teks dan 3:1 untuk batas kontrol serta indikator fokus.
- Dataset tetap 100 ID produk unik, 31 merek, tiga kategori dan lima subkategori. Distribusinya 27 Laptop Kerja, 24 Laptop Gaming, 26 SSD, 20 Kabel Daya, dan tiga Dudukan Laptop. SHA-256 PRD dan keempat berkas dataset sama dengan hasil pemeriksaan A1-0. Berkas produk, kategori dan provenance juga cocok dengan hash dalam manifest.

## Penggunaan Impeccable

Impeccable skill **4.10.0**, engine lokal **0.1.27**. Kemampuan yang diterapkan dari panduan terpasang sepanjang pekerjaan ialah **critique, shape, layout, typeset, colorize, adapt, harden, audit, dan polish**. Critique dan audit dilakukan langsung menggunakan rubrik, inspeksi visual, dan pemeriksaan teknis, tanpa sesi persetujuan terpisah. Playwright mengambil tangkapan layar dan menjalankan interaksi browser. Perintah Impeccable yang dijalankan adalah `context`, bantuan CLI, dan `detect --json` pada sumber serta URL lokal. Pemindaian awal menandai pemakaian Inter. Pemindaian render sebelum polish menemukan pemenggalan judul, teks merek kecil pada smartphone, dan kontrol Search yang terlihat bertumpuk. Pemindaian ulang atas sumber dan ketiga halaman di 1440 × 900 serta 390 × 844 selesai dengan kode 0 dan hasil kosong. Frontend Design melengkapi arahan visual.

## Observasi penerimaan PRD v1.2

| Kriteria | Bukti pada prototipe A1 |
| --- | --- |
| AC-01 | Search dan kategori dapat dimulai secara independen dari beranda. |
| AC-02 | Tombol dan Enter memberi 51 hasil yang sama untuk `laptop`, tanpa memasukkan Dudukan Laptop. Model `AL14-44P-R1XH` mengembalikan satu kecocokan. |
| AC-03 | Kueri tak cocok menampilkan konteks dan menyediakan cara mencari ulang. |
| AC-04 | Tiga induk dan lima subkategori menggunakan relasi katalog. Laptop Gaming menampilkan 24 produk dan induk Laptop menampilkan 51. |
| AC-05 | Search dan kategori tampak pada viewport desktop awal, disusul informasi simulasi dan promosi. |
| AC-06 | Harga Rp 10.000.000–Rp 10.499.000 dan merek Acer menghasilkan satu laptop di setiap konteks yang diuji. |
| AC-07 | Menghapus batas maksimum saja mempertahankan batas minimum dan merek. Menghapus seluruh filter memulihkan daftar dasar. |
| AC-08 | Kombinasi valid yang kosong menampilkan penyebab dan tindakan pemulihan dalam konteks yang sama. |
| AC-09 | Rentang terbalik ditolak, pesan koreksi tampil, dan hasil valid terakhir tetap tersedia. |
| AC-10 | Kedua daftar berbagi kartu, filter, dan pola pemulihan. Kartu memuat data yang sesuai katalog dan penanda harga simulasi. |
| AC-11 | Kontrol kembali menunjukkan tujuannya. Navigasi induk–subkategori dan riwayat browser mempertahankan konteks yang diuji. |
| AC-12 | Pengujian keyboard mencakup Search, navigasi kategori, kontrol utama filter, dan fokus hasil. Status aktif ditandai dengan teks atau bentuk selain warna. |
| AC-13 | F-01, F-02, dan F-03 lulus di desktop serta smartphone yang diuji, termasuk pemulihan daftar kosong pada kedua konteks. |

## Bukti perbandingan A0 dan A1

| Tampilan | A0 desktop | A1 desktop | A0 smartphone | A1 smartphone |
| --- | --- | --- | --- | --- |
| Beranda | [A0](a0/beranda-desktop.png) | [A1](a1/beranda-desktop.png) | [A0](a0/beranda-smartphone.png) | [A1](a1/beranda-smartphone.png) |
| Pencarian `laptop` | [A0](a0/pencarian-desktop.png) | [A1](a1/pencarian-desktop.png) | [A0](a0/pencarian-smartphone.png) | [A1](a1/pencarian-smartphone.png) |
| Kategori Laptop Gaming | [A0](a0/kategori-desktop.png) | [A1](a1/kategori-desktop.png) | [A0](a0/kategori-smartphone.png) | [A1](a1/kategori-smartphone.png) |
| Pencarian terfilter | [A0](a0/pencarian-terfilter-desktop.png) | [A1](a1/pencarian-terfilter-desktop.png) | [A0](a0/pencarian-terfilter-smartphone.png) | [A1](a1/pencarian-terfilter-smartphone.png) |

A0 beranda, pencarian, dan kategori direkam dari aplikasi sebelum perubahan. Bukti A0 pencarian terfilter berasal dari salinan tangkapan layar Playwright yang sudah ada dan menggunakan tinggi halaman penuh. A1 menggunakan tinggi viewport. [Validasi rentang harga di smartphone](a1/filter-invalid-smartphone.png).

## Keterbatasan dan rangkuman penelitian

Kartu memakai diagram jenis produk karena katalog beku tidak menyertakan foto dengan izin penggunaan yang terverifikasi. Tipografi layar yang direkam memakai Bahnschrift dari Windows dengan fallback Segoe UI dan sans-serif sistem. Verifikasi browser memakai Chromium di Edge, termasuk emulasi smartphone. Safari, Firefox, perangkat fisik, dan pembaca layar aktual belum diuji. Catatan aksesibilitas terbatas pada pemeriksaan yang disebutkan di atas.

A1 mengubah presentasi dan prioritas interaksi pada beranda dan kedua daftar. Perbandingan A0/A1 menggunakan katalog dan skenario penelusuran yang sama. Perubahan posisi hasil pada smartphone merupakan observasi tata letak. Waktu tugas, kemudahan, dan preferensi pengguna masih memerlukan pengujian peserta.
