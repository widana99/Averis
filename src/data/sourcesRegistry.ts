export interface SourceRegistryItem {
  id: string;
  title: string;
  publisher: string;
  url: string;
  sourceType: 'pemerintah' | 'bank_sentral' | 'riset_independen' | 'akademis';
  coverageScope: string;
  updatedAt: string;
  description: string;
}

export const SOURCES_REGISTRY: SourceRegistryItem[] = [
  {
    id: 'bps-ihk-2025',
    title: 'Laporan Indeks Harga Konsumen & Inflasi Daerah 2025-2026',
    publisher: 'Badan Pusat Statistik (BPS)',
    url: 'https://www.bps.go.id',
    sourceType: 'pemerintah',
    coverageScope: 'Nasional & 5 Kota Besar (Jakarta, Bandung, Surabaya, Medan, Makassar)',
    updatedAt: '2026-01-10',
    description: 'Data inflasi tahunan per kelompok pengeluaran dan indeks biaya hidup relatif antar kota di Indonesia.'
  },
  {
    id: 'bi-shpr-q4',
    title: 'Survei Harga Properti Residensial (SHPR) Pasar Sekunder & Primer',
    publisher: 'Bank Indonesia',
    url: 'https://www.bi.go.id',
    sourceType: 'bank_sentral',
    coverageScope: '18 Kota Utama Indonesia',
    updatedAt: '2026-01-20',
    description: 'Apresiasi harga properti rumah tinggal, kenaikan indeks sewa, serta rata-rata suku bunga KPR fixed dan floating perbankan.'
  },
  {
    id: 'ojk-suku-bunga',
    title: 'Suku Bunga Dasar Kredit (SBDK) KPR Perbankan Nasional',
    publisher: 'Otoritas Jasa Keuangan (OJK)',
    url: 'https://www.ojk.go.id',
    sourceType: 'pemerintah',
    coverageScope: 'Bank BUMN & Bank Swasta Nasional',
    updatedAt: '2026-02-01',
    description: 'Acuan suku bunga kredit pemilikan rumah fixed 1, 3, 5 tahun dan marjin floating pasca masa promo.'
  },
  {
    id: 'averis-psychology-lab',
    title: 'Kerangka Kerja Asesmen Toleransi Risiko & Ketahanan Burnout Professionals',
    publisher: 'Averis Decision Research Group',
    url: 'https://averis.id/methodology',
    sourceType: 'riset_independen',
    coverageScope: 'Urban Professionals Age 24-40 Indonesia',
    updatedAt: '2026-02-01',
    description: 'Model pemetaan preferensi psikologis terstruktur untuk menghitung batas toleransi ketidakpastian dalam pengambilan keputusan karir dan finansial.'
  }
];
