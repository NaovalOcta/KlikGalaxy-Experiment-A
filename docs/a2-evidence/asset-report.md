# Aset visual KlikGalaxy A2

Paket aset **1.0.0** melengkapi dataset beku **1.0.0**. Produk, taksonomi, harga, dan jejak sumber tetap mengacu pada [dataset](../../shared-data/dataset-manifest.json). Paket ini mencatat 26 aset baru dan 100 hasil pemetaan lokal. Ukuran total 21 WebP adalah 719.906 byte.

| Cakupan | Jumlah | Dasar |
| --- | ---: | --- |
| Produk dibaca dan dipetakan | 100 | ID unik dari katalog beku |
| Foto resmi terverifikasi dan dipakai | 0 | Dataset hanya menyimpan referensi sumber |
| Produk dengan render sintetis kontekstual sebagai gambar utama | 66 | Kelas laptop, bentuk SSD, konteks kabel atau jenis dudukan yang didukung |
| Produk dengan ilustrasi raster generik berdasarkan jenis | 29 | Laptop, laptop gaming, dan kabel dengan bentuk atau konektor spesifik yang tidak divisualkan |
| Produk dengan SVG subkategori sebagai gambar utama | 5 | Dua Flow Z13, dua SSD dengan konteks bentuk/pendingin yang kurang sesuai untuk gambar yang tersedia, dan satu dudukan pendingin |
| Produk tanpa hasil pemetaan | 0 | Semua ID mempunyai gambar utama dan fallback |
| Aset visual produk | 13 WebP | Digunakan sebagai gambar utama untuk 95 produk |
| Arketipe gambar utama | 16 | 13 WebP produk dan tiga SVG yang dipakai sebagai gambar utama |
| Kategori induk bergambar | 3 WebP | Laptop, Komponen PC, Aksesori |
| Subkategori dengan fallback | 5 SVG | Satu skema per subkategori |
| Rekaman kampanye dan karya kampanye | 5 rekaman, 5 WebP | Tiga awal dan dua pada panel Inspirasi lainnya |

## Klasifikasi dan pemilihan

- Audit per ID mencatat nama dan model dari katalog, kategori, jenis, dasar arketipe, ciri yang dapat dipakai, ciri yang dibiarkan terbuka, dan status pemetaan. Pembedaan SSD M.2/2,5 inci dan kabel USB A/C mengikuti spesifikasi beku. Pengelompokan laptop menggunakan subkategori serta kelas atau keluarga yang ditunjukkan katalog. Pengelompokan dudukan menggunakan ciri lipat atau satu lengan bila tersimpan. [Audit 100 produk](product-visual-audit.csv).
- Komposisi atau perbedaan warna gambar adalah pilihan ilustrasi. Ukuran, sasis, letak port, susunan tombol, detail warna varian dan bentuk fisik setiap SKU belum diverifikasi. Untuk kasus yang tidak cocok dengan render, skema subkategori menjaga kategori tetap terbaca.
- Rak memilih empat merek berbeda per subkategori dalam urutan dataset, melewati judul dengan teks promosi atau cashback dan produk dengan SVG sebagai gambar utama. Kampanye memanfaatkan rute katalog dan memberi konteks eksplorasi. [Koleksi beranda](../../supplemental-data/homepage-collections.json) · [Rekaman kampanye](../../supplemental-data/simulated-promotions.json).

## Produksi dan tinjauan

ImageGen bawaan menghasilkan satu pilot laptop kerja, satu komposisi lanskap untuk kampanye utama, dan lima atlas kuadran. Pilot dipindahkan ke workspace, dikompresi dari 1254 × 1254 ke 720 × 720, ditinjau, dan didekode Chromium. Untuk set lain, Pillow memotong kuadran atau memangkas margin alfa, lalu mengenkode WebP. Visual dudukan tray berporos pada lembar kabel tidak dipakai karena bentuknya tidak cukup cocok dengan dudukan berpendingin yang ada di katalog.

| Grup visual yang dicoba | Spesifikasi yang digunakan |
| --- | --- |
| Pilot | Laptop kerja generik ringkas, tampilan biru abstrak, sudut tiga perempat, studio abu muda tanpa merek atau teks. |
| Laptop | Empat studi foto studio dalam atlas 2 × 2, laptop kerja perak biasa, laptop kerja ringkas dengan layar teal, gaming gelap dengan layar biru-jingga, dan gaming kelas besar dengan layar jingga. |
| Perangkat | Atlas 2 × 2 dengan modul SSD M.2, SSD SATA 2,5 inci, gulungan kabel dengan ujung netral, dan dudukan aluminium lipat. |
| Kabel | Atlas 2 × 2 berisi kabel USB-C ke USB-C, USB-A ke USB-C, kabel AC dengan konektor tersembunyi, serta tray adjustable yang tidak digunakan. |
| Kategori dan kampanye gaming | Atlas terisolasi berisi pasangan notebook, pasangan SSD, dudukan dengan kabel daya, dan laptop gaming mandiri. |
| Tambahan | Atlas terisolasi berisi modul SSD dengan dan tanpa pendingin, dudukan dengan kabel, tray berlengan tunggal, dan laptop kerja untuk kampanye belajar. |
| Kampanye utama | Satu laptop kerja terbuka tanpa merek, layar gelombang kobalt dengan cahaya studio biru, objek lengkap di atas alfa. |
| Fallback | Lima skema SVG orisinal dengan siluet jenis produk. SVG SSD menyederhanakan bentuk, SVG kabel tidak menunjukkan standar konektor. |

[Lembar kontak raster](asset-previews/contact-sheet.webp) · [Lembar kontak SVG](asset-previews/fallbacks.png) · [Manifest aset](../../supplemental-data/asset-manifest.json) · [Inventaris CSV](asset-inventory.csv) · [Pemetaan produk](../../supplemental-data/product-visuals.json) · [Pemetaan kategori](../../supplemental-data/category-visuals.json).

## Verifikasi

Vitest memeriksa bahwa lokasi relatif hanya menunjuk ke berkas lokal, ukuran dan SHA-256 cocok, hash antar-aset unik, setiap ID katalog terpetakan, tipe visual sesuai subkategori, dan tujuan kampanye valid. Chromium mendekode 26 aset serta mencocokkan dimensi aktualnya dengan manifest. Dua tes Playwright memaksa gambar utama gagal, memeriksa SVG fallback yang sesuai, lalu memaksa fallback gagal dan memeriksa pesan akhir tanpa percobaan ulang. [Hasil Chromium](validation/browser.json).
