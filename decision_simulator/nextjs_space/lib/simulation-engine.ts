import {
  UserProfile,
  JobOption,
  BusinessIdea,
  YearlySnapshot,
  PathResult,
  SimulationInput,
  SimulationResultData,
} from './types';

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function simulateJobPath(
  profile: UserProfile,
  job: JobOption,
  years: number,
  seed: number = 42
): PathResult {
  const rand = seededRandom(seed);
  const snapshots: YearlySnapshot[] = [];
  let wealth = -(profile?.debt ?? 0);
  let salary = job?.salary ?? 50000;
  let stress = (job?.stressLevel ?? 5) * 10;
  const growthRate = 0.02 + ((job?.growthPotential ?? 5) / 10) * 0.08;
  const baseExpenses = (profile?.income ?? 50000) * 0.6;
  let burnoutAccumulator = 0;

  for (let y = 1; y <= years; y++) {
    const marketVariance = 1 + (rand() - 0.5) * 0.15;
    salary = salary * (1 + growthRate) * marketVariance;
    const expenses = baseExpenses * (1 + 0.03 * y);
    const savings = salary - expenses;
    const investmentReturn = wealth > 0 ? wealth * (0.04 + rand() * 0.06) : 0;
    wealth += savings + investmentReturn;

    const stressVariance = (rand() - 0.5) * 10;
    stress = clamp(stress + stressVariance + (y > 5 ? 2 : -1), 0, 100);
    burnoutAccumulator += stress > 70 ? 2 : stress > 50 ? 0.5 : -0.5;
    burnoutAccumulator = Math.max(0, burnoutAccumulator);

    const burnoutRisk = clamp(burnoutAccumulator / (years * 0.8) * 100, 0, 100);
    const freeTime = clamp(16 - (job?.commute ?? 30) / 60 * 2 - 8 - (stress / 100) * 2, 0, 16);
    const lifestyleScore = clamp(
      (wealth > 0 ? 20 : 0) + (100 - stress) * 0.4 + freeTime * 3 + (job?.remote ? 10 : 0),
      0,
      100
    );
    const riskOfRuin = clamp(wealth < 0 ? Math.abs(wealth) / (salary * 2) * 100 : 0, 0, 100);

    snapshots.push({
      year: y,
      wealth: Math.round(wealth),
      stress: Math.round(stress),
      freeTime: Math.round(freeTime * 10) / 10,
      lifestyleScore: Math.round(lifestyleScore),
      burnoutRisk: Math.round(burnoutRisk),
      riskOfRuin: Math.round(riskOfRuin),
    });
  }

  const wealthPercentiles = assignWealthPercentiles(snapshots, salary, seed);
  const finalSnap = snapshots?.[snapshots.length - 1];

  return {
    pathName: job?.title ?? 'Unknown Job',
    type: 'job',
    snapshots,
    wealthPercentiles,
    finalBurnoutRisk: finalSnap?.burnoutRisk ?? 0,
    finalStress: finalSnap?.stress ?? 0,
    finalFreeTime: finalSnap?.freeTime ?? 0,
    finalLifestyle: finalSnap?.lifestyleScore ?? 0,
    riskOfRuin: finalSnap?.riskOfRuin ?? 0,
    summary: generateJobSummary(job, finalSnap, wealthPercentiles),
  };
}

export function simulateBusinessPath(
  profile: UserProfile,
  business: BusinessIdea,
  years: number,
  seed: number = 42
): PathResult {
  const rand = seededRandom(seed);
  const snapshots: YearlySnapshot[] = [];
  let wealth = -(profile?.debt ?? 0) - (business?.investmentNeeded ?? 0);
  const successProb = (business?.successProbability ?? 50) / 100;
  let stress = 60;
  let businessRevenue = 0;
  let burnoutAccumulator = 0;
  const timeCommit = business?.timeCommitment ?? 40;

  for (let y = 1; y <= years; y++) {
    const yearRand = rand();
    const isGoodYear = yearRand < successProb + (y > 3 ? 0.1 : -0.1);

    if (y <= 2) {
      businessRevenue = isGoodYear
        ? (business?.potentialRevenue ?? 0) * 0.1 * y
        : (business?.potentialRevenue ?? 0) * 0.02;
    } else if (y <= 5) {
      businessRevenue = isGoodYear
        ? (business?.potentialRevenue ?? 0) * (0.3 + y * 0.1)
        : (business?.potentialRevenue ?? 0) * 0.1;
    } else {
      businessRevenue = isGoodYear
        ? (business?.potentialRevenue ?? 0) * (0.6 + rand() * 0.4)
        : (business?.potentialRevenue ?? 0) * 0.2;
    }

    const expenses = (profile?.income ?? 50000) * 0.5 * (1 + 0.03 * y);
    const profit = businessRevenue - expenses;
    wealth += profit;
    const investReturn = wealth > 0 ? wealth * (0.03 + rand() * 0.04) : 0;
    wealth += investReturn;

    stress = clamp(
      y <= 2 ? 70 + rand() * 20 : isGoodYear ? 40 + rand() * 20 : 60 + rand() * 25,
      0,
      100
    );
    burnoutAccumulator += stress > 70 ? 3 : stress > 50 ? 1 : -0.5;
    burnoutAccumulator = Math.max(0, burnoutAccumulator);

    const burnoutRisk = clamp(burnoutAccumulator / (years * 0.6) * 100, 0, 100);
    const freeTime = clamp(16 - timeCommit / 7 - (stress / 100) * 3, 0, 16);
    const lifestyleScore = clamp(
      (wealth > 0 ? 25 : -10) + (100 - stress) * 0.35 + freeTime * 2.5 + (businessRevenue > expenses ? 15 : 0),
      0,
      100
    );
    const riskOfRuin = clamp(
      wealth < -(business?.investmentNeeded ?? 0)
        ? Math.abs(wealth) / ((business?.investmentNeeded ?? 1) * 3) * 100
        : wealth < 0
        ? 15
        : 0,
      0,
      100
    );

    snapshots.push({
      year: y,
      wealth: Math.round(wealth),
      stress: Math.round(stress),
      freeTime: Math.round(freeTime * 10) / 10,
      lifestyleScore: Math.round(lifestyleScore),
      burnoutRisk: Math.round(burnoutRisk),
      riskOfRuin: Math.round(riskOfRuin),
    });
  }

  const wealthPercentiles = assignWealthPercentiles(snapshots, business?.potentialRevenue ?? 0, seed);
  const finalSnap = snapshots?.[snapshots.length - 1];

  return {
    pathName: business?.name ?? 'Unknown Business',
    type: 'business',
    snapshots,
    wealthPercentiles,
    finalBurnoutRisk: finalSnap?.burnoutRisk ?? 0,
    finalStress: finalSnap?.stress ?? 0,
    finalFreeTime: finalSnap?.freeTime ?? 0,
    finalLifestyle: finalSnap?.lifestyleScore ?? 0,
    riskOfRuin: finalSnap?.riskOfRuin ?? 0,
    summary: generateBusinessSummary(business, finalSnap, wealthPercentiles),
  };
}

