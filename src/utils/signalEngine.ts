import type {
  CriterionAudit,
  EvaluatedStartup,
  KarnatakaStartup,
  ScreeningCriteria,
  StrategyPreset,
  TradingSignal,
} from '../types/startup.ts';

export const DEFAULT_CRITERIA: ScreeningCriteria = {
  minRevenueGrowthPct: 50,
  maxEvToSales: 8.5,
  minGrossMarginPct: 45,
  minEbitdaMarginPct: 5,
  maxDebtToEquity: 0.45,
  minRunwayMonths: 18,
  minLtvToCac: 3.5,
  profitableOnly: false,
  hubs: [],
  sectors: [],
  stages: [],
};

export const STRATEGY_PRESETS: StrategyPreset[] = [
  {
    id: 'garp-compounders',
    name: 'Karnataka GARP Compounders',
    description: 'High YoY growth (>55%) with disciplined EV/Sales (<7x) and positive EBITDA',
    criteria: {
      minRevenueGrowthPct: 55,
      maxEvToSales: 7.0,
      minGrossMarginPct: 48,
      minEbitdaMarginPct: 10,
      maxDebtToEquity: 0.35,
      minRunwayMonths: 24,
      minLtvToCac: 4.0,
      profitableOnly: true,
      hubs: [],
      sectors: [],
      stages: [],
    },
  },
  {
    id: 'sme-listed-gems',
    name: 'Listed SME Profitable Gems',
    description: 'NSE Emerge & BSE SME startups with low leverage and strong cash generation',
    criteria: {
      minRevenueGrowthPct: 45,
      maxEvToSales: 6.0,
      minGrossMarginPct: 35,
      minEbitdaMarginPct: 12,
      maxDebtToEquity: 0.4,
      minRunwayMonths: 24,
      minLtvToCac: 3.5,
      profitableOnly: true,
      hubs: [],
      sectors: [],
      stages: ['Listed SME', 'Pre-IPO Secondary'],
    },
  },
  {
    id: 'tier2-corridor-alpha',
    name: 'Beyond Bengaluru Corridor',
    description: 'High-efficiency startups outside Bengaluru (Mysuru, Mangaluru, Hubballi, Belagavi)',
    criteria: {
      minRevenueGrowthPct: 50,
      maxEvToSales: 6.5,
      minGrossMarginPct: 40,
      minEbitdaMarginPct: 8,
      maxDebtToEquity: 0.4,
      minRunwayMonths: 18,
      minLtvToCac: 3.5,
      profitableOnly: false,
      hubs: [
        'Mysuru',
        'Mangaluru',
        'Hubballi-Dharwad',
        'Belagavi',
        'Udupi-Manipal',
        'Tumakuru',
        'Shivamogga',
        'Kalaburagi',
        'Davanagere',
      ],
      sectors: [],
      stages: [],
    },
  },
  {
    id: 'deeptech-moat',
    name: 'DeepTech & Semiconductor Moat',
    description: 'IP-heavy AI, Robotics, and Silicon startups with >55% gross margin and long runway',
    criteria: {
      minRevenueGrowthPct: 75,
      maxEvToSales: 10.5,
      minGrossMarginPct: 55,
      minEbitdaMarginPct: 0,
      maxDebtToEquity: 0.3,
      minRunwayMonths: 24,
      minLtvToCac: 4.2,
      profitableOnly: false,
      hubs: [],
      sectors: ['AI & DeepTech', 'Semiconductor & Hardware', 'SpaceTech & Robotics'],
      stages: [],
    },
  },
];

