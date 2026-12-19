import { GoogleGenAI } from '@google/genai';
import {
  ALL_KARNATAKA_HUBS,
  ALL_MARKET_STAGES,
  ALL_STARTUP_SECTORS,
  KARNATAKA_STARTUPS,
} from '../src/data/karnatakaStartups.ts';
import type {
  EvaluatedStartup,
  KarnatakaHub,
  MarketStage,
  ScreeningCriteria,
  StartupMemo,
  StartupSector,
  ToolTraceStep,
} from '../src/types/startup.ts';
import { DEFAULT_CRITERIA, evaluateStartup } from '../src/utils/signalEngine.ts';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please add your Gemini API key in Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const AGENT_TOOLS = [
  {
    type: 'function' as const,
    name: 'screen_startups',
    description:
      'Screen, filter, and rank the 100 Karnataka startups using fundamental metrics and custom trading signal criteria.',
    parameters: {
      type: 'object',
      properties: {
        hub: {
          type: 'string',
          description: `Optional Karnataka city/hub filter: ${ALL_KARNATAKA_HUBS.join(', ')}`,
        },
        sector: {
          type: 'string',
          description: `Optional sector filter: ${ALL_STARTUP_SECTORS.join(', ')}`,
        },
        stage: {
          type: 'string',
          description: `Optional market stage filter: ${ALL_MARKET_STAGES.join(', ')}`,
        },
        minRevenueGrowthPct: {
          type: 'number',
          description: 'Minimum YoY revenue growth percentage (e.g., 50)',
        },
        maxEvToSales: {
          type: 'number',
          description: 'Maximum EV/Sales multiple (e.g., 8.0)',
        },
        minGrossMarginPct: {
          type: 'number',
          description: 'Minimum gross margin percentage (e.g., 45)',
        },
        minEbitdaMarginPct: {
          type: 'number',
          description: 'Minimum EBITDA margin percentage (e.g., 5 or -5)',
        },
        maxDebtToEquity: {
          type: 'number',
          description: 'Maximum debt-to-equity ratio (e.g., 0.4)',
        },
        minRunwayMonths: {
          type: 'number',
          description: 'Minimum cash runway in months (e.g., 18)',
        },
        minLtvToCac: {
          type: 'number',
          description: 'Minimum LTV/CAC ratio (e.g., 3.5)',
        },
        profitableOnly: {
          type: 'boolean',
          description: 'If true, only include net profitable startups (PAT > 0)',
        },
        signalFilter: {
          type: 'string',
          description:
            'Optional trading signal filter: STRONG BUY, ACCUMULATE, HOLD, WATCH, or REDUCE',
        },
        sortBy: {
          type: 'string',
          description:
            'Sort field: fundamentalScore, upsidePct, revenueGrowthYoYPct, evToSales, ebitdaMarginPct, valuationCr, annualRevenueCr',
        },
        limit: {
          type: 'number',
          description: 'Number of top matching startups to return (default 10, max 25)',
        },
      },
    },
  },
  {
    type: 'function' as const,
    name: 'get_startup_details',
    description:
      'Retrieve full fundamental data, quarterly revenue history, investors, catalyst, risk, and signal audit for one specific Karnataka startup by ID (e.g., KRN-001), ticker (e.g., KVRX), or name.',
    parameters: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Startup ID, ticker symbol, or company name substring.',
        },
      },
      required: ['query'],
    },
  },
  {
    type: 'function' as const,
    name: 'evaluate_custom_strategy',
    description:
      'Evaluate a custom fundamental screening criteria strategy across all 100 Karnataka startups, compute trading signal distribution, return top picks, and prepare a one-click criteria preset for the user.',
    parameters: {
      type: 'object',
      properties: {
        strategyName: {
          type: 'string',
          description: 'Short descriptive name for this custom screening strategy.',
        },
        minRevenueGrowthPct: { type: 'number' },
        maxEvToSales: { type: 'number' },
        minGrossMarginPct: { type: 'number' },
        minEbitdaMarginPct: { type: 'number' },
        maxDebtToEquity: { type: 'number' },
        minRunwayMonths: { type: 'number' },
        minLtvToCac: { type: 'number' },
        profitableOnly: { type: 'boolean' },
        hubs: {
          type: 'array',
          items: { type: 'string' },
          description: 'Optional array of Karnataka hubs to restrict scope.',
        },
        sectors: {
          type: 'array',
          items: { type: 'string' },
          description: 'Optional array of sectors to restrict scope.',
        },
        stages: {
          type: 'array',
          items: { type: 'string' },
          description: 'Optional array of market stages to restrict scope.',
        },
      },
      required: ['strategyName'],
    },
  },
  {
    type: 'function' as const,
    name: 'compare_startups',
    description:
      'Compare 2 to 5 Karnataka startups side by side on fundamental ratios, valuation multiples, and trading signals.',
    parameters: {
      type: 'object',
      properties: {
        queries: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of 2 to 5 startup IDs, tickers, or names to compare.',
        },
      },
      required: ['queries'],
    },
  },
  {
    type: 'function' as const,
    name: 'sector_hub_summary',
    description:
      'Compute aggregate fundamental benchmarks (startup count, median YoY growth, median gross & EBITDA margins, median EV/Sales, and signal breakdown) grouped by Karnataka hub or sector.',
    parameters: {
      type: 'object',
      properties: {
        groupBy: {
          type: 'string',
          description: 'Group dimension: "hub" or "sector"',
        },
      },
      required: ['groupBy'],
    },
  },
];

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

