export interface UserProfile {
  age: number;
  income: number;
  city: string;
  debt: number;
  goals: string;
}

export interface JobOption {
  id: string;
  title: string;
  salary: number;
  stressLevel: number; // 1-10
  growthPotential: number; // 1-10
  commute: number; // minutes
  remote: boolean;
}

export interface BusinessIdea {
  id: string;
  name: string;
  investmentNeeded: number;
  timeCommitment: number; // hours per week
  successProbability: number; // 0-100
  potentialRevenue: number;
}

export interface YearlySnapshot {
  year: number;
  wealth: number;
  stress: number;
  freeTime: number;
  lifestyleScore: number;
  burnoutRisk: number;
  riskOfRuin: number;
}

export interface PathResult {
  pathName: string;
  type: 'job' | 'business';
  snapshots: YearlySnapshot[];
  wealthPercentiles: {
    p10: number;
    p25: number;
    p50: number;
    p75: number;
    p90: number;
  };
  finalBurnoutRisk: number;
  finalStress: number;
  finalFreeTime: number;
  finalLifestyle: number;
  riskOfRuin: number;
  summary: string;
}

export interface SimulationInput {
  profile: UserProfile;
  jobOptions: JobOption[];
  businessIdeas: BusinessIdea[];
  yearsToProject: number;
}

export interface SimulationResultData {
  paths: PathResult[];
  bestPath: string;
  timestamp: string;
}
