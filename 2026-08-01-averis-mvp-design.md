# Averis MVP Design

## Ringkasan

`Averis` adalah website `static-first` untuk simulator keputusan finansial dan hidup yang spesifik, kredibel, dan SEO-friendly. Posisi produk bukan sebagai financial app umum, melainkan sebagai `decision lab` yang menggabungkan simulasi berbasis data, interpretasi psikologis terstruktur, dan transparansi asumsi agar pengguna mendapat kejelasan sebelum mengambil keputusan besar.

Desain MVP ini dipilih untuk menyeimbangkan 4 kebutuhan utama:
- akuisisi trafik organik melalui halaman publik yang cepat dan dapat diindeks
- diferensiasi produk melalui simulator yang serius, bukan kalkulator generik
- pengelolaan biaya yang aman pada `Supabase Free`
- fondasi yang cukup rapi untuk berkembang dari 5 simulator menjadi 8 tanpa refactor besar

## Tujuan produk

Produk harus membantu pengguna menjawab pertanyaan keputusan nyata seperti:
- apakah lebih masuk akal `KPR` atau `sewa` dalam 10 tahun
- apakah sebaiknya `resign` atau tetap bekerja
- apakah lebih baik `S2 sekarang` atau `kerja dulu`

Hasil yang diharapkan dari setiap simulator:
- memberi kesimpulan yang cukup tegas, bukan sekadar angka mentah
- menjelaskan trade-off yang muncul bila keputusan diambil
- menunjukkan asumsi dan sumber data secara transparan

## Audiens awal

Audiens masuk utama adalah `young professionals urban`, dengan desain konten yang tetap memungkinkan ekspansi ke `keluarga muda`. Pendekatan ini dipilih karena:
- intent pencarian mereka tinggi dan konkret
- keputusan yang mereka hadapi selaras dengan simulator MVP
- bahasa brand premium dan reflektif lebih mudah dibangun dari segmen ini

Implikasi desain:
- copy harus terdengar dewasa, tenang, dan kredibel
- visual harus terasa seperti `research studio`, bukan aplikasi keuangan ramai
- setiap halaman simulator harus bisa berdiri sebagai landing page SEO yang kuat

## Pendekatan yang dipertimbangkan

### Opsi A: static murni tanpa akun

Kelebihan:
- paling cepat dibangun
- biaya operasional paling rendah
- performa dan SEO paling mudah dioptimalkan

Kekurangan:
- tidak ada sinkronisasi lintas perangkat
- hasil pengguna sulit disimpan
- retention dan habit-building sangat lemah

### Opsi B: static-first + thin backend

Kelebihan:
- SEO tetap kuat karena halaman publik dominan statis
- hasil dapat disimpan dan disinkronkan
- personalisasi ringan tetap mungkin
- cocok untuk strategi `hub + simulator + article cluster`

Kekurangan:
- perlu disiplin arsitektur agar backend tidak melebar
- ada kompleksitas tambahan pada auth dan penyimpanan hasil

### Opsi C: app-heavy sejak awal

Kelebihan:
- fitur akun dan dashboard paling lengkap
- retention lebih mudah dibangun

Kekurangan:
- risiko scope creep tinggi
- kompleksitas engineering naik terlalu cepat
- lebih berisiko terhadap batas `Supabase Free`
- berpotensi mengorbankan kecepatan, SEO, dan fokus MVP

### Keputusan

Dipilih `Opsi B: static-first + thin backend`.

Alasan:
- paling seimbang untuk tujuan bisnis, kualitas UX, dan keterbatasan resource
- paling cocok dengan positioning `hybrid SEO + decision lab`
- memberi ruang untuk pengalaman premium tanpa harus membangun aplikasi kompleks lebih awal

## Batasan platform

MVP harus dirancang dengan asumsi pengguna memakai `Supabase Free`, yang secara resmi memberi 2 proyek gratis, kuota `500 MB` database per proyek, `5 GB` egress, `1 GB` storage, dan proyek gratis dapat otomatis `pause` bila aktivitas database rendah selama sekitar 7 hari. Fakta ini membuat backend harus tipis dan penggunaan database harus sangat selektif.