function summarizeStartup(s: EvaluatedStartup) {
  return {
    id: s.id,
    ticker: s.ticker,
    name: s.name,
    hub: s.hub,
    microHub: s.microHub,
    sector: s.sector,
    stage: s.stage,
    foundedYear: s.foundedYear,
    sharePriceInr: s.sharePriceInr,
    priceChange30dPct: s.priceChange30dPct,
    valuationCr: s.valuationCr,
    annualRevenueCr: s.annualRevenueCr,
    revenueGrowthYoYPct: s.revenueGrowthYoYPct,
    grossMarginPct: s.grossMarginPct,
    ebitdaMarginPct: s.ebitdaMarginPct,
    netProfitCr: s.netProfitCr,
    evToSales: s.evToSales,
    peRatio: s.peRatio,
    debtToEquity: s.debtToEquity,
    runwayMonths: s.runwayMonths,
    ltvToCac: s.ltvToCac,
    nrrPct: s.nrrPct,
    signal: s.signal,
    criteriaPassed: `${s.criteriaPassed}/${s.criteriaTotal}`,
    fundamentalScore: s.fundamentalScore,
    upsidePct: s.upsidePct,
    signalRationale: s.signalRationale,
  };
}

function findStartupByQuery(query: string) {
  const q = query.trim().toLowerCase();
  return (
    KARNATAKA_STARTUPS.find((s) => s.id.toLowerCase() === q) ||
    KARNATAKA_STARTUPS.find((s) => s.ticker.toLowerCase() === q) ||
    KARNATAKA_STARTUPS.find((s) => s.name.toLowerCase() === q) ||
    KARNATAKA_STARTUPS.find((s) => s.name.toLowerCase().includes(q)) ||
    KARNATAKA_STARTUPS.find((s) => s.ticker.toLowerCase().includes(q))
  );
}

interface ToolExecContext {
  activeCriteria: ScreeningCriteria;
  highlightedIds: Set<string>;
  suggestedCriteria: Partial<ScreeningCriteria> | null;
  strategyLabel: string | null;
}

