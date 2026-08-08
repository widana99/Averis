export interface S2Input {
  currentSalary: number; // e.g. 12,000,000
  s2TuitionTotal: number; // e.g. 140,000,000
  s2DurationYears: number; // 1.5 or 2
  isFullTimeS2: boolean;
  expectedPostGradSalaryBoostPercent: number; // e.g. 50 (50% boost)
  workAnnualRaisePercent: number; // e.g. 8 (8% raise per year if working)
  hasScholarship: boolean;
  scholarshipCoveragePercent: number; // e.g. 100 or 50
  researchAndThesisCost?: number; // Biaya Riset, Tesis, & Wisuda e.g. 15,000,000
  studentBooksSoftwareCost?: number; // Jurnal, Buku, & Software e.g. 5,000,000
  // Psych Inputs
  psychAcademicMotivation: number; // 1 to 5
  psychCareerField: 'ACADEMIC_GOVT' | 'TECH_BUSINESS' | 'CREATIVE_GENERAL';
}

export interface S2Output {
  recommendation: 'S2_NOW' | 'WORK_FIRST' | 'PARTTIME_S2';
  bottomLineText: string;
  totalS2InvestmentCost: number; // Tuition + Lost Salary
  paybackPeriodYears: number;
  netIncome5YWorkOnly: number;
  netIncome5YS2: number;
  tradeoffs: {
    s2Pros: string[];
    s2Cons: string[];
    keySensitivities: string[];
    primaryRisk: string;
  };
  assumptionsUsed: {
    tuitionEffective: string;
    lostSalaryTotal: string;
    postGradSalary: string;
  };
}

export function calculateS2VsKerja(input: S2Input): S2Output {
  const actualTuition = input.hasScholarship ? 
    input.s2TuitionTotal * (1 - input.scholarshipCoveragePercent / 100) : input.s2TuitionTotal;

  const researchCost = input.researchAndThesisCost ?? 12000000;
  const booksSoftwareCost = input.studentBooksSoftwareCost ?? 4000000;

  // Lost Salary Calculation for full time
  const lostSalaryTotal = input.isFullTimeS2 ? 
    (input.currentSalary * 12 * input.s2DurationYears) : 0;

  const totalS2InvestmentCost = actualTuition + researchCost + booksSoftwareCost + lostSalaryTotal;

  // 5-Year Cumulative Salary Calculation
  // Scenario A: Stay at work for 5 years
  let cumulativeWorkOnly = 0;
  let salaryWorkOnly = input.currentSalary;
  for (let y = 1; y <= 5; y++) {
    cumulativeWorkOnly += salaryWorkOnly * 12;
    salaryWorkOnly *= (1 + input.workAnnualRaisePercent / 100);
  }

  // Scenario B: Take S2, then work remaining years
  let cumulativeS2 = -actualTuition; // minus tuition out of pocket
  let salaryPostS2 = input.currentSalary * (1 + input.expectedPostGradSalaryBoostPercent / 100);

  for (let y = 1; y <= 5; y++) {
    if (y <= input.s2DurationYears) {
      if (!input.isFullTimeS2) {
        // Part time S2: keep working
        cumulativeS2 += (input.currentSalary * 12);
      }
    } else {
      // Working post-S2
      cumulativeS2 += (salaryPostS2 * 12);
      salaryPostS2 *= (1 + input.workAnnualRaisePercent / 100);
    }
  }

  const netDiff5Y = cumulativeS2 - cumulativeWorkOnly;
  
  // Calculate payback period (years needed post-graduation to recoup total investment)
  const annualSalaryDiffPostGrad = (input.currentSalary * (1 + input.expectedPostGradSalaryBoostPercent / 100) * 12) - (input.currentSalary * 12);
  const paybackPeriodYears = annualSalaryDiffPostGrad > 0 ? 
    (totalS2InvestmentCost / annualSalaryDiffPostGrad) + input.s2DurationYears : 99;

  let recommendation: 'S2_NOW' | 'WORK_FIRST' | 'PARTTIME_S2' = 'WORK_FIRST';
  let bottomLineText = '';

  if (input.psychCareerField === 'ACADEMIC_GOVT') {
    recommendation = 'S2_NOW';
    bottomLineText = `Untuk sektor Akademik/Pemerintahan, gelar S2 adalah prasyarat struktur karir. S2 disarankan diambil sekarang, terutama jika ada beasiswa.`;
  } else if (netDiff5Y > 50000000 && paybackPeriodYears <= 4) {
    recommendation = 'S2_NOW';
    bottomLineText = `S2 memberikan hasil finansial bersih Rp ${(netDiff5Y / 1e6).toFixed(1)} juta lebih tinggi dalam 5 tahun dengan Payback Period ${paybackPeriodYears.toFixed(1)} tahun.`;
  } else if (!input.isFullTimeS2 || input.hasScholarship) {
    recommendation = 'PARTTIME_S2';
    bottomLineText = `Dengan skenario Beasiswa / S2 Kelas Eksekutif (sambil kerja), Anda menghindari lost salary Rp ${(lostSalaryTotal / 1e6).toFixed(0)} jt dan memperoleh Payback Period ideal.`;
  } else {
    recommendation = 'WORK_FIRST';
    bottomLineText = `Dalam horizon 5 tahun, tetap KERJA DULU lebih rasional secara finansial. Total modal S2 (tuition + lost salary Rp ${(totalS2InvestmentCost / 1e6).toFixed(0)} jt) membutuhkan >${paybackPeriodYears.toFixed(1)} tahun untuk impas.`;
  }

  return {
    recommendation,
    bottomLineText,
    totalS2InvestmentCost,
    paybackPeriodYears,
    netIncome5YWorkOnly: cumulativeWorkOnly,
    netIncome5YS2: cumulativeS2,
    tradeoffs: {
      s2Pros: [
        `Kenaikan jenjang karir & ceiling posisi pimpinan pasca lulus`,
        `Perluasan jejaring alumni & pembukaan akses industri premium`,
        `Keahlian teoritis mendalam yang sulit didapat dari pekerjaan harian`
      ],
      s2Cons: [
        `Total modal terikat (termasuk lost salary) sebesar Rp ${(totalS2InvestmentCost / 1e6).toFixed(1)} juta`,
        `Kehilangan jam pengalaman kerja praktis 2 tahun di industri`,
        `Tidak ada jaminan otomatis kenaikan gaji bila industri tidak menghargai gelar`
      ],
      keySensitivities: [
        `Realisasi lompatan gaji pasca lulus (target minimal +${input.expectedPostGradSalaryBoostPercent}%)`,
        `Kemampuan mendapatkan Beasiswa penuh vs bayar mandiri`,
        `Kesesuaian spesialisasi S2 dengan kebutuhan pasar kerja 2 tahun mendatang`
      ],
      primaryRisk: paybackPeriodYears > 4.5 ? 
        'Payback period sangat panjang (>4.5 tahun). Berisiko merugi bila Anda pindah industri non-gelar.' : 
        'Lost salary menekan akumulasi aset awal karir Anda.'
    },
    assumptionsUsed: {
      tuitionEffective: `Rp ${(actualTuition / 1e6).toFixed(1)} juta ${input.hasScholarship ? `(Beasiswa ${input.scholarshipCoveragePercent}%)` : '(Biaya Sendiri)'}`,
      lostSalaryTotal: `Rp ${(lostSalaryTotal / 1e6).toFixed(1)} juta`,
      postGradSalary: `Rp ${((input.currentSalary * (1 + input.expectedPostGradSalaryBoostPercent / 100)) / 1e6).toFixed(1)} jt/bulan`
    }
  };
}
