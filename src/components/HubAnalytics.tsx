import { useMemo } from 'react';
import {
  ALL_KARNATAKA_HUBS,
  ALL_STARTUP_SECTORS,
} from '../data/karnatakaStartups.ts';
import type {
  EvaluatedStartup,
  KarnatakaHub,
  StartupSector,
} from '../types/startup.ts';

interface HubAnalyticsProps {
  startups: EvaluatedStartup[];
  onFilterHub: (hub: KarnatakaHub) => void;
  onFilterSector: (sector: StartupSector) => void;
  onSelectStartup: (startup: EvaluatedStartup) => void;
}

function median(arr: number[]): number {
  if (arr.length === 0) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 !== 0 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

export function HubAnalytics({
  startups,
  onFilterHub,
  onFilterSector,
  onSelectStartup,
}: HubAnalyticsProps) {
  const hubRows = useMemo(() => {
    return ALL_KARNATAKA_HUBS.map((hub) => {
      const list = startups.filter((s) => s.hub === hub);
      const strongBuy = list.filter((s) => s.signal === 'STRONG BUY').length;
      const accumulate = list.filter((s) => s.signal === 'ACCUMULATE').length;
      const totalVal = list.reduce((acc, s) => acc + s.valuationCr, 0);
      const topPick = [...list].sort(
        (a, b) => b.fundamentalScore - a.fundamentalScore
      )[0];
      return {
        hub,
        count: list.length,
        strongBuy,
        accumulate,
        medianGrowth: Math.round(median(list.map((s) => s.revenueGrowthYoYPct))),
        medianMargin:
          Math.round(median(list.map((s) => s.ebitdaMarginPct)) * 10) / 10,
        medianEvSales:
          Math.round(median(list.map((s) => s.evToSales)) * 10) / 10,
        totalValuationCr: Math.round(totalVal),
        topPick,
      };
    }).sort((a, b) => b.count - a.count);
  }, [startups]);

  const sectorRows = useMemo(() => {
    return ALL_STARTUP_SECTORS.map((sector) => {
      const list = startups.filter((s) => s.sector === sector);
      const strongBuy = list.filter((s) => s.signal === 'STRONG BUY').length;
      const accumulate = list.filter((s) => s.signal === 'ACCUMULATE').length;
      const topPick = [...list].sort(
        (a, b) => b.fundamentalScore - a.fundamentalScore
      )[0];
      return {
        sector,
        count: list.length,
        strongBuy,
        accumulate,
        medianGrowth: Math.round(median(list.map((s) => s.revenueGrowthYoYPct))),
        medianGrossMargin:
          Math.round(median(list.map((s) => s.grossMarginPct)) * 10) / 10,
        medianEvSales:
          Math.round(median(list.map((s) => s.evToSales)) * 10) / 10,
        topPick,
      };
    }).sort((a, b) => b.strongBuy + b.accumulate - (a.strongBuy + a.accumulate));
  }, [startups]);

  const maxHubCount = Math.max(1, ...hubRows.map((r) => r.count));

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 lg:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Karnataka Startup Corridor Benchmarks
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Fundamental medians and trading signal density across all 100
            startups evaluated under your active criteria. Click any hub or
            sector to drill into the Screener.
          </p>
        </div>
        <div className="font-mono text-xs text-slate-600 tabular-nums">
          Total Universe: {startups.length} Startups · 10 Hubs · 8 Sectors
        </div>
      </div>

      {/* Karnataka Hubs Table */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Geographic Distribution by Karnataka Hub
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-500">
                <th className="px-4 py-2.5">Karnataka Hub</th>
                <th className="px-4 py-2.5">Share of 100</th>
                <th className="px-4 py-2.5 text-right">Strong Buy</th>
                <th className="px-4 py-2.5 text-right">Accumulate</th>
                <th className="px-4 py-2.5 text-right">Med. Growth</th>
                <th className="px-4 py-2.5 text-right">Med. EBITDA %</th>
                <th className="px-4 py-2.5 text-right">Med. EV/Sales</th>
                <th className="px-4 py-2.5 text-right">Total Val (Cr)</th>
                <th className="px-4 py-2.5">Top Fundamental Pick</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {hubRows.map((row) => (
                <tr
                  key={row.hub}
                  className="transition-colors hover:bg-slate-50"
                >
                  <td className="px-4 py-2.5 font-semibold text-slate-900">
                    <button
                      type="button"
                      onClick={() => onFilterHub(row.hub)}
                      className="text-left hover:text-teal-800 hover:underline"
                    >
                      {row.hub}
                    </button>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="h-2 w-28 overflow-hidden rounded bg-slate-100">
                        <div
                          className="h-full bg-teal-700"
                          style={{
                            width: `${Math.round(
                              (row.count / maxHubCount) * 100
                            )}%`,
                          }}
                        />
                      </div>
                      <span className="font-mono text-slate-700 tabular-nums">
                        {row.count}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono font-semibold text-emerald-700 tabular-nums">
                    {row.strongBuy}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono font-semibold text-teal-700 tabular-nums">
                    {row.accumulate}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                    {row.medianGrowth}%
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                    {row.medianMargin.toFixed(1)}%
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-slate-800 tabular-nums">
                    {row.medianEvSales.toFixed(1)}x
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-slate-700 tabular-nums">
                    ₹{row.totalValuationCr.toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-2.5">
                    {row.topPick ? (
                      <button
                        type="button"
                        onClick={() => onSelectStartup(row.topPick!)}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-700 hover:text-teal-800 hover:underline"
                      >
                        <span className="font-mono font-semibold text-teal-800">
                          {row.topPick.ticker}
                        </span>
                        <span>{row.topPick.name}</span>
                      </button>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sector Matrix */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Sector Fundamentals &amp; Buy Signal Density
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-500">
                <th className="px-4 py-2.5">Sector</th>
                <th className="px-4 py-2.5 text-right">Startups</th>
                <th className="px-4 py-2.5 text-right">Strong Buy</th>
                <th className="px-4 py-2.5 text-right">Accumulate</th>
                <th className="px-4 py-2.5 text-right">Med. Growth</th>
                <th className="px-4 py-2.5 text-right">Med. Gross %</th>
                <th className="px-4 py-2.5 text-right">Med. EV/Sales</th>
                <th className="px-4 py-2.5">Sector Leader</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sectorRows.map((row) => (
                <tr
                  key={row.sector}
                  className="transition-colors hover:bg-slate-50"
                >
                  <td className="px-4 py-2.5 font-semibold text-slate-900">
                    <button
                      type="button"
                      onClick={() => onFilterSector(row.sector)}
                      className="text-left hover:text-teal-800 hover:underline"
                    >
                      {row.sector}
                    </button>
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-slate-800 tabular-nums">
                    {row.count}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono font-semibold text-emerald-700 tabular-nums">
                    {row.strongBuy}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono font-semibold text-teal-700 tabular-nums">
                    {row.accumulate}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                    {row.medianGrowth}%
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                    {row.medianGrossMargin.toFixed(1)}%
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-slate-800 tabular-nums">
                    {row.medianEvSales.toFixed(1)}x
                  </td>
                  <td className="px-4 py-2.5">
                    {row.topPick ? (
                      <button
                        type="button"
                        onClick={() => onSelectStartup(row.topPick!)}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-700 hover:text-teal-800 hover:underline"
                      >
                        <span className="font-mono font-semibold text-teal-800">
                          {row.topPick.ticker}
                        </span>
                        <span>{row.topPick.name}</span>
                      </button>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
