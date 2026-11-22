# KlikGalaxy — Homepage Product Discovery UX Redesign

**Versi** — 1.2  
**Status** — Revised Draft  
**Tanggal** — 21 November 2026  
**Document owner** — Naoval Ramadian Octaviansyah

## 1. Product Overview & Problem

KlikGalaxy adalah website e-commerce Galaxy Solusindo (Gasol) untuk menemukan informasi, memilih, dan membeli produk komputer serta perangkat IT. Proyek ini berfokus pada *Product Discovery* yang dimulai dari homepage. Search melayani pencarian langsung dengan kata kunci ketika pengguna sudah mengetahui produk atau jenisnya. Navigasi kategori melayani eksplorasi kelompok produk dan perbandingan alternatif. Pengguna dapat memilih salah satu jalur sesuai tujuannya.

**Masalah utama.** Lemahnya hierarki visual dan prioritas informasi pada homepage KlikGalaxy sehingga pengguna membutuhkan usaha tambahan untuk mengenali jalur pencarian dan menelusuri produk.

**Observasi awal (Worksheet 01).** Audit homepage memprioritaskan lemahnya hierarki dan prioritas informasi, diikuti Search yang kurang menonjol serta daftar kategori yang panjang dan sulit dipindai. Audit juga mencatat dominasi banner promosi dan rendahnya keterlihatan akses Shopping Cart. Promosi relevan karena bersaing dengan jalur penelusuran. Shopping Cart tercatat sebagai temuan pada homepage dengan batas cakupan pada §5.

**Problem Statement (Worksheet 02).** Pengguna yang sedang mencari dan membandingkan produk komputer secara online membutuhkan penyajian informasi dan navigasi yang memiliki prioritas jelas pada halaman beranda KlikGalaxy karena hierarki visual yang kurang jelas membuat pengguna harus melakukan pemindaian berulang untuk menemukan informasi dan jalur penelusuran produk yang relevan.

**Design Challenge terpilih (Worksheet 02).** Bagaimana memperjelas hierarki dan prioritas informasi pada halaman beranda KlikGalaxy agar pengguna dapat lebih cepat mengenali informasi dan jalur utama untuk menelusuri produk?

**Metode dan pengalaman yang dilaporkan (Worksheet 04–05).** Riset menelaah cara pengguna mengenali jalur awal, memilih cara pencarian, dan menelusuri kategori. Melalui *Task-Based Questionnaire* di Google Forms, responden yang lolos penyaringan mencoba skenario pencarian dari homepage tanpa arahan untuk memilih fitur tertentu, lalu menjelaskan langkah dan pengalamannya. Bukti berasal dari jawaban 10 responden (U1–U10) setelah mencoba website eksisting, dengan verifikasi langkah melalui jawaban mereka sendiri.

- U1 dan U6 memakai Search untuk produk tertentu. U4 dan U8 memilih kategori untuk melihat alternatif. Manfaat kedua jalur didukung oleh tujuan yang dilaporkan. Pilihan kategori saja tidak menunjukkan hambatan dalam menemukan Search.
- U5 baru melihat Search setelah memeriksa homepage secara menyeluruh. U6 menemukannya setelah menggulir melewati banner. U10 melihat kategori lebih dahulu dan menilai Search kurang menonjol. U5, U6, U9, dan U10 juga melaporkan kendala terkait panjang, kepadatan, penataan, atau penamaan kategori. U9 mengkritik banyaknya elemen pada bagian awal, dan U10 menilai hierarki visual kurang jelas.
- U4 membahas keterbatasan penyaringan menurut jenis atau spesifikasi, U5 meminta filter, dan U8 meminta rentang harga. U8 juga melaporkan bahwa pencarian laptop turut menampilkan kabel laptop, yang mendasari kebutuhan relevansi hasil terhadap maksud kueri. U3 melaporkan kesulitan mengakses tampilan melalui smartphone.

**Sintesis perjalanan pengguna (Worksheet 07).** Pada tahap *Before*, pengguna memasuki website dengan kebutuhan, anggaran, dan tingkat kepastian produk yang berbeda. *Moment of Truth* berada pada tahap *During*, saat pengguna pertama kali mengenali dan menentukan jalur dari homepage. Pada tahap *After*, pengguna memeriksa hasil dan mempersempit alternatif. Karena itu, redesign memprioritaskan Search dan kategori di homepage, lalu menjaga konteks dan relevansi pada kedua daftar produk. Temuan kuesioner berlaku untuk pengalaman yang dilaporkan responden. Efektivitas redesign masih memerlukan pengujian prototipe.