export function evaluateStartup(
  startup: KarnatakaStartup,
  criteria: ScreeningCriteria
): EvaluatedStartup {
  const audits: CriterionAudit[] = [
    {
      key: 'revenueGrowth',
      label: 'YoY Revenue Growth',
      actualFormatted: `${startup.revenueGrowthYoYPct}%`,
      thresholdFormatted: `≥ ${criteria.minRevenueGrowthPct}%`,
      passed: startup.revenueGrowthYoYPct >= criteria.minRevenueGrowthPct,
    },
    {
      key: 'evToSales',
      label: 'EV / Sales Multiple',
      actualFormatted: `${startup.evToSales.toFixed(1)}x`,
      thresholdFormatted: `≤ ${criteria.maxEvToSales.toFixed(1)}x`,
      passed: startup.evToSales <= criteria.maxEvToSales,
    },
    {
      key: 'grossMargin',
      label: 'Gross Margin',
      actualFormatted: `${startup.grossMarginPct.toFixed(1)}%`,
      thresholdFormatted: `≥ ${criteria.minGrossMarginPct}%`,
      passed: startup.grossMarginPct >= criteria.minGrossMarginPct,
    },
    {
      key: 'ebitdaMargin',
      label: 'EBITDA Margin',
      actualFormatted: `${startup.ebitdaMarginPct.toFixed(1)}%`,
      thresholdFormatted: `≥ ${criteria.minEbitdaMarginPct}%`,
      passed: startup.ebitdaMarginPct >= criteria.minEbitdaMarginPct,
    },
    {
      key: 'debtToEquity',
      label: 'Debt / Equity',
      actualFormatted: `${startup.debtToEquity.toFixed(2)}x`,
      thresholdFormatted: `≤ ${criteria.maxDebtToEquity.toFixed(2)}x`,
      passed: startup.debtToEquity <= criteria.maxDebtToEquity,
    },
    {
      key: 'runway',
      label: 'Cash Runway',
      actualFormatted: startup.runwayMonths >= 99 ? 'Cash+ (99m+)' : `${startup.runwayMonths} mo`,
      thresholdFormatted: `≥ ${criteria.minRunwayMonths} mo`,
      passed: startup.runwayMonths >= criteria.minRunwayMonths,
    },
    {
      key: 'ltvToCac',
      label: 'LTV / CAC Ratio',
      actualFormatted: `${startup.ltvToCac.toFixed(1)}x`,
      thresholdFormatted: `≥ ${criteria.minLtvToCac.toFixed(1)}x`,
      passed: startup.ltvToCac >= criteria.minLtvToCac,
    },
  ];

  if (criteria.profitableOnly) {
    audits.push({
      key: 'profitableOnly',
      label: 'Net Profitable (PAT > 0)',
      actualFormatted: `₹${startup.netProfitCr.toFixed(1)} Cr`,
      thresholdFormatted: '> ₹0 Cr',
      passed: startup.netProfitCr > 0,
    });
  }

  const criteriaPassed = audits.filter((a) => a.passed).length;
  const criteriaTotal = audits.length;
  const passRatio = criteriaPassed / criteriaTotal;

  // Fundamental Quality Composite (0-100) weighted strictly from fundamentals + rule compliance
  const growthScore = Math.min(25, (startup.revenueGrowthYoYPct / 140) * 25);
  const marginScore = Math.min(
    20,
    Math.max(0, ((startup.grossMarginPct + startup.ebitdaMarginPct) / 100) * 20)
  );
  const efficiencyScore = Math.min(
    20,
    (startup.ltvToCac / 6) * 12 + Math.max(0, (1 - startup.debtToEquity) * 8)
  );
  const valuationScore = Math.min(
    15,
    Math.max(0, ((14 - startup.evToSales) / 12) * 15)
  );
  const complianceScore = passRatio * 20;
  const fundamentalScore = Math.round(
    Math.min(99, Math.max(12, growthScore + marginScore + efficiencyScore + valuationScore + complianceScore))
  );

  // Fair Value EV/Sales benchmark driven by growth + margin quality
  const targetMultiple = Math.max(
    2.2,
    Math.min(
      12.5,
      2.6 +
        (startup.revenueGrowthYoYPct / 35) +
        (startup.ebitdaMarginPct > 0 ? startup.ebitdaMarginPct / 12 : -0.8) +
        (startup.grossMarginPct > 65 ? 1.1 : 0)
    )
  );
  const valuationFairValueCr = Math.round(startup.annualRevenueCr * targetMultiple * 10) / 10;
  const upsidePct =
    Math.round(((valuationFairValueCr - startup.valuationCr) / startup.valuationCr) * 1000) / 10;

  let signal: TradingSignal;
  if (passRatio >= 0.85 && upsidePct >= 10 && startup.runwayMonths >= 18) {
    signal = 'STRONG BUY';
  } else if (passRatio >= 0.7 && upsidePct >= -5 && startup.runwayMonths >= 14) {
    signal = 'ACCUMULATE';
  } else if (passRatio >= 0.5 && startup.runwayMonths >= 12) {
    signal = 'HOLD';
  } else if (passRatio >= 0.35 && startup.runwayMonths >= 9) {
    signal = 'WATCH';
  } else {
    signal = 'REDUCE';
  }

  const failedLabels = audits.filter((a) => !a.passed).map((a) => a.label);
  const signalRationale =
    failedLabels.length === 0
      ? `Meets all ${criteriaTotal} criteria with ${upsidePct >= 0 ? '+' : ''}${upsidePct}% estimated valuation upside.`
      : `${criteriaPassed}/${criteriaTotal} criteria met; constrained by ${failedLabels.slice(0, 2).join(' & ')}.`;

  const matchesHub =
    criteria.hubs.length === 0 || criteria.hubs.includes(startup.hub);
  const matchesSector =
    criteria.sectors.length === 0 || criteria.sectors.includes(startup.sector);
  const matchesStage =
    criteria.stages.length === 0 || criteria.stages.includes(startup.stage);

  return {
    ...startup,
    signal,
    criteriaPassed,
    criteriaTotal,
    fundamentalScore,
    valuationFairValueCr,
    upsidePct,
    audits,
    signalRationale,
    matchesScopeFilters: matchesHub && matchesSector && matchesStage,
  };
}

export function evaluateUniverse(
  startups: KarnatakaStartup[],
  criteria: ScreeningCriteria
): EvaluatedStartup[] {
  return startups
    .map((s) => evaluateStartup(s, criteria))
    .filter((s) => s.matchesScopeFilters);
}