Konsekuensi arsitektur:
- halaman publik dan logika presentasi sebisa mungkin tidak bergantung pada query database real-time
- simulator harus dapat berjalan dari data asumsi yang telah dikurasi
- penyimpanan ke database hanya dilakukan untuk data yang benar-benar bernilai
- tidak ada fitur realtime, upload file, atau proses berat di MVP

## Scope MVP

MVP terdiri dari 5 simulator inti:

1. `KPR vs Sewa 10 Tahun`
2. `Resign vs Lanjut Kerja`
3. `S2 vs Kerja Dulu`
4. `Pindah Kota demi Gaji`
5. `Freelance vs Full-time`

Kriteria pemilihan simulator:
- intent pencarian organik jelas
- keputusan yang dihitung memang besar dan emosional
- tersedia basis data atau asumsi yang dapat dipertanggungjawabkan
- ada ruang untuk interpretasi psikologis yang relevan

Scope ini sengaja dibatasi ke 5 simulator agar:
- kualitas model per simulator tetap tinggi
- penulisan konten SEO tidak melebar
- desain sistem hasil bisa konsisten
- proses validasi asumsi tetap terkendali

## Struktur pengalaman pengguna

### Prinsip utama

Pengguna harus bisa masuk dari mesin pencari, memahami konteks, menjalankan simulasi, lalu mendapatkan hasil yang terasa bernilai walau belum login.

### Alur utama

1. Pengguna masuk dari `landing page` atau `halaman simulator`
2. Pengguna membaca penjelasan singkat, asumsi awal, dan manfaat simulasi
3. Pengguna mengisi input angka dan preferensi
4. Pengguna menjawab 4-6 pertanyaan psikologis ringan
5. Sistem menampilkan hasil dalam 3 lapisan
6. Pengguna dapat menyimpan hasil melalui akun

### Strategi akun

Dipilih pendekatan `soft login`.

Prinsip:
- pengguna tidak dipaksa login untuk memahami atau mencoba simulasi
- login diposisikan sebagai fitur untuk `save`, `sync`, dan `compare later`
- hambatan awal dari traffic SEO harus tetap rendah

Implikasi:
- CTA login muncul setelah ada nilai yang dirasakan
- save result menjadi momen utama untuk konversi akun

## Struktur hasil simulator

Setiap simulator harus menghasilkan 3 lapisan output yang konsisten:

### 1. Bottom line

Ringkasan keputusan yang paling masuk akal untuk kondisi pengguna saat ini. Bagian ini harus singkat, tegas, dan mudah dipindai.

Contoh bentuk:
- `Dalam skenario normal, sewa masih lebih rasional 4 tahun ke depan`
- `Dengan runway 8 bulan dan tingkat burnout tinggi, resign mulai layak dipertimbangkan`

### 2. Trade-off map

Menjelaskan area menang dan kalah dari tiap opsi, serta di titik mana hasil bisa berubah jika variabel utama digeser.

Isi minimal:
- faktor yang paling mendorong hasil
- faktor yang paling sensitif
- risiko utama jika pengguna mengikuti hasil tersebut

### 3. Asumsi & sumber

Panel yang bisa dibuka untuk melihat:
- asumsi default yang digunakan
- data kota atau nasional yang dipakai
- sumber data resmi bila ada
- batas model dan hal-hal yang tidak dihitung

Pendekatan transparansi yang dipilih adalah `transparansi seimbang`: hasil utama tetap bersih, tetapi panel asumsi dan sumber selalu tersedia.

## Lapisan psikologis

Pendekatan psikologis yang dipilih adalah `psikologi terstruktur`, bukan tes psikologi mendalam.

Tujuan lapisan ini:
- memberi konteks pada hasil angka
- membedakan Averis dari kalkulator biasa
- membantu sistem menjelaskan keputusan dengan bahasa yang lebih manusiawi

Bentuk input:
- 4-6 pertanyaan singkat per simulator
- skala sederhana, mudah dijawab
- tidak terasa seperti asesmen formal

Variabel awal yang dapat dipakai:
- toleransi risiko finansial
- kebutuhan stabilitas
- preferensi fleksibilitas
- horizon waktu keputusan
- sensitivitas terhadap tekanan atau ketidakpastian

Batas penting:
- sistem tidak boleh mengklaim diagnosis psikologis
- hasil psikologis hanya memengaruhi interpretasi keputusan, bukan menjadi satu-satunya penentu