## 2. Target Persona & User Needs

**Target pengguna (Worksheet 03).** Pengguna yang mencari dan membandingkan produk komputer atau perangkat IT secara online untuk menemukan produk yang sesuai kebutuhan dan anggaran. Aktivitas utamanya meliputi membuka homepage, memindai informasi, memilih Search atau kategori, dan memeriksa pilihan yang relevan. Definisi ini menggunakan tujuan dan aktivitas. Dugaan awal tentang prioritas informasi, penggunaan Search, struktur kategori, dan distraksi promosi diperlakukan sebagai hipotesis yang ditelaah melalui Worksheet 04–05.

**Raka (Worksheet 06).** Persona sintesis dari jawaban kuesioner Worksheet 05. Usia dan pekerjaan tidak diketahui.

| Aspek | Karakteristik |
| --- | --- |
| Goals | Menemukan produk yang sesuai kebutuhan dan anggaran. Membandingkan alternatif berdasarkan jenis, merek, spesifikasi, dan harga. |
| Behaviors | Menggunakan Search ketika sudah memiliki nama atau jenis produk. Menelusuri kategori dan subkategori ketika ingin melihat pilihan. Sebagian responden melaporkan *sorting* untuk mengurutkan daftar berdasarkan harga atau kebaruan. |
| Pain points | Search kurang menonjol, kategori padat atau sulit diprediksi, dan informasi homepage bersaing mendapatkan perhatian. |
| Needs | Akses Search dan kategori yang dapat dibedakan, penyajian kategori yang terstruktur, serta cara membatasi alternatif sesuai anggaran atau spesifikasi. |

*Sorting* adalah perilaku pengurutan yang dilaporkan responden. Kebutuhan *filtering* dalam Worksheet 08 dirumuskan sebagai kemampuan membatasi isi daftar berdasarkan kriteria.

| Dasar Worksheet 08 | User Need |
| --- | --- |
| RI-01 — Perbedaan tujuan pencarian | Pengguna membutuhkan pilihan jalur penelusuran agar dapat mencari produk tertentu atau mengeksplorasi alternatif sesuai tujuannya. |
| RI-02 — Keterlihatan Search | Pengguna yang memiliki kata kunci membutuhkan Search yang mudah ditemukan agar dapat memulai pencarian langsung. |
| RI-03 — Struktur navigasi kategori | Pengguna yang ingin mengeksplorasi membutuhkan kategori dan subkategori yang terstruktur dan mudah dipahami agar dapat menemukan kelompok produk yang relevan tanpa memeriksa seluruh daftar satu per satu. |
| RI-04 — Hierarki dan prioritas informasi | Pengguna yang baru membuka homepage membutuhkan prioritas informasi yang jelas agar dapat mengenali fungsi utama dan menentukan langkah penelusuran dengan sedikit distraksi. |
| RI-05 — Penyempitan alternatif | Pengguna membutuhkan cara membatasi pilihan menurut harga dan karakteristik produk agar dapat berfokus pada alternatif sesuai kebutuhan dan anggaran. |

## 3. Goals & Success Metrics

**Tujuan utama.** Memperjelas hierarki dan prioritas informasi homepage agar pengguna dapat mengenali, memilih, dan menggunakan jalur penelusuran yang sesuai dengan tujuannya.

| ID  | Tujuan pendukung | Dasar dan requirement |
| --- | --- | --- |
| G-01 | Memudahkan pengguna membedakan dua jalur serta menggunakan Search untuk memperoleh hasil yang relevan dengan kata kunci. | RI-01, RI-02 · FR-001, FR-002, FR-004 |
| G-02 | Memudahkan pengguna menemukan kelompok produk melalui label, pengelompokan, dan konteks kategori yang jelas. | RI-03 · FR-003 |
| G-03 | Menjadikan Search dan kategori prioritas visual homepage agar pengguna dapat menentukan langkah awal meski promosi dan informasi pendukung tersedia. | RI-04 · FR-004 |
| G-04 | Membantu pengguna mempersempit alternatif menurut anggaran atau atribut dan melanjutkan penelusuran ketika hasil filter habis. | RI-05 · FR-005 |

