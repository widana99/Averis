export interface FreelanceInput {
  fullTimeSalary: number; // e.g. 14,000,000
  fullTimeBenefitsValue: number; // THR + Insurance value monthly e.g. 2,500,000
  freelanceGrossMonthlyRevenue: number; // e.g. 22,000,000
  freelanceOperatingCosts: number; // e.g. 2,000,000
  freelanceHealthInsuranceCost: number; // e.g. 1,200,000
  incomeVolatilityPercent: number; // e.g. 25 (25% fluctuation)
  softwareSubscriptionsCost?: number; // Figma/Adobe/Cloud Subscriptions e.g. 500,000
  bpjsBpuCost?: number; // BPJS Ketenagakerjaan BPU (JKK/JKM/JHT) e.g. 200,000
  // Psych Inputs
  psychRiskTolerance: number; // 1 to 5
  psychAutonomyNeed: number; // 1 to 5
}

export interface FreelanceOutput {
  recommendation: 'FREELANCE' | 'FULL_TIME' | 'NEUTRAL';
  bottomLineText: string;
  fullTimeTotalValueMonthly: number;
  freelanceNetIncomeMonthly: number;
  freelanceRiskAdjustedIncome: number;
  netIncomeDifferenceMonthly: number;
  tradeoffs: {
    freelancePros: string[];
    freelanceCons: string[];
    keySensitivities: string[];
    primaryRisk: string;
  };
  assumptionsUsed: {
    fullTimeCompensationTotal: string;
    freelanceOperatingCosts: string;
    volatilityDiscount: string;
  };
}

export function calculateFreelanceVsFullTime(input: FreelanceInput): FreelanceOutput {
  const fullTimeTotalValueMonthly = input.fullTimeSalary + input.fullTimeBenefitsValue;

  const softwareCost = input.softwareSubscriptionsCost ?? 400000;
  const bpuCost = input.bpjsBpuCost ?? 200000;
  const thrReserve = Math.round(input.fullTimeSalary / 12); // THR Reserve saved monthly

  // Gross revenue minus operational costs, software, insurance, BPJS BPU, and THR reserve
  const totalFreelanceExpenses = input.freelanceOperatingCosts + 
    input.freelanceHealthInsuranceCost + 
    softwareCost + 
    bpuCost + 
    thrReserve;

  const freelanceNetIncomeMonthly = input.freelanceGrossMonthlyRevenue - totalFreelanceExpenses;

  // Apply volatility discount (buffer for bench time / dry spells)
  const volatilityFactor = 1 - (input.incomeVolatilityPercent / 100 * 0.5);
  const freelanceRiskAdjustedIncome = freelanceNetIncomeMonthly * volatilityFactor;

  const netIncomeDifferenceMonthly = freelanceRiskAdjustedIncome - fullTimeTotalValueMonthly;

  let recommendation: 'FREELANCE' | 'FULL_TIME' | 'NEUTRAL' = 'NEUTRAL';
  let bottomLineText = '';

  if (netIncomeDifferenceMonthly > 3000000 && input.psychRiskTolerance >= 3) {
    recommendation = 'FREELANCE';
    bottomLineText = `FREELANCE LEBIH MENGUNTUNGKAN. Pendapatan bersih terdistribusi (pasca diskon volatilitas) unggul Rp ${(netIncomeDifferenceMonthly / 1e6).toFixed(1)} jt/bulan dibanding kompensasi total full-time.`;
  } else if (freelanceNetIncomeMonthly < fullTimeTotalValueMonthly) {
    recommendation = 'FULL_TIME';
    bottomLineText = `FULL-TIME LEBIH AMAN DAN BERGUNA. Omset freelance Rp ${(input.freelanceGrossMonthlyRevenue / 1e6).toFixed(1)} jt/bulan pasca dikurangi biaya operasional & BPJS mandiri masih di bawah kompensasi total karyawan.`;
  } else {
    if (input.psychAutonomyNeed >= 4) {
      recommendation = 'FREELANCE';
      bottomLineText = `Pendapatan bersih berada di angka seimbang (selisih Rp ${(netIncomeDifferenceMonthly / 1e6).toFixed(1)} jt/bulan), tetapi kebutuhan otonomi kerja tinggi Anda menjadikan FREELANCE pilihan menarik.`;
    } else {
      recommendation = 'FULL_TIME';
      bottomLineText = `Secara finansial seimbang, namun stabilitas gaji rutin, THR, dan kepastian tunjangan kesehatan kantor membuat FULL-TIME lebih aman untuk profil risiko Anda.`;
    }
  }

  return {
    recommendation,
    bottomLineText,
    fullTimeTotalValueMonthly,
    freelanceNetIncomeMonthly,
    freelanceRiskAdjustedIncome,
    netIncomeDifferenceMonthly,
    tradeoffs: {
      freelancePros: [
        `Otonomi penuh atas jadwal kerja, lokasi, dan pilihan klien`,
        `Potensi pendapatan tanpa ceiling terbatas gaji korporasi`,
        `Kemampuan memperhitungkan biaya operasional sebagai beban pajak usaha`
      ],
      freelanceCons: [
        `Volatilitas arus kas dan risiko periode sepi klien (dry spell)`,
        `Wajib mengurus & membayar BPJS Kesehatan, Ketenagakerjaan, dan Asuransi Swasta secara mandiri (Rp ${(input.freelanceHealthInsuranceCost / 1e6).toFixed(1)} jt/bln)`,
        `Beban administrasi penagihan invoice, negosiasi kontrak, dan pemasaran mandiri`
      ],
      keySensitivities: [
        `Retensi klien utama & diversi portofolio proyek`,
        `Kedisiplinan menyisihkan 20-30% omset untuk dana cadangan bench time`,
        `Efisiensi biaya operasional tools & tempat kerja`
      ],
      primaryRisk: input.incomeVolatilityPercent >= 30 ? 
        'Volatilitas omset tinggi (>30%). Tanpa dana darurat minimal 9 bulan, gejolak invoice bisa mengganggu arus kas harian.' : 
        'Kehilangan nilai fasilitas THR & bonus tahunan yang tidak dikompensasi di rate harian.'
    },
    assumptionsUsed: {
      fullTimeCompensationTotal: `Rp ${(fullTimeTotalValueMonthly / 1e6).toFixed(2)} jt/bulan (termasuk THR & Benefit)`,
      freelanceOperatingCosts: `Rp ${((input.freelanceOperatingCosts + input.freelanceHealthInsuranceCost) / 1e6).toFixed(2)} jt/bulan`,
      volatilityDiscount: `Diskon Keamanan Arus Kas ${input.incomeVolatilityPercent}%`
    }
  };
}
