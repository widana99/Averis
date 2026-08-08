export interface CityDefaults {
  cityCode: string;
  cityName: string;
  province: string;
  inflationRate: number; // e.g. 0.03 = 3%
  rentGrowthRate: number; // e.g. 0.05 = 5%
  homePriceGrowthRate: number; // e.g. 0.06 = 6%
  costOfLivingIndex: number; // Base 100 = Jakarta
  avgMonthlyRent1BR: number; // IDR per month
  avgHomePriceSqm: number; // IDR per sqm
  avgFoodMonthly?: number; // Estimated food cost IDR/mo
  avgUtilitiesMonthly?: number; // Electricity, water, internet IDR/mo
  avgTransportMonthly?: number; // Transport IDR/mo
  avgLifestyleMonthly?: number; // Lifestyle IDR/mo
  updatedAt: string;
  sourceRef: string;
}

export function getCityLivingCostBreakdown(cityCode: string) {
  const city = CITY_DEFAULTS[cityCode] || CITY_DEFAULTS['jakarta'];
  const ratio = city.costOfLivingIndex / 100;
  
  return {
    food: Math.round(2500000 * ratio),
    utilities: Math.round(1200000 * ratio),
    transport: Math.round(1000000 * ratio),
    lifestyle: Math.round(1200000 * ratio),
    healthBpjs: 150000,
    familySendHome: 1000000
  };
}