function executeAgentTool(
  name: string,
  args: Record<string, unknown>,
  ctx: ToolExecContext
): { result: unknown; traceSummary: string } {
  if (name === 'screen_startups') {
    const merged: ScreeningCriteria = {
      ...ctx.activeCriteria,
      minRevenueGrowthPct:
        typeof args.minRevenueGrowthPct === 'number'
          ? args.minRevenueGrowthPct
          : ctx.activeCriteria.minRevenueGrowthPct,
      maxEvToSales:
        typeof args.maxEvToSales === 'number'
          ? args.maxEvToSales
          : ctx.activeCriteria.maxEvToSales,
      minGrossMarginPct:
        typeof args.minGrossMarginPct === 'number'
          ? args.minGrossMarginPct
          : ctx.activeCriteria.minGrossMarginPct,
      minEbitdaMarginPct:
        typeof args.minEbitdaMarginPct === 'number'
          ? args.minEbitdaMarginPct
          : ctx.activeCriteria.minEbitdaMarginPct,
      maxDebtToEquity:
        typeof args.maxDebtToEquity === 'number'
          ? args.maxDebtToEquity
          : ctx.activeCriteria.maxDebtToEquity,
      minRunwayMonths:
        typeof args.minRunwayMonths === 'number'
          ? args.minRunwayMonths
          : ctx.activeCriteria.minRunwayMonths,
      minLtvToCac:
        typeof args.minLtvToCac === 'number'
          ? args.minLtvToCac
          : ctx.activeCriteria.minLtvToCac,
      profitableOnly:
        typeof args.profitableOnly === 'boolean'
          ? args.profitableOnly
          : ctx.activeCriteria.profitableOnly,
      hubs:
        typeof args.hub === 'string' && args.hub
          ? [args.hub as KarnatakaHub]
          : ctx.activeCriteria.hubs,
      sectors:
        typeof args.sector === 'string' && args.sector
          ? [args.sector as StartupSector]
          : ctx.activeCriteria.sectors,
      stages:
        typeof args.stage === 'string' && args.stage
          ? [args.stage as MarketStage]
          : ctx.activeCriteria.stages,
    };

    let evaluated = KARNATAKA_STARTUPS.map((s) => evaluateStartup(s, merged)).filter(
      (s) => s.matchesScopeFilters
    );

    if (typeof args.minRevenueGrowthPct === 'number') {
      evaluated = evaluated.filter(
        (s) => s.revenueGrowthYoYPct >= (args.minRevenueGrowthPct as number)
      );
    }
    if (typeof args.maxEvToSales === 'number') {
      evaluated = evaluated.filter(
        (s) => s.evToSales <= (args.maxEvToSales as number)
      );
    }
    if (typeof args.minGrossMarginPct === 'number') {
      evaluated = evaluated.filter(
        (s) => s.grossMarginPct >= (args.minGrossMarginPct as number)
      );
    }
    if (typeof args.minEbitdaMarginPct === 'number') {
      evaluated = evaluated.filter(
        (s) => s.ebitdaMarginPct >= (args.minEbitdaMarginPct as number)
      );
    }
    if (typeof args.maxDebtToEquity === 'number') {
      evaluated = evaluated.filter(
        (s) => s.debtToEquity <= (args.maxDebtToEquity as number)
      );
    }
    if (typeof args.minRunwayMonths === 'number') {
      evaluated = evaluated.filter(
        (s) => s.runwayMonths >= (args.minRunwayMonths as number)
      );
    }
    if (typeof args.minLtvToCac === 'number') {
      evaluated = evaluated.filter(
        (s) => s.ltvToCac >= (args.minLtvToCac as number)
      );
    }
    if (args.profitableOnly === true) {
      evaluated = evaluated.filter((s) => s.netProfitCr > 0);
    }
    if (typeof args.signalFilter === 'string' && args.signalFilter) {
      const targetSig = args.signalFilter.toUpperCase();
      evaluated = evaluated.filter((s) => s.signal === targetSig);
    }

    const sortBy = typeof args.sortBy === 'string' ? args.sortBy : 'fundamentalScore';
    evaluated.sort((a, b) => {
      if (sortBy === 'evToSales') return a.evToSales - b.evToSales;
      if (sortBy === 'upsidePct') return b.upsidePct - a.upsidePct;
      if (sortBy === 'revenueGrowthYoYPct')
        return b.revenueGrowthYoYPct - a.revenueGrowthYoYPct;
      if (sortBy === 'ebitdaMarginPct') return b.ebitdaMarginPct - a.ebitdaMarginPct;
      if (sortBy === 'valuationCr') return b.valuationCr - a.valuationCr;
      if (sortBy === 'annualRevenueCr') return b.annualRevenueCr - a.annualRevenueCr;
      return b.fundamentalScore - a.fundamentalScore;
    });

    const limit = Math.min(25, Math.max(1, Number(args.limit) || 10));
    const top = evaluated.slice(0, limit);
    top.forEach((s) => ctx.highlightedIds.add(s.id));

    return {
      result: {
        totalMatches: evaluated.length,
        returnedCount: top.length,
        startups: top.map(summarizeStartup),
      },
      traceSummary: `Screened 100 startups → ${evaluated.length} matched (top ${top.length} returned)`,
    };
  }

  if (name === 'get_startup_details') {
    const query = String(args.query || '');
    const found = findStartupByQuery(query);
    if (!found) {
      return {
        result: { error: `No Karnataka startup found matching "${query}".` },
        traceSummary: `Lookup "${query}" → not found`,
      };
    }
    const evaluated = evaluateStartup(found, ctx.activeCriteria);
    ctx.highlightedIds.add(evaluated.id);
    return {
      result: {
        ...evaluated,
      },
      traceSummary: `Inspected ${evaluated.ticker} (${evaluated.name}) · ${evaluated.signal}`,
    };
  }

  if (name === 'evaluate_custom_strategy') {
    const strategyName = String(args.strategyName || 'Custom AI Strategy');
    const custom: ScreeningCriteria = {
      minRevenueGrowthPct:
        typeof args.minRevenueGrowthPct === 'number'
          ? args.minRevenueGrowthPct
          : ctx.activeCriteria.minRevenueGrowthPct,
      maxEvToSales:
        typeof args.maxEvToSales === 'number'
          ? args.maxEvToSales
          : ctx.activeCriteria.maxEvToSales,
      minGrossMarginPct:
        typeof args.minGrossMarginPct === 'number'
          ? args.minGrossMarginPct
          : ctx.activeCriteria.minGrossMarginPct,
      minEbitdaMarginPct:
        typeof args.minEbitdaMarginPct === 'number'
          ? args.minEbitdaMarginPct
          : ctx.activeCriteria.minEbitdaMarginPct,
      maxDebtToEquity:
        typeof args.maxDebtToEquity === 'number'
          ? args.maxDebtToEquity
          : ctx.activeCriteria.maxDebtToEquity,
      minRunwayMonths:
        typeof args.minRunwayMonths === 'number'
          ? args.minRunwayMonths
          : ctx.activeCriteria.minRunwayMonths,
      minLtvToCac:
        typeof args.minLtvToCac === 'number'
          ? args.minLtvToCac
          : ctx.activeCriteria.minLtvToCac,
      profitableOnly:
        typeof args.profitableOnly === 'boolean'
          ? args.profitableOnly
          : ctx.activeCriteria.profitableOnly,
      hubs: Array.isArray(args.hubs)
        ? (args.hubs as KarnatakaHub[])
        : [],
      sectors: Array.isArray(args.sectors)
        ? (args.sectors as StartupSector[])
        : [],
      stages: Array.isArray(args.stages)
        ? (args.stages as MarketStage[])
        : [],
    };

    ctx.suggestedCriteria = custom;
    ctx.strategyLabel = strategyName;

    const evaluated = KARNATAKA_STARTUPS.map((s) => evaluateStartup(s, custom)).filter(
      (s) => s.matchesScopeFilters
    );
    const signalCounts = {
      'STRONG BUY': evaluated.filter((s) => s.signal === 'STRONG BUY').length,
      ACCUMULATE: evaluated.filter((s) => s.signal === 'ACCUMULATE').length,
      HOLD: evaluated.filter((s) => s.signal === 'HOLD').length,
      WATCH: evaluated.filter((s) => s.signal === 'WATCH').length,
      REDUCE: evaluated.filter((s) => s.signal === 'REDUCE').length,
    };

    const topPicks = [...evaluated]
      .sort((a, b) => b.fundamentalScore - a.fundamentalScore)
      .slice(0, 8);
    topPicks.forEach((s) => ctx.highlightedIds.add(s.id));

    return {
      result: {
        strategyName,
        appliedCriteria: custom,
        universeInScope: evaluated.length,
        signalCounts,
        topPicks: topPicks.map(summarizeStartup),
      },
      traceSummary: `Evaluated "${strategyName}" across ${evaluated.length} startups · ${signalCounts['STRONG BUY']} Strong Buy`,
    };
  }

  if (name === 'compare_startups') {
    const queries = Array.isArray(args.queries) ? args.queries.map(String) : [];
    const items: EvaluatedStartup[] = [];
    const missing: string[] = [];
    for (const q of queries.slice(0, 5)) {
      const found = findStartupByQuery(q);
      if (found) {
        const ev = evaluateStartup(found, ctx.activeCriteria);
        items.push(ev);
        ctx.highlightedIds.add(ev.id);
      } else {
        missing.push(q);
      }
    }
    return {
      result: {
        compared: items.map(summarizeStartup),
        missing,
      },
      traceSummary: `Compared ${items.map((i) => i.ticker).join(' vs ')}`,
    };
  }

  if (name === 'sector_hub_summary') {
    const groupBy = args.groupBy === 'hub' ? 'hub' : 'sector';
    const evaluated = KARNATAKA_STARTUPS.map((s) =>
      evaluateStartup(s, ctx.activeCriteria)
    );
    const groups = new Map<string, EvaluatedStartup[]>();
    for (const s of evaluated) {
      const key = groupBy === 'hub' ? s.hub : s.sector;
      const list = groups.get(key) ?? [];
      list.push(s);
      groups.set(key, list);
    }

    const summary = Array.from(groups.entries()).map(([group, list]) => {
      const strongBuys = list.filter((s) => s.signal === 'STRONG BUY').length;
      const accumulates = list.filter((s) => s.signal === 'ACCUMULATE').length;
      const topPick = [...list].sort(
        (a, b) => b.fundamentalScore - a.fundamentalScore
      )[0];
      return {
        group,
        startupCount: list.length,
        medianGrowthYoYPct: Math.round(median(list.map((s) => s.revenueGrowthYoYPct))),
        medianGrossMarginPct:
          Math.round(median(list.map((s) => s.grossMarginPct)) * 10) / 10,
        medianEbitdaMarginPct:
          Math.round(median(list.map((s) => s.ebitdaMarginPct)) * 10) / 10,
        medianEvToSales: Math.round(median(list.map((s) => s.evToSales)) * 10) / 10,
        strongBuyCount: strongBuys,
        accumulateCount: accumulates,
        topStartup: topPick ? `${topPick.ticker} (${topPick.name})` : null,
      };
    });

    summary.sort((a, b) => b.startupCount - a.startupCount);
    return {
      result: { groupBy, groups: summary },
      traceSummary: `Computed benchmarks across ${summary.length} ${groupBy}s`,
    };
  }

  return {
    result: { error: `Unknown tool: ${name}` },
    traceSummary: `Unknown tool ${name}`,
  };
}

