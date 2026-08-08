import { KprSewaInput, calculateKprVsSewa } from './kprSewaEngine';
import { S2Input, calculateS2VsKerja } from './s2Engine';

export interface TippingPointInsight {
  parameterName: string;
  currentValueText: string;
  tippingPointValueText: string;
  explanation: string;
  sensitivityStatus: 'HIGH' | 'MODERATE' | 'LOW';
}

/**
 * Solves for the exact floating interest rate where Buy and Rent Net Worth are equal
 */
export function solveKprFloatingRateTippingPoint(input: KprSewaInput): TippingPointInsight {
  let low = 0.04;
  let high = 0.25; // 25% max interest rate search
  let exactRate = input.interestFloatingRate;

  for (let i = 0; i < 30; i++) {
    const mid = (low + high) / 2;
    const testInput = { ...input, interestFloatingRate: mid };
    const res = calculateKprVsSewa(testInput);

    if (res.netWorthDiff10Y > 0) {
      // Buy is still better, floating rate can go higher
      low = mid;
    } else {
      // Rent became better, floating rate is too high
      high = mid;
    }
  }

  exactRate = (low + high) / 2;
  const currentFloating = input.interestFloatingRate;
  const delta = exactRate - currentFloating;

  let sensitivityStatus: 'HIGH' | 'MODERATE' | 'LOW' = 'MODERATE';
  if (Math.abs(delta) < 0.015) sensitivityStatus = 'HIGH';
  else if (Math.abs(delta) > 0.04) sensitivityStatus = 'LOW';

  return {
    parameterName: 'Suku Bunga Floating KPR',
    currentValueText: `${(currentFloating * 100).toFixed(1)}%`,
    tippingPointValueText: `${(exactRate * 100).toFixed(1)}%`,
    explanation: exactRate > currentFloating ? 
      `KPR tetap lebih menguntungkan selama suku bunga floating tidak melonjak melebihi ${(exactRate * 100).toFixed(1)}%.` :
      `Sewa sudah lebih untung pada tingkat bunga floating saat ini. KPR baru impas jika bunga floating bisa turun ke ${(exactRate * 100).toFixed(1)}%.`,
    sensitivityStatus
  };
}

/**
 * Solves for the exact post-graduation salary boost where S2 Net Income equals Work Only
 */
export function solveS2BoostTippingPoint(input: S2Input): TippingPointInsight {
  let low = 0.05; // 5% boost
  let high = 3.0; // 300% boost

  for (let i = 0; i < 30; i++) {
    const mid = (low + high) / 2;
    const testInput = { ...input, expectedPostGradSalaryBoostPercent: mid * 100 };
    const res = calculateS2VsKerja(testInput);

    if (res.netIncome5YS2 >= res.netIncome5YWorkOnly) {
      high = mid;
    } else {
      low = mid;
    }
  }

  const exactBoostPercent = ((low + high) / 2) * 100;
  const currentBoost = input.expectedPostGradSalaryBoostPercent;

  return {
    parameterName: 'Kenaikan Gaji Pasca S2',
    currentValueText: `+${currentBoost}%`,
    tippingPointValueText: `+${exactBoostPercent.toFixed(1)}%`,
    explanation: currentBoost >= exactBoostPercent ?
      `Target kenaikan gaji Anda (+${currentBoost}%) telah melampaui batas impas minimal (+${exactBoostPercent.toFixed(1)}%) dalam 5 tahun.` :
      `S2 membutuhkan lompatan gaji minimal +${exactBoostPercent.toFixed(1)}% pasca lulus untuk menutup biaya kuliah dan lost salary.`,
    sensitivityStatus: Math.abs(currentBoost - exactBoostPercent) < 10 ? 'HIGH' : 'MODERATE'
  };
}