export const CITY_DEFAULTS: Record<string, CityDefaults> = {
  jakarta: {
    cityCode: 'jakarta',
    cityName: 'DKI Jakarta',
    province: 'DKI Jakarta',
    inflationRate: 0.028,
    rentGrowthRate: 0.055,
    homePriceGrowthRate: 0.065,
    costOfLivingIndex: 100,
    avgMonthlyRent1BR: 4500000,
    avgHomePriceSqm: 28000000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS DKI Jakarta & Bank Indonesia Survei Properti Residensial Q4'
  },
  bandung: {
    cityCode: 'bandung',
    cityName: 'Kota Bandung',
    province: 'Jawa Barat',
    inflationRate: 0.026,
    rentGrowthRate: 0.048,
    homePriceGrowthRate: 0.052,
    costOfLivingIndex: 72,
    avgMonthlyRent1BR: 2800000,
    avgHomePriceSqm: 16000000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Jawa Barat & Indeks Harga Konsumen Daerah'
  },
  surabaya: {
    cityCode: 'surabaya',
    cityName: 'Kota Surabaya',
    province: 'Jawa Timur',
    inflationRate: 0.027,
    rentGrowthRate: 0.050,
    homePriceGrowthRate: 0.058,
    costOfLivingIndex: 81,
    avgMonthlyRent1BR: 3200000,
    avgHomePriceSqm: 19500000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Jawa Timur & Laporan Pasar Properti Surabaya'
  },
  medan: {
    cityCode: 'medan',
    cityName: 'Kota Medan',
    province: 'Sumatera Utara',
    inflationRate: 0.031,
    rentGrowthRate: 0.045,
    homePriceGrowthRate: 0.049,
    costOfLivingIndex: 68,
    avgMonthlyRent1BR: 2400000,
    avgHomePriceSqm: 13500000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Sumatera Utara & Bank Indonesia Wilayah I'
  },
  makassar: {
    cityCode: 'makassar',
    cityName: 'Kota Makassar',
    province: 'Sulawesi Selatan',
    inflationRate: 0.030,
    rentGrowthRate: 0.047,
    homePriceGrowthRate: 0.054,
    costOfLivingIndex: 70,
    avgMonthlyRent1BR: 2500000,
    avgHomePriceSqm: 14000000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Sulawesi Selatan & Kajian Ekonomi Regional BI'
  },
  semarang: {
    cityCode: 'semarang',
    cityName: 'Kota Semarang',
    province: 'Jawa Tengah',
    inflationRate: 0.027,
    rentGrowthRate: 0.044,
    homePriceGrowthRate: 0.050,
    costOfLivingIndex: 67,
    avgMonthlyRent1BR: 2300000,
    avgHomePriceSqm: 13000000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Jawa Tengah & Survei Biaya Hidup BI Semarang'
  },
  yogyakarta: {
    cityCode: 'yogyakarta',
    cityName: 'DI Yogyakarta',
    province: 'DI Yogyakarta',
    inflationRate: 0.029,
    rentGrowthRate: 0.052,
    homePriceGrowthRate: 0.061,
    costOfLivingIndex: 64,
    avgMonthlyRent1BR: 2200000,
    avgHomePriceSqm: 15500000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS DIY & Laporan Perkembangan Inflasi Daerah BI'
  },
  denpasar: {
    cityCode: 'denpasar',
    cityName: 'Kota Denpasar (Bali)',
    province: 'Bali',
    inflationRate: 0.032,
    rentGrowthRate: 0.062,
    homePriceGrowthRate: 0.068,
    costOfLivingIndex: 85,
    avgMonthlyRent1BR: 3800000,
    avgHomePriceSqm: 22000000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Provinsi Bali & Kajian Pariwisata Properti BI'
  },
  balikpapan: {
    cityCode: 'balikpapan',
    cityName: 'Kota Balikpapan (IKN Hub)',
    province: 'Kalimantan Timur',
    inflationRate: 0.034,
    rentGrowthRate: 0.070,
    homePriceGrowthRate: 0.075,
    costOfLivingIndex: 88,
    avgMonthlyRent1BR: 4000000,
    avgHomePriceSqm: 21000000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Kaltim & BI Balikpapan Analisis Dampak IKN'
  },
  palembang: {
    cityCode: 'palembang',
    cityName: 'Kota Palembang',
    province: 'Sumatera Selatan',
    inflationRate: 0.028,
    rentGrowthRate: 0.043,
    homePriceGrowthRate: 0.048,
    costOfLivingIndex: 65,
    avgMonthlyRent1BR: 2100000,
    avgHomePriceSqm: 12500000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Sumatera Selatan & Laporan Inflasi Daerah'
  },
  batam: {
    cityCode: 'batam',
    cityName: 'Kota Batam',
    province: 'Kepulauan Riau',
    inflationRate: 0.031,
    rentGrowthRate: 0.058,
    homePriceGrowthRate: 0.060,
    costOfLivingIndex: 83,
    avgMonthlyRent1BR: 3500000,
    avgHomePriceSqm: 18500000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Kepri & BP Batam Indeks Ekonomi Khusus'
  },
  malang: {
    cityCode: 'malang',
    cityName: 'Kota Malang',
    province: 'Jawa Timur',
    inflationRate: 0.026,
    rentGrowthRate: 0.046,
    homePriceGrowthRate: 0.053,
    costOfLivingIndex: 63,
    avgMonthlyRent1BR: 2000000,
    avgHomePriceSqm: 13800000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Kota Malang & Survei Harga Konsumen'
  },
  pekanbaru: {
    cityCode: 'pekanbaru',
    cityName: 'Kota Pekanbaru',
    province: 'Riau',
    inflationRate: 0.030,
    rentGrowthRate: 0.046,
    homePriceGrowthRate: 0.051,
    costOfLivingIndex: 71,
    avgMonthlyRent1BR: 2600000,
    avgHomePriceSqm: 14200000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Riau & Bank Indonesia Wilayah Riau'
  },
  manado: {
    cityCode: 'manado',
    cityName: 'Kota Manado',
    province: 'Sulawesi Utara',
    inflationRate: 0.029,
    rentGrowthRate: 0.045,
    homePriceGrowthRate: 0.050,
    costOfLivingIndex: 69,
    avgMonthlyRent1BR: 2450000,
    avgHomePriceSqm: 13900000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Sulawesi Utara & BI Kota Manado'
  },
  solo: {
    cityCode: 'solo',
    cityName: 'Kota Surakarta (Solo)',
    province: 'Jawa Tengah',
    inflationRate: 0.025,
    rentGrowthRate: 0.042,
    homePriceGrowthRate: 0.049,
    costOfLivingIndex: 60,
    avgMonthlyRent1BR: 1800000,
    avgHomePriceSqm: 12000000,
    updatedAt: '2026-01-15',
    sourceRef: 'BPS Kota Surakarta & Laporan Ekonomi Daerah BI'
  }
};
