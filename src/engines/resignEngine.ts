export interface ResignInput {
  currentSalary: number; // e.g. 15,000,000
  monthlyExpenses: number; // e.g. 8,000,000
  liquidSavings: number; // e.g. 80,000,000
  expectedNewSalary: number; // e.g. 18,000,000
  monthsToNextJob: number; // e.g. 4 months
  hasAlternativeIncome: boolean; // e.g. side hustle / freelance
  monthlyAlternativeIncome: number; // e.g. 3,000,000
  mandatoryBpjsMonthly?: number; // BPJS Mandiri e.g. 150,000
  jobSearchQuotaMonthly?: number; // Kuota internet & transport interview e.g. 300,000
  // Psych Inputs
  psychBurnoutScore: number; // 1 (ringan) to 5 (sangat parah)
  psychRiskTolerance: number; // 1 (sangat takut) to 5 (berani risiko)
  psychCareerGoal: 'PIVOT' | 'SALARY_BOOST' | 'REST_RECOVERY';
}

export interface ResignOutput {
  recommendation: 'RESIGN_NOW' | 'PREPARE_RUNWAY' | 'STAY_EMPLOYED';
  bottomLineText: string;
  runwayMonths: number;
  remainingSavingsAfterSearch: number;
  safeRunwayThreshold: number; // Ideal minimum runway months
  burnoutStatusText: string;
  realMonthlyBurnRate: number;
  tradeoffs: {
    resignPros: string[];
    resignCons: string[];
    keySensitivities: string[];
    primaryRisk: string;
  };
  assumptionsUsed: {
    costPerMonth: string;
    jobSearchMonths: string;
    incomeGapTotal: string;
  };
}

export function calculateResignVsLanjut(input: ResignInput): ResignOutput {
  const bpjsCost = input.mandatoryBpjsMonthly ?? 150000;
  const quotaCost = input.jobSearchQuotaMonthly ?? 250000;
  const grossMonthlyBurn = input.monthlyExpenses + bpjsCost + quotaCost;

  const netMonthlyBurnRate = Math.max(
    1000000,
    grossMonthlyBurn - (input.hasAlternativeIncome ? input.monthlyAlternativeIncome : 0)
  );
  
  // Calculate total liquid runway in months
  const runwayMonths = input.liquidSavings / netMonthlyBurnRate;
  
  // Safe runway threshold calculation based on psych risk & job search expectations
  // Base 6 months + burnout recovery time (1-2 months if high burnout)
  const recoveryBuffer = input.psychBurnoutScore >= 4 ? 2 : (input.psychBurnoutScore === 3 ? 1 : 0);
  const safeRunwayThreshold = Math.max(6, input.monthsToNextJob + 3 + recoveryBuffer);

  const totalCostDuringSearch = netMonthlyBurnRate * input.monthsToNextJob;
  const remainingSavingsAfterSearch = input.liquidSavings - totalCostDuringSearch;

  let recommendation: 'RESIGN_NOW' | 'PREPARE_RUNWAY' | 'STAY_EMPLOYED' = 'STAY_EMPLOYED';
  let bottomLineText = '';

  if (runwayMonths >= safeRunwayThreshold) {
    if (input.psychBurnoutScore >= 4) {
      recommendation = 'RESIGN_NOW';
      bottomLineText = `Dengan runway ${runwayMonths.toFixed(1)} bulan dan tingkat burnout tinggi, RESIGN SEKARANG adalah keputusan rasional untuk menjaga kesehatan mental dan karir jangka panjang.`;
    } else {
      recommendation = 'RESIGN_NOW';
      bottomLineText = `Finansial Anda sangat solid (${runwayMonths.toFixed(1)} bulan runway). Anda berada di posisi tawar yang kuat untuk resign dan mencari peluang yang lebih baik.`;
    }
  } else if (runwayMonths >= input.monthsToNextJob + 1.5) {
    if (input.psychBurnoutScore >= 4) {
      recommendation = 'PREPARE_RUNWAY';
      bottomLineText = `Tingkat burnout Anda tinggi, namun runway saat ini (${runwayMonths.toFixed(1)} bulan) sedikit di bawah batas aman (${safeRunwayThreshold} bulan). Disarankan siapkan tabungan tambahan 1-2 bulan lagi sebelum mengajukan resign.`;
    } else {
      recommendation = 'STAY_EMPLOYED';
      bottomLineText = `Runway ${runwayMonths.toFixed(1)} bulan cukup untuk masa pencarian kerja, namun minim buffer darurat. Lebih aman bertahan sambil mencari pekerjaan baru (job hunting saat masih bekerja).`;
    }
  } else {
    recommendation = 'STAY_EMPLOYED';
    bottomLineText = `Runway finansial Anda saat ini (${runwayMonths.toFixed(1)} bulan) terlalu tipis untuk resign tanpa kepastian pekerjaan baru. Prioritaskan akumulasi dana darurat hingga minimal Rp ${(netMonthlyBurnRate * safeRunwayThreshold / 1e6).toFixed(0)} juta.`;
  }

  let burnoutStatusText = 'Tingkat burnout relatif rendah.';
  if (input.psychBurnoutScore === 5) burnoutStatusText = 'Sangat kritis (Severe Burnout) — membutuhkan jeda pemulihan total.';
  else if (input.psychBurnoutScore === 4) burnoutStatusText = 'Tinggi (High Stress) — mulai mempengaruhi produktivitas & kesehatan.';
  else if (input.psychBurnoutScore === 3) burnoutStatusText = 'Moderat — ada keletihan kerja berkala.';

  return {
    recommendation,
    bottomLineText,
    runwayMonths,
    remainingSavingsAfterSearch,
    safeRunwayThreshold,
    burnoutStatusText,
    realMonthlyBurnRate: netMonthlyBurnRate,
    tradeoffs: {
      resignPros: [
        `Menghentikan akumulasi stres dan memulihkan fokus mental`,
        `Ketersediaan waktu 100% untuk rebranding, wawancara, dan persiapan karir`,
        `Fleksibilitas penuh untuk mengambil peluang pivot atau training`
      ],
      resignCons: [
        `Pengurangan tabungan cair sebesar Rp ${(totalCostDuringSearch / 1e6).toFixed(1)} juta selama masa pencarian`,
        `Hilangnya fasilitas asuransi kesehatan kantor & benefit rutin`,
        `Potensi tekanan psikologis akibat hilangnya rutinitas harian`
      ],
      keySensitivities: [
        `Kecepatan pasar tenaga kerja merespons lamaran Anda (estimasi ${input.monthsToNextJob} bulan)`,
        `Pengeluaran tidak terduga selama periode non-aktif`,
        `Disiplin pengeluaran bulanan (target Rp ${(netMonthlyBurnRate / 1e6).toFixed(1)} jt/bln)`
      ],
      primaryRisk: remainingSavingsAfterSearch < (input.monthlyExpenses * 2) ?
        'Tabungan sisa pasca pencarian kerja sangat tipis, berisiko mengganggu dana darurat medis.' :
        'Durasi pencarian kerja membengkak lebih lama dari estimasi akibat kondisi ekonomi.'
    },
    assumptionsUsed: {
      costPerMonth: `Rp ${(netMonthlyBurnRate / 1e6).toFixed(2)} jt/bulan`,
      jobSearchMonths: `${input.monthsToNextJob} bulan (termasuk proses interview & offer)`,
      incomeGapTotal: `Rp ${(totalCostDuringSearch / 1e6).toFixed(1)} juta`
    }
  };
}