Success Metrics berikut mengukur pengalaman peserta saat menggunakan prototipe. Acceptance Criteria pada §6 memeriksa perilaku produk yang harus tersedia. Baseline kuantitatif yang sebanding belum tersedia.

| Indikator | Ukuran dalam pengujian prototipe | Target |
| --- | --- | --- |
| Pengenalan jalur (G-01, G-03) | Proporsi peserta yang dapat mengenali Search dan kategori serta menjelaskan fungsi masing-masing tanpa arahan. Tafsirkan pilihan awal berdasarkan tujuan tugas. | Belum ditetapkan — memerlukan pengujian |
| Keberhasilan tugas penelusuran (G-01, G-02) | Proporsi peserta yang mencapai daftar relevan untuk tugas pencarian atau eksplorasi. Catat keberhasilan dengan bantuan secara terpisah. | Belum ditetapkan — memerlukan pengujian |
| Waktu penyelesaian (G-01–G-04) | Durasi dari akhir instruksi sampai titik akhir tugas. Catat tugas yang gagal atau dihentikan secara terpisah. | Belum ditetapkan — memerlukan pengujian |
| Penyempitan pilihan dan pemulihan (G-04) | Proporsi peserta yang dapat memperoleh daftar sesuai kriteria tugas dan, saat hasil filter kosong, melanjutkan melalui perubahan atau penghapusan filter. | Belum ditetapkan — memerlukan pengujian |
| Persepsi kemudahan (G-01–G-04) | Penilaian kemudahan pascatugas dan alasan yang disampaikan peserta. | Belum ditetapkan — memerlukan pengujian |

## 4. Functional & Non-Functional Requirements

### Functional Requirements

| ID  | Kebutuhan produk | Dasar · Prioritas | Acceptance Criteria |
| --- | --- | --- | --- |
| FR-001 | **Dua jalur penelusuran independen.** Dari homepage, pengguna dapat memulai Search tanpa memilih kategori dan memulai penelusuran kategori tanpa memasukkan kata kunci. Setiap jalur menuju daftar dengan konteks yang sesuai. | RI-01 · P0 | AC-01, AC-11 |
| FR-002 | **Search Produk.** Homepage menyediakan masukan kata kunci dengan label atau petunjuk yang jelas. Pengguna dapat menjalankan pencarian melalui kontrol Search atau Enter. Search Results memperlihatkan kata kunci dan produk simulasi yang relevan dengan maksud kueri. Jika kueri berisi kata kunci dan tidak memiliki kecocokan, tampilkan konteksnya dan sediakan cara mengubah kata kunci serta mencari lagi. | RI-01, RI-02 · P0 | AC-02, AC-03, AC-10 |
| FR-003 | **Navigasi Kategori.** Pengguna dapat menelusuri kategori dan subkategori yang dikelompokkan menurut jenis produk. Pemilihan subkategori atau kategori yang dapat dipilih membuka Category Product Listing dengan konteks dan produk yang sesuai dengan kelompok terpilih. | RI-01, RI-03 · P0 | AC-04, AC-10, AC-11 |
| FR-004 | **Hierarki Homepage.** Search dan kategori tampil sebagai akses utama Product Discovery pada tampilan awal desktop. Promosi serta informasi pendukung dikelompokkan sebagai konten sekunder. | RI-02, RI-04 · P0 | AC-01, AC-05 |
| FR-005 | **Filter Produk.** Pada kedua daftar, pengguna dapat menyaring produk dengan rentang harga dan atribut relevan, secara terpisah atau bersamaan. Produk yang tampil memenuhi semua kriteria aktif sambil mempertahankan kata kunci atau kategori asal. Pengguna dapat mengenali, mengubah, dan melepas filter satu per satu atau seluruhnya. Jika filter menghasilkan daftar kosong, tampilkan penyebab dan sediakan pemulihan dalam konteks daftar yang sama. Filter harga hanya boleh menerapkan rentang yang valid. | RI-05 · P1 | AC-06, AC-07, AC-08, AC-09, AC-10 |

### UX Requirements

