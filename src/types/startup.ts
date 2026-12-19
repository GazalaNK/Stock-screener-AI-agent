export type KarnatakaHub =
  | 'Bengaluru'
  | 'Mysuru'
  | 'Mangaluru'
  | 'Hubballi-Dharwad'
  | 'Belagavi'
  | 'Udupi-Manipal'
  | 'Tumakuru'
  | 'Shivamogga'
  | 'Kalaburagi'
  | 'Davanagere';

export type StartupSector =
  | 'AI & DeepTech'
  | 'FinTech & SaaS'
  | 'EV & CleanTech'
  | 'SpaceTech & Robotics'
  | 'Semiconductor & Hardware'
  | 'BioTech & MedTech'
  | 'AgriTech & Food'
  | 'Commerce & Logistics';

export type MarketStage =
  | 'Listed SME'
  | 'Pre-IPO Secondary'
  | 'Series A-B'
  | 'Seed';

export type TradingSignal =
  | 'STRONG BUY'
  | 'ACCUMULATE'
  | 'HOLD'
  | 'WATCH'
  | 'REDUCE';

export interface QuarterlyPoint {
  quarter: string;
  revenueCr: number;
  ebitdaMarginPct: number;
}

export interface KarnatakaStartup {
  id: string;
  ticker: string;
  name: string;
  tagline: string;
  hub: KarnatakaHub;
  microHub: string;
  sector: StartupSector;
  subSector: string;
  stage: MarketStage;
  foundedYear: number;
  sharePriceInr: number;
  priceChange30dPct: number;
  valuationCr: number;
  annualRevenueCr: number;
  revenueGrowthYoYPct: number;
  grossMarginPct: number;
  ebitdaMarginPct: number;
  netProfitCr: number;
  evToSales: number;
  peRatio: number | null;
  debtToEquity: number;
  roePct: number;
  cashReservesCr: number;
  monthlyBurnCr: number;
  runwayMonths: number;
  ltvToCac: number;
  nrrPct: number;
  headcount: number;
  leadInvestors: string[];
  keyCatalyst: string;
  keyRisk: string;
  quarterlyHistory: QuarterlyPoint[];
}

export interface ScreeningCriteria {
  minRevenueGrowthPct: number;
  maxEvToSales: number;
  minGrossMarginPct: number;
  minEbitdaMarginPct: number;
  maxDebtToEquity: number;
  minRunwayMonths: number;
  minLtvToCac: number;
  profitableOnly: boolean;
  hubs: KarnatakaHub[];
  sectors: StartupSector[];
  stages: MarketStage[];
}

export interface CriterionAudit {
  key: string;
  label: string;
  actualFormatted: string;
  thresholdFormatted: string;
  passed: boolean;
}

export interface EvaluatedStartup extends KarnatakaStartup {
  signal: TradingSignal;
  criteriaPassed: number;
  criteriaTotal: number;
  fundamentalScore: number;
  valuationFairValueCr: number;
  upsidePct: number;
  audits: CriterionAudit[];
  signalRationale: string;
  matchesScopeFilters: boolean;
}

export interface StrategyPreset {
  id: string;
  name: string;
  description: string;
  criteria: ScreeningCriteria;
}

export interface ToolTraceStep {
  toolName: string;
  arguments: Record<string, unknown>;
  summary: string;
}

export interface AgentChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  toolTrace?: ToolTraceStep[];
  highlightedStartupIds?: string[];
  suggestedCriteria?: Partial<ScreeningCriteria> | null;
  strategyLabel?: string | null;
  error?: string;
}

export interface StartupMemo {
  startupId: string;
  signalHeadline: string;
  fairValueEstimateInr: number;
  thesisSummary: string;
  bullCase: string[];
  bearCase: string[];
  fundamentalCatalysts: string[];
  entryStrategy: string;
}
