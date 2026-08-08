import { CITY_DEFAULTS } from '../data/cityDefaults';

export interface PindahKotaInput {
  currentCityCode: string;
  targetCityCode: string;
  currentSalary: number; // e.g. 10,000,000
  offeredSalary: number; // e.g. 15,000,000
  currentMonthlyExpense: number; // e.g. 6,000,000
  oneTimeRelocationCost: number; // e.g. 8,000,000
  annualHomecomingVisitsCount?: number; // Jumlah mudik / pulang kampung per tahun (default 4x)
  homecomingVisitCost?: number; // Biaya sekali mudik (tiket + oleh-oleh) (default Rp 1.500.000)
  // Psych Inputs
  psychAdaptabilityScore: number; // 1 to 5
  psychFamilySupportScore: number; // 1 to 5
}

export interface PindahKotaOutput {
  recommendation: 'MOVE' | 'STAY' | 'NEUTRAL';
  bottomLineText: string;
  nominalSalaryIncreasePercent: number;
  realPurchasingPowerIncreasePercent: number;
  currentMonthlySavings: number;
  targetEstimatedMonthlySavings: number;
  netSavingsDiffMonthly: number;
  tradeoffs: {
    movePros: string[];
    moveCons: string[];
    keySensitivities: string[];
    primaryRisk: string;
  };
  assumptionsUsed: {
    colRatio: string;
    estimatedTargetExpenses: string;
    relocationPaybackMonths: string;
  };
}

export function calculatePindahKota(input: PindahKotaInput): PindahKotaOutput {
  const currentCity = CITY_DEFAULTS[input.currentCityCode] || CITY_DEFAULTS['bandung'];
  const targetCity = CITY_DEFAULTS[input.targetCityCode] || CITY_DEFAULTS['jakarta'];

  const nominalSalaryIncreasePercent = ((input.offeredSalary - input.currentSalary) / input.currentSalary) * 100;

  // Cost of living ratio adjustment
  const colRatio = targetCity.costOfLivingIndex / currentCity.costOfLivingIndex;
  
  // Calculate routine homecoming travel expense amortized monthly
  const homecomingVisits = input.annualHomecomingVisitsCount ?? 4;
  const visitCost = input.homecomingVisitCost ?? 1500000;
  const monthlyHomecomingAllowance = (homecomingVisits * visitCost) / 12;

  // Estimate new monthly expense based on COL index & rent differences + homecoming allowance
  const estimatedTargetExpenses = (input.currentMonthlyExpense * colRatio) + monthlyHomecomingAllowance;

  const currentMonthlySavings = input.currentSalary - input.currentMonthlyExpense;
  const targetEstimatedMonthlySavings = input.offeredSalary - estimatedTargetExpenses;

  const netSavingsDiffMonthly = targetEstimatedMonthlySavings - currentMonthlySavings;

  // Real purchasing power of new salary in current city terms
  const realSalaryInCurrentTerms = input.offeredSalary / colRatio;
  const realPurchasingPowerIncreasePercent = ((realSalaryInCurrentTerms - input.currentSalary) / input.currentSalary) * 100;

  const relocationPaybackMonths = netSavingsDiffMonthly > 0 ? 
    (input.oneTimeRelocationCost / netSavingsDiffMonthly) : 99;

  let recommendation: 'MOVE' | 'STAY' | 'NEUTRAL' = 'NEUTRAL';
  let bottomLineText = '';

  if (netSavingsDiffMonthly > 2000000 && realPurchasingPowerIncreasePercent > 10) {
    if (input.psychAdaptabilityScore <= 2 && input.psychFamilySupportScore <= 2) {
      recommendation = 'NEUTRAL';
      bottomLineText = `Secara finansial kepindahan ke ${targetCity.cityName} memberi tambahan tabungan bersih Rp ${(netSavingsDiffMonthly / 1e6).toFixed(1)} jt/bulan, tetapi tantangan adaptasi sosial & dukungan keluarga memerlukan pertimbangan matang.`;
    } else {
      recommendation = 'MOVE';
      bottomLineText = `PINDAH KOTA direkomendasikan. Kenaikan gaji nominal +${nominalSalaryIncreasePercent.toFixed(0)}% menutupi kenaikan biaya hidup di ${targetCity.cityName} dan meningkatkan tabungan bersih Rp ${(netSavingsDiffMonthly / 1e6).toFixed(1)} jt/bulan.`;
    }
  } else if (netSavingsDiffMonthly <= 500000) {
    recommendation = 'STAY';
    bottomLineText = `BERTAHAN DI ${currentCity.cityName.toUpperCase()} LEBIH RASIONAL. Meskipun gaji nominal naik +${nominalSalaryIncreasePercent.toFixed(0)}%, kenaikan biaya hidup di ${targetCity.cityName} membuat sisa tabungan riil Anda hanya berubah tipis (Rp ${(netSavingsDiffMonthly / 1e6).toFixed(1)} jt/bulan).`;
  } else {
    recommendation = 'NEUTRAL';
    bottomLineText = `Kenaikan sisa tabungan bersih sekitar Rp ${(netSavingsDiffMonthly / 1e6).toFixed(1)} jt/bulan. Keputusan tergantung pada potensi pertumbuhan karir jangka panjang di ${targetCity.cityName}.`;
  }

  return {
    recommendation,
    bottomLineText,
    nominalSalaryIncreasePercent,
    realPurchasingPowerIncreasePercent,
    currentMonthlySavings,
    targetEstimatedMonthlySavings,
    netSavingsDiffMonthly,
    tradeoffs: {
      movePros: [
        `Peningkatan daya beli riil sebesar +${realPurchasingPowerIncreasePercent.toFixed(1)}% setelah penyesuaian biaya hidup`,
        `Tambahan kapasitas tabungan bersih Rp ${(netSavingsDiffMonthly / 1e6).toFixed(1)} jt per bulan`,
        `Akses ke ekosistem industri dan peluang karir lebih luas di ${targetCity.cityName}`
      ],
      moveCons: [
        `Kenaikan biaya hidup & sewa tempat tinggal sebesar ${(colRatio * 100 - 100).toFixed(0)}%`,
        `Modal relokasi awal sebesar Rp ${(input.oneTimeRelocationCost / 1e6).toFixed(1)} juta`,
        `Biaya sosial & emosional adaptasi lingkungan baru`
      ],
      keySensitivities: [
        `Realisasi biaya sewa kamar/apartemen di lokasi kerja ${targetCity.cityName}`,
        `Frekuensi & biaya pulang kampung (mudik/visiting family)`,
        `Masa komitmen kerja minimal di kota baru (target minimal ${Math.ceil(relocationPaybackMonths)} bulan)`
      ],
      primaryRisk: relocationPaybackMonths > 6 ? 
        'Membutuhkan waktu >6 bulan hanya untuk mengembalikan biaya awal relokasi.' : 
        'Perbedaan biaya hidup tak terduga menggerus kenaikan gaji nominal.'
    },
    assumptionsUsed: {
      colRatio: `Indeks Biaya Hidup ${targetCity.cityName} (${targetCity.costOfLivingIndex}) vs ${currentCity.cityName} (${currentCity.costOfLivingIndex}) = ${colRatio.toFixed(2)}x`,
      estimatedTargetExpenses: `Rp ${(estimatedTargetExpenses / 1e6).toFixed(2)} jt/bulan`,
      relocationPaybackMonths: `${relocationPaybackMonths.toFixed(1)} bulan`
    }
  };
}