| ID     | Kebutuhan pengalaman                                                                                                                         | Dasar                                      | Acceptance Criteria                             |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------- |
| UXR-01 | Search dan kategori memiliki akses yang dapat dibedakan sebelum penelusuran dimulai.                                                         | RI-01                                      | AC-01                                           |
| UXR-02 | Hierarki visual memprioritaskan Search dan kategori di atas promosi.                                                                         | RI-02, RI-04                               | AC-05                                           |
| UXR-03 | Label, urutan, dan hubungan kategori–subkategori membantu pengguna memperkirakan isi kelompok dan tujuan pilihannya.                         | RI-03                                      | AC-04                                           |
| UXR-04 | Elemen homepage dikelompokkan menurut fungsi sehingga akses penelusuran dapat dipindai tanpa menelusuri seluruh konten pendukung.            | RI-04                                      | AC-05                                           |
| UXR-05 | Search, pemilihan kategori, dan perubahan filter memberikan umpan balik yang terbaca melalui konteks daftar, isi hasil, atau status kontrol. | RI-01, RI-02, RI-03, RI-05                 | AC-02, AC-03, AC-04, AC-06, AC-07, AC-08, AC-09 |
| UXR-06 | Kedua daftar menggunakan pola yang konsisten untuk kartu produk, label, status filter, dan tindakan pemulihan yang setara.                   | Baseline PRD §6.1 · FR-002, FR-003, FR-005 | AC-10                                           |
| UXR-07 | Tampilan smartphone menjaga akses ke Search dan kategori serta keterjangkauan status filter dan tindakan pemulihan.                          | Worksheet 05, laporan U3 · NFR-002         | AC-13                                           |

### Non-Functional Requirements

| ID  | Kebutuhan kualitas | Acceptance Criteria |
| --- | --- | --- |
| NFR-001 | **Aksesibilitas interaksi.** Kontrol utama dapat dijalankan dengan keyboard, memiliki label atau nama yang dapat dipahami, dan menampilkan fokus yang terlihat. Status penting dapat dikenali melalui penanda selain warna. | AC-12 |
| NFR-002 | **Responsivitas.** Pada ukuran desktop dan smartphone yang disepakati, ketiga halaman web menjaga keterbacaan dan akses ke kontrol utama, konteks daftar, status filter, serta tindakan pemulihan. | AC-13 |
| NFR-003 | **Integritas demonstrasi.** Daftar dan kartu sesuai dengan katalog contoh serta kriteria aktif. Harga ditandai sebagai simulasi. Prototipe tidak menyatakan ketersediaan stok aktual. | AC-06, AC-07, AC-08, AC-09, AC-10 |

## 5. Scope (In/Out) & User Stories

### In Scope

Prototipe web frontend interaktif menggunakan katalog simulasi. Desktop menjadi acuan awal. Web pada smartphone termasuk cakupan pendukung. P0 memprioritaskan akses, Search, hierarki, dan navigasi kategori. P1 menentukan urutan pengerjaan filter. FR-005 dan F-03 wajib tersedia pada hasil kedua eksperimen.

| Halaman | Cakupan |
| --- | --- |
| Homepage | Identitas KlikGalaxy, akses Search, kategori dan subkategori, serta konteks promosi dan informasi pendukung. |
| Search Results | Konteks kata kunci, daftar produk, pencarian ulang, filter, dan pemulihan bila hasil kosong. |
| Category Product Listing | Konteks kategori atau subkategori, daftar produk terkait, filter, dan pemulihan bila hasil filter kosong. |

| Alur | Batas alur |
| --- | --- |
| F-01 — Direct Product Search | Homepage → Search berdasarkan kata kunci → Search Results. Pengguna dapat mencari ulang dari konteks hasil. |
| F-02 — Category Exploration | Homepage → kategori atau subkategori yang dapat ditelusuri → Category Product Listing sesuai pilihan. |
| F-03 — Product Filtering | Search Results atau Category Product Listing → terapkan atau ubah filter → periksa hasil atau pulihkan daftar. |

Navigasi kembali dari kedua daftar menyediakan akses ke homepage atau konteks penelusuran sebelumnya sesuai tujuan yang ditunjukkan kontrol.

Data simulasi memuat nama, jenis, harga, kategori atau subkategori, dan atribut yang relevan untuk filter atau perbandingan. Katalog mendukung setidaknya satu jalur kategori–subkategori, pencarian yang cocok dan tanpa kecocokan, serta filter yang mempersempit atau mengosongkan hasil pada kedua daftar. Pertahankan identitas KlikGalaxy berdasarkan referensi yang tersedia. Label kategori, pilihan atribut, dan aset yang digunakan sementara diperlakukan sebagai keputusan simulasi hingga rujukan resmi diverifikasi.

### Out of Scope

