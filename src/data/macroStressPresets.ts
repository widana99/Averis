export interface MacroPreset {
  id: string;
  name: string;
  tagline: string;
  description: string;
  badgeColor: 'indigo' | 'rose' | 'emerald' | 'amber';
  modifiers: {
    interestFloatingDelta: number; // e.g. +0.035 (+3.5%)
    inflationDelta: number;        // e.g. +0.02 (+2.0%)
    jobSearchMonthsMultiplier: number; // e.g. 1.8x
    propertyAppreciationDelta: number; // e.g. +0.04
    investmentReturnDelta: number;     // e.g. -0.03
  };
}

export const MACRO_PRESETS: MacroPreset[] = [
  {
    id: 'BASELINE',
    name: 'Kondisi Pasar Baseline',
    tagline: 'Kondisi Ekonomi Normal',
    description: 'Parameter inflasi, suku bunga, dan pertumbuhan sewa sesuai acuan rata-rata BPS & BI saat ini.',
    badgeColor: 'indigo',
    modifiers: {
      interestFloatingDelta: 0,
      inflationDelta: 0,
      jobSearchMonthsMultiplier: 1.0,
      propertyAppreciationDelta: 0,
      investmentReturnDelta: 0
    }
  },
  {
    id: 'RECESSION_HIGH_RATES',
    name: 'Krisis Resesi & Bunga Tinggi',
    tagline: 'Stagflasi & Gejolak Suku Bunga',
    description: 'Suku bunga floating KPR melonjak +3.5%, pasar kerja lesu (durasi pencarian 1.8x), dan return pasar modal tertekan.',
    badgeColor: 'rose',
    modifiers: {
      interestFloatingDelta: 0.035,
      inflationDelta: 0.025,
      jobSearchMonthsMultiplier: 1.8,
      propertyAppreciationDelta: -0.015,
      investmentReturnDelta: -0.035
    }
  },
  {
    id: 'PROPERTY_BOOM',
    name: 'Booming Properti Daerah',
    tagline: 'Apresiasi & Sewa Melonjak',
    description: 'Ekspansi infrastruktur kota mendorong pertumbuhan harga properti (+4.0%) dan kenaikan sewa tahunan.',
    badgeColor: 'emerald',
    modifiers: {
      interestFloatingDelta: 0.01,
      inflationDelta: 0.01,
      jobSearchMonthsMultiplier: 0.9,
      propertyAppreciationDelta: 0.04,
      investmentReturnDelta: 0.01
    }
  },
  {
    id: 'TECH_STAGNATION',
    name: 'Stagnasi Pasar Kerja & Tech',
    tagline: 'Kenaikan Gaji Terbatas',
    description: 'Kenaikan gaji berkala melambat, efisiensi korporasi memperketat rekrutmen, dan omset freelance berfluktuasi.',
    badgeColor: 'amber',
    modifiers: {
      interestFloatingDelta: 0.005,
      inflationDelta: 0.015,
      jobSearchMonthsMultiplier: 1.5,
      propertyAppreciationDelta: -0.01,
      investmentReturnDelta: -0.015
    }
  }
];
