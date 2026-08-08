/**
 * Box-Muller transform for generating standard normal random variables
 */
function randomGaussian(mean: number, stdDev: number): number {
  let u1 = 0, u2 = 0;
  while (u1 === 0) u1 = Math.random();
  while (u2 === 0) u2 = Math.random();
  const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  return mean + z0 * stdDev;
}

export interface MonteCarloResult {
  trialsCount: number;
  winRatePercent: number; // Percentage of trials where Option A outperforms Option B
  meanDifference: number;
  medianDifference: number;
  p5Difference: number;  // 5th percentile (downside worst case)
  p95Difference: number; // 95th percentile (upside best case)
  riskOfLossPercent: number; // Probability of losing money / underperforming
  distributionSamples: number[]; // 50 sample points for histogram visualization
}

/**
 * Generic Monte Carlo simulation runner for KPR vs Sewa
 */
export function runMonteCarloKprSewa(
  baseHomePrice: number,
  baseDpPercent: number,
  baseFixedRate: number,
  fixedYears: number,
  baseFloatingRate: number,
  tenorYears: number,
  baseMonthlyRent: number,
  baseAppreciationRate: number,
  baseRentGrowthRate: number,
  baseInvestmentReturnRate: number,
  numTrials = 1000
): MonteCarloResult {
  const results: number[] = [];
  let optionAWinCount = 0;

  for (let i = 0; i < numTrials; i++) {
    // Sample stochastic parameters around baseline defaults
    const sampledAppreciation = Math.max(0.01, randomGaussian(baseAppreciationRate, 0.015));
    const sampledFloatingRate = Math.max(0.04, randomGaussian(baseFloatingRate, 0.012));
    const sampledRentGrowth = Math.max(0.01, randomGaussian(baseRentGrowthRate, 0.01));
    const sampledInvReturn = Math.max(0.02, randomGaussian(baseInvestmentReturnRate, 0.025));

    // Run 10-Year simulation
    const dpAmount = baseHomePrice * (baseDpPercent / 100);
    const loanPrincipal = baseHomePrice - dpAmount;
    const totalMonths = tenorYears * 12;
    const fixedMonths = fixedYears * 12;

    const monthlyRateFixed = baseFixedRate / 12;
    const monthlyCicilanFixed = 
      (loanPrincipal * monthlyRateFixed * Math.pow(1 + monthlyRateFixed, totalMonths)) / 
      (Math.pow(1 + monthlyRateFixed, totalMonths) - 1);

    // Remaining principal after fixed period
    let remainingPrincipal = loanPrincipal;
    for (let m = 1; m <= fixedMonths; m++) {
      const interest = remainingPrincipal * monthlyRateFixed;
      remainingPrincipal -= (monthlyCicilanFixed - interest);
    }

    const remainingMonths = totalMonths - fixedMonths;
    const monthlyRateFloating = sampledFloatingRate / 12;
    const monthlyCicilanFloating = remainingMonths > 0 ?
      (remainingPrincipal * monthlyRateFloating * Math.pow(1 + monthlyRateFloating, remainingMonths)) / 
      (Math.pow(1 + monthlyRateFloating, remainingMonths) - 1) : monthlyCicilanFixed;

    let homeValue = baseHomePrice;
    let remainingLoan = loanPrincipal;
    let rentPortfolio = dpAmount;
    let currentRentMonthly = baseMonthlyRent;

    const monthlyApprec = sampledAppreciation / 12;
    const monthlyInv = sampledInvReturn / 12;

    for (let m = 1; m <= 120; m++) {
      homeValue *= (1 + monthlyApprec);
      const isFixed = m <= fixedMonths;
      const currentCicilan = isFixed ? monthlyCicilanFixed : monthlyCicilanFloating;
      const currentRate = isFixed ? monthlyRateFixed : monthlyRateFloating;

      if (remainingLoan > 0) {
        const interest = remainingLoan * currentRate;
        remainingLoan = Math.max(0, remainingLoan - (currentCicilan - interest));
      }

      if (m > 1 && m % 12 === 1) {
        currentRentMonthly *= (1 + sampledRentGrowth);
      }

      rentPortfolio *= (1 + monthlyInv);
      const deltaInvest = (currentCicilan + (homeValue * 0.001)) - currentRentMonthly;
      rentPortfolio += deltaInvest;
    }

    const kprNetWorth = homeValue - remainingLoan;
    const sewaNetWorth = rentPortfolio;
    const diff = kprNetWorth - sewaNetWorth;

    results.push(diff);
    if (diff > 0) optionAWinCount++;
  }

  // Sort results for percentile metrics
  results.sort((a, b) => a - b);

  const winRatePercent = (optionAWinCount / numTrials) * 100;
  const sum = results.reduce((acc, v) => acc + v, 0);
  const meanDifference = sum / numTrials;
  const medianDifference = results[Math.floor(numTrials * 0.5)];
  const p5Difference = results[Math.floor(numTrials * 0.05)];
  const p95Difference = results[Math.floor(numTrials * 0.95)];
  const riskOfLossPercent = 100 - winRatePercent;

  // Downsample to 50 visualization points
  const step = Math.floor(numTrials / 50);
  const distributionSamples = Array.from({ length: 50 }, (_, idx) => results[idx * step]);

  return {
    trialsCount: numTrials,
    winRatePercent,
    meanDifference,
    medianDifference,
    p5Difference,
    p95Difference,
    riskOfLossPercent,
    distributionSamples
  };
}