- Checkout dan pembayaran, termasuk payment gateway.
- Autentikasi dan pengelolaan akun pengguna.
- Backend, basis data, dan API produksi, termasuk pengelolaan inventaris dan administrasi katalog.
- Redesign Shopping Cart dan redesign menyeluruh halaman detail produk.
- Algoritma rekomendasi baru, fitur *sorting* baru, dan fitur e-commerce tambahan di luar Product Discovery.
- Aplikasi mobile terpisah.

### User Stories

| ID  | User Story | Dasar | Requirement | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| US-01 | Sebagai pengguna KlikGalaxy yang mencari produk komputer, saya ingin memilih Search atau navigasi kategori agar dapat menemukan produk tertentu atau mengeksplorasi alternatif sesuai tujuan saya. | RI-01 | FR-001 | AC-01, AC-11 |
| US-02 | Sebagai pengguna yang sudah mengetahui produk yang dicari, saya ingin segera mengenali dan menggunakan Search di homepage agar dapat memulai pencarian tanpa memindai banyak informasi lain. | RI-02 | FR-002, FR-004 | AC-01, AC-02, AC-03, AC-05 |
| US-03 | Sebagai pengguna yang ingin mengeksplorasi pilihan, saya ingin menelusuri kategori dan subkategori dengan label dan pengelompokan yang jelas agar dapat menemukan kelompok produk yang relevan tanpa memeriksa kategori satu per satu. | RI-03 | FR-003 | AC-04, AC-11 |
| US-04 | Sebagai pengguna yang baru membuka homepage, saya ingin membedakan akses pencarian produk dari promosi dan informasi pendukung agar dapat menentukan langkah penelusuran. | RI-04 | FR-004 | AC-05 |
| US-05 | Sebagai pengguna yang mencari produk sesuai kebutuhan dan anggaran, saya ingin mempersempit daftar berdasarkan rentang harga atau atribut relevan agar dapat berfokus pada alternatif yang memenuhi kriteria saya. | RI-05 | FR-005 | AC-06, AC-07, AC-08, AC-09 |

## 6. Acceptance Criteria

Kriteria menggunakan format *Given–When–Then* untuk memeriksa perilaku prototipe. Status pengujian seluruh kriteria adalah **belum diuji**.