export function assignWealthPercentiles(
  snapshots: YearlySnapshot[],
  baseAmount: number,
  seed: number = 42
): { p10: number; p25: number; p50: number; p75: number; p90: number } {
  const rand = seededRandom(seed + 1000);
  const finalWealth = snapshots?.[snapshots?.length - 1]?.wealth ?? 0;
  const volatility = Math.abs(finalWealth) * 0.3;

  const simulations: number[] = [];
  for (let i = 0; i < 200; i++) {
    const variance = (rand() - 0.5) * 2 * volatility;
    const marketShock = rand() < 0.1 ? -baseAmount * 0.2 * rand() : baseAmount * 0.05 * rand();
    simulations.push(finalWealth + variance + marketShock);
  }
  simulations.sort((a, b) => a - b);

  return {
    p10: Math.round(simulations[20] ?? 0),
    p25: Math.round(simulations[50] ?? 0),
    p50: Math.round(simulations[100] ?? 0),
    p75: Math.round(simulations[150] ?? 0),
    p90: Math.round(simulations[180] ?? 0),
  };
}

function generateJobSummary(
  job: JobOption,
  finalSnap: YearlySnapshot | undefined,
  percentiles: { p10: number; p50: number; p90: number }
): string {
  const stress = finalSnap?.stress ?? 50;
  const burnout = finalSnap?.burnoutRisk ?? 30;
  const stressLabel = stress > 70 ? 'high' : stress > 40 ? 'moderate' : 'low';
  const burnoutLabel = burnout > 60 ? 'significant' : burnout > 30 ? 'moderate' : 'low';
  return `As a ${job?.title ?? 'professional'}, your median projected wealth is $${(percentiles?.p50 ?? 0).toLocaleString()} with ${stressLabel} stress levels. Burnout risk is ${burnoutLabel} at ${burnout}%. Best case scenario puts you at $${(percentiles?.p90 ?? 0).toLocaleString()}.`;
}

function generateBusinessSummary(
  biz: BusinessIdea,
  finalSnap: YearlySnapshot | undefined,
  percentiles: { p10: number; p50: number; p90: number }
): string {
  const ruin = finalSnap?.riskOfRuin ?? 20;
  const ruinLabel = ruin > 40 ? 'high' : ruin > 15 ? 'moderate' : 'low';
  return `${biz?.name ?? 'Your business'} shows a median wealth outcome of $${(percentiles?.p50 ?? 0).toLocaleString()} with ${ruinLabel} risk of ruin (${ruin}%). Upside potential reaches $${(percentiles?.p90 ?? 0).toLocaleString()} in favorable conditions.`;
}

export function runSimulation(input: SimulationInput): SimulationResultData {
  const paths: PathResult[] = [];
  const { profile, jobOptions, businessIdeas, yearsToProject } = input ?? {};
  const years = yearsToProject ?? 10;

  (jobOptions ?? []).forEach((job, idx) => {
    paths.push(simulateJobPath(profile, job, years, 42 + idx * 7));
  });

  (businessIdeas ?? []).forEach((biz, idx) => {
    paths.push(simulateBusinessPath(profile, biz, years, 142 + idx * 11));
  });

  let bestPath = 'None';
  let bestScore = -Infinity;
  paths.forEach((p) => {
    const score =
      (p?.wealthPercentiles?.p50 ?? 0) / 10000 +
      (p?.finalLifestyle ?? 0) -
      (p?.finalBurnoutRisk ?? 0) * 0.5 -
      (p?.riskOfRuin ?? 0) * 0.8;
    if (score > bestScore) {
      bestScore = score;
      bestPath = p?.pathName ?? 'Unknown';
    }
  });

  return {
    paths,
    bestPath,
    timestamp: new Date().toISOString(),
  };
}