export interface AgentChatResponse {
  reply: string;
  interactionId: string | null;
  toolTrace: ToolTraceStep[];
  highlightedStartupIds: string[];
  suggestedCriteria: Partial<ScreeningCriteria> | null;
  strategyLabel: string | null;
}

export async function runScreenerAgentChat(params: {
  message: string;
  previousInteractionId?: string | null;
  activeCriteria?: ScreeningCriteria;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
}): Promise<AgentChatResponse> {
  const ai = getGeminiClient();
  const activeCriteria = params.activeCriteria ?? DEFAULT_CRITERIA;

  const systemInstruction = `You are the Karnataka Alpha Equity Screener Agent, a senior fundamental equity analyst specializing in 100 newly founded startups (2021-2025) across Karnataka (Bengaluru, Mysuru, Mangaluru, Hubballi-Dharwad, Belagavi, Udupi-Manipal, Tumakuru, Shivamogga, Kalaburagi, Davanagere).

Your job:
1. Always inspect real fundamental data using your tools (screen_startups, get_startup_details, evaluate_custom_strategy, compare_startups, sector_hub_summary) before making quantitative claims or recommending stocks. Never guess or fabricate numbers.
2. When the user proposes custom investment criteria or asks for a trading strategy (e.g. "find low-debt profitable startups outside Bengaluru with EV/Sales under 6x"), call evaluate_custom_strategy so the UI can also offer a one-click button to apply those criteria to the live screener.
3. Cite exact company tickers (e.g., KVRX, NARM, SAHY, UDYM), hubs, fundamental figures (Revenue, YoY Growth, Gross/EBITDA Margin, EV/Sales, D/E, Runway, LTV/CAC), and computed trading signals (STRONG BUY, ACCUMULATE, HOLD, WATCH, REDUCE).
4. Keep answers crisp, structured with clear markdown tables or bullet points, and directly grounded in the tool output. Include a brief risk caveat where relevant.

Current user screener criteria context:
${JSON.stringify(activeCriteria)}`;

  const ctx: ToolExecContext = {
    activeCriteria,
    highlightedIds: new Set<string>(),
    suggestedCriteria: null,
    strategyLabel: null,
  };
  const toolTrace: ToolTraceStep[] = [];

  const runTurn = (input: Parameters<typeof ai.interactions.create>[0]['input'], prevId?: string) =>
    ai.interactions.create({
      model: 'gemini-helium',
      input,
      previous_interaction_id: prevId || undefined,
      system_instruction: systemInstruction,
      tools: AGENT_TOOLS,
      generation_config: { thinking_level: 'low' },
    });

  let interaction = await (async () => {
    try {
      return await runTurn(params.message, params.previousInteractionId || undefined);
    } catch (err) {
      if (params.previousInteractionId) {
        const contextPrefix =
          params.history && params.history.length > 0
            ? `Prior conversation context:\n${params.history
                .slice(-4)
                .map((h) => `${h.role.toUpperCase()}: ${h.content}`)
                .join('\n')}\n\nLatest user question: `
            : '';
        return await runTurn(`${contextPrefix}${params.message}`);
      }
      throw err;
    }
  })();

  // Up to 5 rounds of function calling
  for (let round = 0; round < 5; round++) {
    const calls = (interaction.steps ?? []).filter(
      (step): step is Extract<typeof step, { type: 'function_call' }> =>
        step.type === 'function_call'
    );
    if (calls.length === 0) break;

    const resultSteps = calls.map((call) => {
      const parsedArgs =
        call.arguments && typeof call.arguments === 'object'
          ? (call.arguments as Record<string, unknown>)
          : {};
      const { result, traceSummary } = executeAgentTool(
        call.name,
        parsedArgs,
        ctx
      );
      toolTrace.push({
        toolName: call.name,
        arguments: parsedArgs,
        summary: traceSummary,
      });
      return {
        type: 'function_result' as const,
        call_id: call.id,
        name: call.name,
        result: JSON.stringify(result),
      };
    });

    interaction = await runTurn(resultSteps, interaction.id);
  }

  let reply = interaction.output_text?.trim() || '';
  if (!reply && interaction.steps) {
    reply = interaction.steps
      .filter((s) => s.type === 'model_output')
      .flatMap((s) => s.content ?? [])
      .filter((c) => c.type === 'text')
      .map((c) => c.text ?? '')
      .join('\n')
      .trim();
  }

  return {
    reply: reply || 'Analysis complete. Review the matching startups highlighted below.',
    interactionId: interaction.id ?? null,
    toolTrace,
    highlightedStartupIds: Array.from(ctx.highlightedIds),
    suggestedCriteria: ctx.suggestedCriteria,
    strategyLabel: ctx.strategyLabel,
  };
}