## Struktur informasi situs

Sitemap MVP:
- `Home`
- `Simulator Hub`
- `5 halaman simulator`
- `Result view`
- `Artikel / Riset`
- `Metodologi`
- `Login`
- `Dashboard ringan`

### Fungsi tiap area

`Home`
- memperkenalkan positioning Averis
- menampilkan 3 simulator unggulan
- mengarahkan ke simulator hub dan metodologi

`Simulator Hub`
- daftar semua simulator
- pengelompokan berdasarkan tema keputusan
- jalur masuk SEO tambahan

`Halaman simulator`
- landing page utama untuk keyword spesifik
- memuat intro, manfaat, input, hasil, FAQ, dan panel metodologi singkat

`Artikel / Riset`
- cluster konten pendukung untuk keyword long-tail
- menjelaskan asumsi, data, dan konteks keputusan

`Metodologi`
- meningkatkan trust
- menjelaskan bagaimana model disusun, sumber data dipilih, dan batas interpretasi diterapkan

`Dashboard ringan`
- hanya untuk melihat hasil yang disimpan
- tidak menjadi pusat navigasi produk

## SEO dan strategi konten

Pendekatan SEO yang dipilih adalah `pillar + cluster`.

Pola:
- 1 halaman simulator utama untuk setiap keputusan besar
- artikel pendukung untuk menjawab pertanyaan turunan
- internal linking dari artikel ke simulator dan sebaliknya

Contoh cluster:

Untuk `KPR vs Sewa`:
- kapan KPR lebih untung daripada sewa
- simulasi KPR dengan bunga fixed lalu floating
- biaya tersembunyi membeli rumah
- pengaruh inflasi dan kenaikan sewa

Untuk `Resign vs Lanjut Kerja`:
- berapa dana darurat aman sebelum resign
- kapan burnout jadi sinyal serius
- simulasi runway setelah resign
- gaji naik vs risiko pindah kerja

Prinsip konten:
- halaman harus berguna walau pengguna tidak menjalankan simulasi
- simulator adalah pusat pengalaman, artikel adalah penguat trust dan SEO

## Desain visual

Kepribadian visual yang dipilih:
- clean
- flat
- modern
- premium
- tenang

Sistem visual:
- heading: `Space Grotesk`
- body: `Inter`
- angka/data: `IBM Plex Mono`
- accent utama: `Deep Indigo`
- background dominan: `Off-white`
- teks dominan: `Charcoal`

Aturan visual:
- hindari layout ramai ala fintech promo
- hindari card berlebihan dan efek yang terasa template
- gunakan whitespace besar dan ritme tipografi yang rapi
- sorot angka penting tanpa mengubah halaman menjadi dashboard
- semua komponen harus terasa seperti dirancang manusia, bukan hasil generator generik

## Arsitektur produk

Arsitektur MVP dibagi menjadi 3 lapisan:

### 1. Public layer

Berisi halaman statis atau static-first:
- home
- hub
- simulator landing
- artikel
- metodologi

Tugasnya:
- akuisisi SEO
- presentasi brand
- edukasi dan trust-building

### 2. Decision layer

Berisi inti pengalaman simulator:
- kalkulasi finansial
- scenario engine
- rules untuk interpretasi
- penggabungan layer angka dan preferensi psikologis
- generator output `bottom line`, `trade-off`, dan `asumsi`

Prinsip:
- sebaiknya tidak bergantung pada backend berat
- hasil harus cepat dirender
- logika harus mudah diuji per simulator

### 3. Thin data layer

Berisi penggunaan `Supabase` yang tipis:
- auth
- save result
- sync lintas perangkat
- admin data asumsi

Prinsip:
- query harus hemat
- skema harus sederhana
- tidak ada kebutuhan realtime

## Model data awal

Entitas awal yang dibutuhkan:

### `profiles`

Menyimpan profil dasar pengguna:
- `id`
- `email`
- `display_name`
- `created_at`

### `saved_runs`

Menyimpan ringkasan hasil simulasi:
- `id`
- `user_id`
- `simulator_type`
- `input_summary`
- `result_summary`
- `scenario_meta`
- `created_at`

