import { CITY_DEFAULTS } from '../data/cityDefaults';

export interface KprSewaInput {
  homePrice: number; // e.g. 900,000,000
  dpPercent: number; // e.g. 20
  interestFixedRate: number; // e.g. 0.055 (5.5%)
  fixedYears: number; // 1, 3, or 5
  interestFloatingRate: number; // e.g. 0.105 (10.5%)
  tenorYears: number; // 10, 15, 20
  monthlyRent: number; // e.g. 3,500,000
  cityCode: string;
  investmentReturnRate: number; // e.g. 0.07 (7%)
  monthlyIPL?: number; // Iuran Pengelolaan Lingkungan (IPL / Sampah / Security) e.g. 500,000
  annualPBBTax?: number; // Pajak PBB Tahunan e.g. 1,500,000
  realisticLivingCostTotal?: number; // Total biaya hidup harian/bulanan
  // Psych Inputs
  psychRiskTolerance: number; // 1 (sangat aman) to 5 (siap risiko)
  psychMobilityPreference: number; // 1 (pasti menetap) to 5 (suka pindah)
}

export interface KprSewaOutput {
  recommendation: 'BUY' | 'RENT' | 'NEUTRAL';
  bottomLineText: string;
  netWorthDiff10Y: number; // Positive means Buy is better, negative means Rent is better
  kprNetWorth10Y: number;
  sewaNetWorth10Y: number;
  monthlyCicilanFixed: number;
  monthlyCicilanFloating: number;
  monthlyRealKprOutlay: number; // Cicilan + IPL + PBB + Maintenance
  tradeoffs: {
    buyPros: string[];
    buyCons: string[];
    keySensitivities: string[];
    primaryRisk: string;
  };
  assumptionsUsed: {
    propertyAppreciation: string;
    rentGrowth: string;
    investmentReturn: string;
    cityRef: string;
    realOutlayNotice: string;
  };
}

