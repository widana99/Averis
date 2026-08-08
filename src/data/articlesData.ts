export interface Article {
  slug: string;
  title: string;
  summary: string;
  category: 'properti' | 'karir' | 'pendidikan' | 'relokasi' | 'finansial';
  readTime: string;
  publishedDate: string;
  author: string;
  contentMarkdown: string;
  relatedSimulatorId: string;
}

export const ARTICLES_DATA: Article[] = [
  {
    slug: 'kapan-kpr-lebih-untung-daripada-sewa',
    title: 'Kapan KPR Lebih Untung daripada Sewa dalam Horizon 10 Tahun?',
    summary: 'Analisis matematis dan opportunity cost modal DP. Mengapa bunga floating dan apresiasi harga rumah di kota besar menentukan titik impas keputusan properti Anda.',
    category: 'properti',
    readTime: '6 menit baca',
    publishedDate: '28 Januari 2026',
    author: 'Tim Riset Properti Averis',
    relatedSimulatorId: 'kpr-vs-sewa',
    contentMarkdown: `
### Dilema Terbesar Generasi Muda: Beli Rumah vs Sewa

Banyak nasihat finansial konvensional yang menyatakan bahwa "sewa rumah adalah membuang uang". Namun, dalam realitas ekonomi urban modern dengan suku bunga floating KPR mencapai 10-12% dan apresiasi harga rumah yang terkonsentrasi di wilayah tertentu, asumsi ini tidak lagi selalu benar.

#### 1. Biaya Tersembunyi KPR yang Jarang Dihitung
Saat membeli rumah dengan KPR, pengeluaran Anda bukan hanya angsuran pokok dan bunga:
- **Biaya Transaksi Awal (7-10%)**: BPHTB (5%), Biaya Notaris, Apraisal Bank, Asuransi Jiwa & Kebakaran.
- **Biaya Pemeliharaan & PBB**: 1-2% dari nilai properti per tahun.
- **Bunga Floating**: Pasca masa fixed 3-5 tahun, angsuran KPR bisa melonjak 20-35%.

#### 2. Opportunity Cost Uang Muka (DP) & Selisih Sewa
Jika Anda memilih sewa, uang DP Rp 200 juta dan selisih bulanan antara cicilan KPR dan harga sewa dapat diinvestasikan ke instrumen pasar modal (seperti reksa dana indeks atau Obligasi Negara) dengan return historis 6-9% net.

#### Kapan KPR Menang?
KPR menjadi lebih menguntungkan secara bersih dalam 10 tahun apabila:
1. Lokasi properti berada di jalur ekspansi infrastruktur utama (apresiasi > 7% per tahun).
2. Anda berencana menetap di lokasi tersebut minimal 8-10 tahun tanpa rencana relokasi.
3. Nilai sewa di lokasi tersebut melebihi 5% dari harga jual rumah (Rent Yield tinggi).
    `
  },
  {
    slug: 'hitung-runway-dana-darurat-sebelum-resign',
    title: 'Berapa Runway Dana Darurat Aman Sebelum Anda Mengambil Keputusan Resign?',
    summary: 'Bukan sekadar 6 kali pengeluaran bulanan. Cara mengkalkulasi runway finansial yang realistis berdasarkan tingkat burnout, ekspektasi job search, dan rencana karir berikutnya.',
    category: 'karir',
    readTime: '5 menit baca',
    publishedDate: '25 Januari 2026',
    author: 'Tim Riset Karir Averis',
    relatedSimulatorId: 'resign-vs-kerja',
    contentMarkdown: `
### Mengapa Formula "6 Bulan Dana Darurat" Sering Gagal Pasca-Resign

Standard rule of thumb "dana darurat 6 kali pengeluaran bulanan" dirancang untuk kondisi darurat medis atau PHK mendadak saat Anda aktif mencari pekerjaan sejenis. Saat Anda memilih *resign tanpa job guarantee* (atau ingin *career pivot*), situasi mental dan finansial sangat berbeda.

#### Faktor Pengali Runway Resign
1. **Durasi Recovery Burnout**: Butuh waktu 1-2 bulan pertama hanya untuk memulihkan kapasitas kognitif sebelum efektif melakukan wawancara kerja.
2. **Friksi Rekrutmen Industri**: Untuk posisi mid-to-senior, proses seleksi memakan waktu rerata 3 hingga 5 bulan dari wawancara pertama hingga *onboarding*.
3. **Biaya Jaringan & Skill Upgrade**: Resign sering membutuhkan alokasi dana tambahan untuk sertifikasi, langganan tools, atau kegiatan networking.

#### Rumus Runway Averis
$$\\text{Runway Nyata (Bulan)} = \\frac{\\text{Total Tabungan Liquid} - \\text{Alokasi Dana Darurat Medis Absolut}}{\\text{Pengeluaran Minimal Bulanan} + \\text{Biaya BPJS/Asuransi Mandiri}}$$

Jalankan simulator **Resign vs Lanjut Kerja** kami untuk mendapatkan angka aman spesifik dengan mempertimbangkan tingkat burnout Anda saat ini.
    `
  },
  {
    slug: 'analisis-roi-finansial-kuliah-s2',
    title: 'Analisis ROI S2: Kapan Gelar Magister Benar-benar Membayar Uang Kuliah Anda?',
    summary: 'Menghitung total biaya S2 (tuition + lost salary) vs proyeksi kenaikan gaji. Kapan S2 merupakan investasi yang tepat, dan kapan pengalaman kerja 2 tahun lebih berharga.',
    category: 'pendidikan',
    readTime: '7 menit baca',
    publishedDate: '20 Januari 2026',
    author: 'Tim Edukasi & Karir Averis',
    relatedSimulatorId: 's2-vs-kerja',
    contentMarkdown: `
### Biaya Tersembunyi S2: Lost Opportunity Salary

Saat mempertimbangkan program Magister (S2) full-time selama 2 tahun dengan biaya kuliah Rp 120 juta, biaya sebenarnya bukan hanya Rp 120 juta. 

Jika gaji Anda saat ini adalah Rp 12 juta/bulan:
- **Tuition Fee**: Rp 120.000.000
- **Lost Salary (24 bulan)**: Rp 288.000.000
- **Total Investasi Nyata**: **Rp 408.000.000**

Agar S2 memiliki Payback Period dalam 5 tahun pasca-lulus, gaji pasca-S2 Anda harus mengalami kenaikan minimal **45-60%** dibandingkan jika Anda tetap bekerja dan mendapatkan kenaikan berkala.

Gunakan simulator **S2 vs Kerja Dulu** untuk membandingkan skenario khusus bidang industri Anda.
    `
  }
];