Catatan:
- simpan ringkasan, bukan seluruh payload detail tanpa batas
- payload harus cukup untuk membuka ulang hasil, tetapi tetap hemat storage

### `city_defaults`

Menyimpan nilai default per kota:
- `city_code`
- `city_name`
- `inflation_rate`
- `rent_growth_rate`
- `home_price_growth_rate`
- `updated_at`
- `source_id`

### `assumption_sets`

Preset seperti:
- `konservatif`
- `normal`
- `agresif`

Dipakai untuk:
- memudahkan pengguna awam
- menjaga konsistensi skenario

### `source_registry`

Menyimpan metadata sumber:
- `id`
- `title`
- `publisher`
- `url`
- `source_type`
- `coverage_scope`
- `updated_at`

## Data dan kredibilitas

Aturan data:
- data resmi harus diprioritaskan untuk nilai sensitif seperti apresiasi harga rumah per kota
- bila data resmi tidak lengkap, sistem boleh memakai asumsi default nasional atau manual, tetapi harus ditandai jelas sebagai asumsi
- user dapat melakukan override pada default

Model data kota yang sudah disepakati:
- kota awal: `Jakarta`, `Bandung`, `Surabaya`, `Medan`, `Makassar`
- variabel awal: inflasi, kenaikan sewa, apresiasi harga rumah

Khusus `KPR vs Sewa`, model suku bunga yang harus didukung:
- fixed `1 tahun`
- fixed `3 tahun`
- fixed `5 tahun`
- setelah itu `floating`

## Non-goals MVP

Fitur berikut tidak masuk MVP:
- AI chat advisor
- komunitas atau forum
- notifikasi otomatis
- integrasi produk finansial
- pelacakan portofolio
- multi-country dataset
- realtime collaboration
- psikometri mendalam

Pembatasan ini penting agar produk tidak berubah menjadi financial app umum.

## Risiko dan trade-off

### Risiko jika desain ini diambil

Level risiko keseluruhan: `Sedang`

Alasan:
- ada integrasi auth dan database
- ada kompleksitas model per simulator
- ada kebutuhan menjaga kualitas data dan copy interpretasi

Risiko utama:
- scope simulator bisa melebar terlalu cepat
- model hasil bisa terasa dangkal jika konten tidak ditulis serius
- penggunaan Supabase dapat membesar jika data disimpan terlalu detail
- ada potensi kebingungan bila SEO content dan app experience tidak konsisten

Mitigasi:
- batasi MVP ke 5 simulator
- simpan ringkasan hasil, bukan event detail
- buat struktur hasil simulator seragam
- pertahankan public layer sebagai prioritas utama

### Risiko jika desain ini tidak diambil

Jika memilih static murni:
- retention rendah
- save/sync sulit
- produk kurang punya rasa personal

Jika memilih app-heavy:
- development lebih lambat
- biaya dan kompleksitas naik
- fokus SEO dan kualitas halaman publik menurun

Jika psikologi dihilangkan:
- produk jatuh menjadi kalkulator biasa
- diferensiasi brand melemah

## Kriteria keberhasilan MVP

MVP dianggap berhasil bila:
- pengguna bisa masuk dari SEO ke halaman simulator yang jelas dan cepat
- setiap simulator memberi hasil yang terasa bernilai, bukan sekadar kalkulasi
- hasil dapat disimpan dengan alur akun yang ringan
- panel asumsi dan sumber meningkatkan trust tanpa merusak keterbacaan
- desain visual terasa premium, tenang, dan tidak generik

## Keputusan final

Desain yang disetujui:
- positioning: `hybrid SEO + decision lab`
- audience awal: `young professionals urban`, dengan ruang ekspansi ke keluarga muda
- scope awal: `5 simulator inti`
- psikologi: `terstruktur`, bukan asesmen mendalam
- auth: `soft login`, save mendorong login
- transparansi: hasil bersih + panel `Asumsi & sumber`
- arsitektur: `static-first + thin Supabase`
- visual: `premium, flat, calm, non-generic`

## Catatan implementasi berikutnya

Tahap sesudah dokumen ini:
- memecah kebutuhan menjadi implementation plan
- menentukan file structure awal
- memilih stack static-first yang paling cocok
- menyusun task coding secara bertahap agar simulator pertama bisa dibangun tanpa menunggu semua selesai