export function calculateKprVsSewa(input: KprSewaInput): KprSewaOutput {
  const city = CITY_DEFAULTS[input.cityCode] || CITY_DEFAULTS['jakarta'];
  
  const dpAmount = input.homePrice * (input.dpPercent / 100);
  const loanPrincipal = input.homePrice - dpAmount;
  
  // Realistic IPL & PBB Defaults
  const iplMonthly = input.monthlyIPL ?? Math.round(input.homePrice * 0.0005); // 0.05% per month IPL default
  const pbbMonthly = Math.round((input.annualPBBTax ?? (input.homePrice * 0.001)) / 12); // PBB monthly portion
  
  // Calculate KPR Monthly Installment (Fixed & Floating)
  const monthlyRateFixed = input.interestFixedRate / 12;
  const totalMonths = input.tenorYears * 12;
  
  // PMT Formula: P * r * (1+r)^n / ((1+r)^n - 1)
  const monthlyCicilanFixed = 
    (loanPrincipal * monthlyRateFixed * Math.pow(1 + monthlyRateFixed, totalMonths)) / 
    (Math.pow(1 + monthlyRateFixed, totalMonths) - 1);

  // Floating PMT after fixed period
  const fixedMonths = input.fixedYears * 12;
  // Calculate remaining principal after fixed period
  let remainingPrincipal = loanPrincipal;
  for (let m = 1; m <= fixedMonths; m++) {
    const interestPayment = remainingPrincipal * monthlyRateFixed;
    const principalPayment = monthlyCicilanFixed - interestPayment;
    remainingPrincipal -= principalPayment;
  }
  
  const remainingMonths = totalMonths - fixedMonths;
  const monthlyRateFloating = input.interestFloatingRate / 12;
  const monthlyCicilanFloating = remainingMonths > 0 ? 
    (remainingPrincipal * monthlyRateFloating * Math.pow(1 + monthlyRateFloating, remainingMonths)) / 
    (Math.pow(1 + monthlyRateFloating, remainingMonths) - 1) : monthlyCicilanFixed;

  const monthlyRealKprOutlay = monthlyCicilanFixed + iplMonthly + pbbMonthly;

  // 10-Year Horizon Simulation (120 months)
  let homeValue = input.homePrice;
  let remainingLoan = loanPrincipal;
  let kprTotalPaid = dpAmount + (input.homePrice * 0.05); // Include 5% initial closing costs
  
  // Track Rent portfolio
  let rentPortfolio = dpAmount; // DP invested in rent scenario
  let currentRentMonthly = input.monthlyRent;
  
  const monthlyInvRate = input.investmentReturnRate / 12;
  const monthlyApprecRate = city.homePriceGrowthRate / 12;

  for (let month = 1; month <= 120; month++) {
    // 1. Update Home Value
    homeValue *= (1 + monthlyApprecRate);
    
    // 2. KPR Payment
    const isFixed = month <= fixedMonths;
    const currentCicilan = isFixed ? monthlyCicilanFixed : monthlyCicilanFloating;
    const currentCicilanOutlay = currentCicilan + iplMonthly + pbbMonthly + (homeValue * 0.0005); // Include IPL, PBB & maintenance
    const currentMonthlyRate = isFixed ? monthlyRateFixed : monthlyRateFloating;
    
    kprTotalPaid += currentCicilanOutlay;
    
    if (remainingLoan > 0) {
      const interest = remainingLoan * currentMonthlyRate;
      const principal = currentCicilan - interest;
      remainingLoan = Math.max(0, remainingLoan - principal);
    }

    // 3. Rent & Investment Scenario
    if (month > 1 && month % 12 === 1) {
      currentRentMonthly *= (1 + city.rentGrowthRate);
    }
    
    rentPortfolio *= (1 + monthlyInvRate);
    const deltaInvest = currentCicilanOutlay - currentRentMonthly;
    rentPortfolio += deltaInvest;
  }

  // Net Worth at 10Y
  const kprNetWorth10Y = homeValue - remainingLoan;
  const sewaNetWorth10Y = rentPortfolio;
  const netWorthDiff10Y = kprNetWorth10Y - sewaNetWorth10Y;

  // Psych adjustments
  let recommendation: 'BUY' | 'RENT' | 'NEUTRAL' = 'NEUTRAL';
  let bottomLineText = '';

  const threshold = input.homePrice * 0.05; // 5% threshold
  if (netWorthDiff10Y > threshold) {
    if (input.psychMobilityPreference >= 4) {
      recommendation = 'RENT';
      bottomLineText = `Secara finansial murni KPR unggul Rp ${(netWorthDiff10Y / 1e6).toFixed(1)} juta, tetapi preferensi fleksibilitas Anda yang tinggi membuat SEWA lebih selaras dengan gaya hidup Anda.`;
    } else {
      recommendation = 'BUY';
      bottomLineText = `Dalam skenario 10 tahun di ${city.cityName}, KPR secara finansial unggul sekitar Rp ${(netWorthDiff10Y / 1e6).toFixed(1)} juta atas Sewa.`;
    }
  } else if (netWorthDiff10Y < -threshold) {
    recommendation = 'RENT';
    bottomLineText = `Sewa + Investasi selisih modal menghasilkan kekayaan bersih Rp ${(Math.abs(netWorthDiff10Y) / 1e6).toFixed(1)} juta lebih tinggi daripada KPR dalam 10 tahun.`;
  } else {
    recommendation = 'NEUTRAL';
    bottomLineText = `Hasil finansial KPR dan Sewa hampir seimbang (selisih < 5%). Keputusan ideal ditentukan oleh kebutuhan stabilitas vs fleksibilitas tempat tinggal Anda.`;
  }

  return {
    recommendation,
    bottomLineText,
    netWorthDiff10Y,
    kprNetWorth10Y,
    sewaNetWorth10Y,
    monthlyCicilanFixed,
    monthlyCicilanFloating,
    monthlyRealKprOutlay,
    tradeoffs: {
      buyPros: [
        `Membangun ekuitas properti riil di ${city.cityName}`,
        `Kepastian tempat tinggal jangka panjang tanpa risiko kenaikan sewa`,
        `Perlindungan terhadap inflasi harga properti lokal (${(city.homePriceGrowthRate * 100).toFixed(1)}%/thn)`
      ],
      buyCons: [
        `Cicilan melonjak ke Rp ${(monthlyCicilanFloating / 1e6).toFixed(2)} jt/bln saat memasuki masa bunga floating`,
        `Keterikatan modal DP sebesar Rp ${(dpAmount / 1e6).toFixed(0)} jt yang tidak fleksibel`,
        `Beban IPL, PBB Tahunan & perawatan rumah riil ~Rp ${(iplMonthly / 1e3).toFixed(0)}rb/bln`
      ],
      keySensitivities: [
        `Lonjakan suku bunga floating pasca tahun ke-${input.fixedYears}`,
        `Pertumbuhan harga properti riil vs return investasi pasar modal (${(input.investmentReturnRate * 100).toFixed(1)}%)`,
        `Tingkat kepastian menetap di ${city.cityName} minimal 7-10 tahun`
      ],
      primaryRisk: input.fixedYears <= 3 ? 
        'Masa bunga fixed relatif singkat (≤3 thn), sangat rentan terhadap gejolak suku bunga perbankan.' : 
        'Risiko likuiditas properti bila Anda mendadak harus relokasi pekerjaan sebelum tahun ke-7.'
    },
    assumptionsUsed: {
      propertyAppreciation: `${(city.homePriceGrowthRate * 100).toFixed(1)}% per tahun`,
      rentGrowth: `${(city.rentGrowthRate * 100).toFixed(1)}% per tahun`,
      investmentReturn: `${(input.investmentReturnRate * 100).toFixed(1)}% per tahun (Reksa Dana / SBN)`,
      cityRef: `${city.cityName} (${city.sourceRef})`,
      realOutlayNotice: `KPR termasuk estimasi IPL Rp ${(iplMonthly / 1e3).toFixed(0)}rb/bln & PBB Rp ${(pbbMonthly / 1e3).toFixed(0)}rb/bln`
    }
  };
}