export async function generateStartupMemo(params: {
  startupId: string;
  criteria: ScreeningCriteria;
}): Promise<StartupMemo> {
  const startup = KARNATAKA_STARTUPS.find(
    (s) => s.id === params.startupId || s.ticker === params.startupId
  );
  if (!startup) {
    throw new Error(`Startup ${params.startupId} not found.`);
  }
  const evaluated = evaluateStartup(startup, params.criteria);
  const ai = getGeminiClient();

  const prompt = `Analyze the following Karnataka startup's fundamental financial profile and active screening criteria audit, then produce an institutional equity research memo.

Startup Profile:
${JSON.stringify(evaluated, null, 2)}

Active Screening Criteria:
${JSON.stringify(params.criteria, null, 2)}`;

  const interaction = await ai.interactions.create({
    model: 'gemini-helium',
    input: prompt,
    system_instruction:
      'You are an institutional equity research analyst covering emerging Karnataka startups. Be precise, cite exact INR Crores and percentage numbers from the profile, and avoid generic fluff.',
    store: false,
    generation_config: { thinking_level: 'low' },
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'object',
        properties: {
          signalHeadline: {
            type: 'string',
            description: 'Crisp 1-line verdict summarizing signal and valuation.',
          },
          fairValueEstimateInr: {
            type: 'number',
            description: 'Estimated fair value share price in INR.',
          },
          thesisSummary: {
            type: 'string',
            description: '2-3 sentence fundamental thesis grounded in metrics.',
          },
          bullCase: {
            type: 'array',
            items: { type: 'string' },
            description: '3 concise fundamental bull-case points.',
          },
          bearCase: {
            type: 'array',
            items: { type: 'string' },
            description: '3 concise fundamental risk/bear-case points.',
          },
          fundamentalCatalysts: {
            type: 'array',
            items: { type: 'string' },
            description: '2-3 concrete upcoming catalysts.',
          },
          entryStrategy: {
            type: 'string',
            description: 'Actionable position sizing / entry criteria recommendation.',
          },
        },
        required: [
          'signalHeadline',
          'fairValueEstimateInr',
          'thesisSummary',
          'bullCase',
          'bearCase',
          'fundamentalCatalysts',
          'entryStrategy',
        ],
      },
    },
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('Gemini returned an empty response for startup memo.');
  }

  const parsed = JSON.parse(rawText) as Omit<StartupMemo, 'startupId'>;
  return {
    startupId: evaluated.id,
    ...parsed,
  };
}