| ID  | Requirement | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | FR-001, FR-004 · UXR-01 | Homepage terbuka. | Pengguna memulai Search dan kategori pada percobaan terpisah. | Kedua akses dapat dibedakan. Masing-masing dapat dimulai tanpa menggunakan jalur lain. |
| AC-02 | FR-002 · UXR-05 | Katalog simulasi memuat produk yang jenisnya sesuai dengan jenis yang dicari atau produk yang identitasnya sesuai dengan nama atau model yang dimasukkan. | Pengguna menjalankan kata kunci yang sama dengan kontrol Search dan dengan menekan Enter pada percobaan terpisah dengan kondisi awal yang sama. | Kedua cara membuka Search Results yang menampilkan kata kunci dan himpunan hasil yang sama. Produk dari jenis yang diminta atau yang sesuai dengan nama atau model yang dicari dapat dikenali sebagai hasil paling relevan, misalnya dari urutan tampilan atau penanda hasil. Jika aksesori atau produk terkait juga relevan dan ditampilkan, kecocokan langsung tetap dapat dibedakan. |
| AC-03 | FR-002 · UXR-05 | Pengguna memasukkan kata kunci yang tidak memiliki kecocokan dalam katalog. | Pengguna menjalankan Search lalu mencoba mencari lagi. | Daftar menjelaskan bahwa tidak ada hasil untuk kata kunci tersebut. Pengguna dapat mengubah kata kunci dan menjalankan pencarian baru. |
| AC-04 | FR-003 · UXR-03, UXR-05 | Katalog simulasi memiliki kategori induk dengan subkategori dan produk dalam masing-masing kelompok uji. | Pengguna menelusuri kategori induk, memilih subkategori, dan mencoba kategori induk jika kategori itu ditawarkan sebagai tujuan daftar. | Label dan pengelompokan memperjelas hubungan induk–subkategori. Kategori induk dapat berfungsi sebagai pengelompokan navigasi atau sebagai tujuan daftar. Subkategori yang dipilih membuka Category Product Listing yang menunjukkan subkategori tersebut dan berisi produk dalam cakupannya. Jika kategori induk dapat dipilih, daftar menunjukkan kategori induk terpilih dan mencakup produk dalam kelompok induk, termasuk produk yang relevan dari subkategori turunannya. |
| AC-05 | FR-004 · UXR-02, UXR-04 | Homepage desktop menampilkan promosi dan informasi pendukung. | Peninjau memeriksa tampilan awal. | Search dan akses kategori terlihat sebagai jalur utama tanpa perlu melewati atau menutup promosi. Promosi dan informasi pendukung terlihat sebagai kelompok sekunder. |
| AC-06 | FR-005 · UXR-05 · NFR-003 | Kedua daftar memiliki produk dengan harga dan atribut yang bervariasi. | Pada setiap daftar, pengguna menerapkan rentang harga dan atribut yang relevan. | Daftar hanya menampilkan produk yang memenuhi semua kriteria aktif. Harga dan atribut yang diterapkan dapat dikenali, dan kata kunci atau kategori asal tetap terlihat. |
| AC-07 | FR-005 · UXR-05 · NFR-003 | Satu atau lebih filter aktif pada sebuah daftar. | Pengguna mengubah filter, melepas satu filter, atau menghapus seluruh filter. | Status dan daftar mengikuti kriteria yang tersisa. Setelah semua filter dilepas, daftar dasar untuk kata kunci atau kategori yang sama tampil kembali. |
| AC-08 | FR-005 · UXR-05 · NFR-003 | Daftar dasar memiliki produk. | Pengguna menerapkan filter valid yang tidak memiliki kecocokan. | Pesan menjelaskan bahwa filter aktif tidak menghasilkan kecocokan. Pengguna dapat mengubah atau menghapus filter tanpa meninggalkan konteks daftar. |
| AC-09 | FR-005 · UXR-05 · NFR-003 | Filter harga tersedia dan daftar memiliki keadaan valid. | Pengguna menentukan rentang harga, termasuk mencoba batas bawah di atas batas atas bila kontrol memungkinkan. | Hanya rentang valid yang dapat diterapkan. Jika pilihan tidak valid dapat dimasukkan, prototipe memberi petunjuk koreksi dan mempertahankan daftar serta filter valid terakhir hingga rentang diperbaiki dan diterapkan. |
| AC-10 | FR-002, FR-003, FR-005 · UXR-06 · NFR-003 | Kedua daftar dan katalog simulasi tersedia. | Peninjau membandingkan konteks, kartu, status filter, dan tindakan yang setara. | Judul atau penanda membedakan konteks Search dari kategori. Kartu dan tindakan yang setara menggunakan pola konsisten. Nama serta harga sesuai katalog, harga ditandai sebagai simulasi, dan stok aktual tidak diklaim. |
| AC-11 | FR-001, FR-003 · Navigasi §5 | Pengguna telah mencapai Search Results atau Category Product Listing melalui alur penelusuran. | Pada setiap daftar, pengguna memeriksa lalu mengaktifkan tindakan kembali yang disediakan. | Tujuan dapat dikenali sebelum tindakan diaktifkan. Jika tujuan yang ditunjukkan adalah homepage, homepage terbuka dan pengguna dapat memulai Search atau menelusuri kategori. Jika tujuan yang ditunjukkan adalah konteks sebelumnya, konteks tersebut terbuka dan pengguna dapat melanjutkan penelusuran. Bila tujuan merujuk pada hasil Search atau kelompok kategori tertentu, kata kunci atau kategori/subkategori yang dituju dapat dikenali di tujuan. |
| AC-12 | NFR-001 | Kontrol utama ketiga alur tersedia pada prototipe web. | Peninjau membaca label dan status, lalu menjalankan kontrol utama menggunakan keyboard. | Kontrol dapat dikenali dan dioperasikan dengan keyboard, fokus terlihat, dan status penting dapat dipahami melalui penanda selain warna. |
| AC-13 | UXR-07 · NFR-002 | Prototipe web dibuka pada ukuran desktop dan smartphone yang disepakati, dengan desktop sebagai acuan utama. | Peninjau menjalankan F-01, F-02, dan F-03 pada kedua ukuran. Filter dan tindakan pemulihan saat daftar kosong diperiksa pada kedua jenis daftar. | Ketiga alur dapat diselesaikan pada kedua ukuran. Search dan kategori dapat dijangkau dan digunakan. Konteks hasil, daftar produk, serta status filter terbaca. Pengguna dapat mengoperasikan filter dan tindakan pemulihan tanpa beralih ukuran layar. |