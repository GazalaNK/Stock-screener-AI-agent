import { ArrowUpDown, Bookmark, Download, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { EvaluatedStartup, TradingSignal } from '../types/startup.ts';
import { SignalLabel } from './SignalBadge.tsx';

export type SortField =
  | 'fundamentalScore'
  | 'upsidePct'
  | 'revenueGrowthYoYPct'
  | 'evToSales'
  | 'ebitdaMarginPct'
  | 'valuationCr'
  | 'annualRevenueCr';

interface ScreenerTableProps {
  startups: EvaluatedStartup[];
  totalUniverseCount: number;
  selectedId: string | null;
  onSelectStartup: (startup: EvaluatedStartup) => void;
  watchlistIds: string[];
  onToggleWatchlist: (id: string) => void;
  onResetFilters: () => void;
}

const SIGNAL_ORDER: TradingSignal[] = [
  'STRONG BUY',
  'ACCUMULATE',
  'HOLD',
  'WATCH',
  'REDUCE',
];

export function ScreenerTable({
  startups,
  totalUniverseCount,
  selectedId,
  onSelectStartup,
  watchlistIds,
  onToggleWatchlist,
  onResetFilters,
}: ScreenerTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [signalFilter, setSignalFilter] = useState<TradingSignal | 'ALL'>('ALL');
  const [watchlistOnly, setWatchlistOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortField>('fundamentalScore');
  const [sortAsc, setSortAsc] = useState(false);

  const signalCounts = useMemo(() => {
    const counts: Record<TradingSignal, number> = {
      'STRONG BUY': 0,
      ACCUMULATE: 0,
      HOLD: 0,
      WATCH: 0,
      REDUCE: 0,
    };
    for (const s of startups) {
      counts[s.signal] += 1;
    }
    return counts;
  }, [startups]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return startups
      .filter((s) => {
        if (watchlistOnly && !watchlistIds.includes(s.id)) return false;
        if (signalFilter !== 'ALL' && s.signal !== signalFilter) return false;
        if (!q) return true;
        return (
          s.name.toLowerCase().includes(q) ||
          s.ticker.toLowerCase().includes(q) ||
          s.hub.toLowerCase().includes(q) ||
          s.microHub.toLowerCase().includes(q) ||
          s.sector.toLowerCase().includes(q) ||
          s.subSector.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        let diff = 0;
        if (sortBy === 'evToSales') diff = a.evToSales - b.evToSales;
        else if (sortBy === 'upsidePct') diff = a.upsidePct - b.upsidePct;
        else if (sortBy === 'revenueGrowthYoYPct')
          diff = a.revenueGrowthYoYPct - b.revenueGrowthYoYPct;
        else if (sortBy === 'ebitdaMarginPct')
          diff = a.ebitdaMarginPct - b.ebitdaMarginPct;
        else if (sortBy === 'valuationCr')
          diff = a.valuationCr - b.valuationCr;
        else if (sortBy === 'annualRevenueCr')
          diff = a.annualRevenueCr - b.annualRevenueCr;
        else diff = a.fundamentalScore - b.fundamentalScore;
        return sortAsc ? -diff : diff;
      });
  }, [startups, searchQuery, signalFilter, watchlistOnly, watchlistIds, sortBy, sortAsc]);

  const summaryStats = useMemo(() => {
    if (filtered.length === 0) {
      return { medianGrowth: 0, medianEvSales: 0, profitableCount: 0 };
    }
    const growths = [...filtered]
      .map((s) => s.revenueGrowthYoYPct)
      .sort((a, b) => a - b);
    const evs = [...filtered].map((s) => s.evToSales).sort((a, b) => a - b);
    const mid = Math.floor(filtered.length / 2);
    return {
      medianGrowth: growths[mid],
      medianEvSales: evs[mid],
      profitableCount: filtered.filter((s) => s.netProfitCr > 0).length,
    };
  }, [filtered]);

  const handleSortHeader = (field: SortField) => {
    if (sortBy === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(field);
      setSortAsc(field === 'evToSales');
    }
  };

  const exportCsv = () => {
    const headers = [
      'ID',
      'Ticker',
      'Name',
      'Hub',
      'Sector',
      'Stage',
      'Founded',
      'Price_INR',
      'Valuation_Cr',
      'ARR_Cr',
      'YoY_Growth_Pct',
      'Gross_Margin_Pct',
      'EBITDA_Margin_Pct',
      'EV_Sales',
      'Debt_Equity',
      'Runway_Mo',
      'LTV_CAC',
      'Criteria_Passed',
      'Score',
      'Signal',
      'Upside_Pct',
    ];
    const rows = filtered.map((s) => [
      s.id,
      s.ticker,
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.hub}"`,
      `"${s.sector}"`,
      `"${s.stage}"`,
      s.foundedYear,
      s.sharePriceInr,
      s.valuationCr,
      s.annualRevenueCr,
      s.revenueGrowthYoYPct,
      s.grossMarginPct,
      s.ebitdaMarginPct,
      s.evToSales,
      s.debtToEquity,
      s.runwayMonths,
      s.ltvToCac,
      `${s.criteriaPassed}/${s.criteriaTotal}`,
      s.fundamentalScore,
      s.signal,
      s.upsidePct,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'karnataka-startups-signals.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 min-w-0 bg-slate-50 p-4 lg:p-6">
      {/* KPI & Signal Distribution Strip */}
      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <div className="text-xs font-medium text-slate-500">
            Screened Universe
          </div>
          <div className="mt-1 flex items-baseline gap-1.5 font-mono text-xl font-semibold text-slate-900 tabular-nums">
            <span>{filtered.length}</span>
            <span className="text-xs font-normal text-slate-400">
              / {totalUniverseCount}
            </span>
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <div className="text-xs font-medium text-slate-500">
            Strong Buy + Accumulate
          </div>
          <div className="mt-1 flex items-baseline gap-2 font-mono text-xl font-semibold text-emerald-700 tabular-nums">
            <span>
              {signalCounts['STRONG BUY'] + signalCounts.ACCUMULATE}
            </span>
            <span className="text-xs font-normal text-slate-500">
              ({signalCounts['STRONG BUY']} Strong Buy)
            </span>
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <div className="text-xs font-medium text-slate-500">
            Median YoY Growth
          </div>
          <div className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
            {summaryStats.medianGrowth}%
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <div className="text-xs font-medium text-slate-500">
            Median EV / Sales
          </div>
          <div className="mt-1 flex items-baseline gap-2 font-mono text-xl font-semibold text-slate-900 tabular-nums">
            <span>{summaryStats.medianEvSales.toFixed(1)}x</span>
            <span className="text-xs font-normal text-slate-500">
              {summaryStats.profitableCount} PAT+
            </span>
          </div>
        </div>
      </div>

      {/* Toolbar: Search, Signal Segmented Filter, Watchlist & Export */}
      <div className="mb-4 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative min-w-60 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ticker, startup, Karnataka hub, or sector..."
              className="w-full rounded-md border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setWatchlistOnly(!watchlistOnly)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                watchlistOnly
                  ? 'border-teal-700 bg-teal-50 text-teal-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Watchlist ({watchlistIds.length})</span>
            </button>

            <div className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700">
              <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortField)}
                aria-label="Sort startups by"
                className="bg-transparent font-medium text-slate-800 focus:outline-none"
              >
                <option value="fundamentalScore">Sort: Signal Score</option>
                <option value="upsidePct">Sort: Valuation Upside</option>
                <option value="revenueGrowthYoYPct">Sort: YoY Growth</option>
                <option value="evToSales">Sort: EV / Sales</option>
                <option value="ebitdaMarginPct">Sort: EBITDA Margin</option>
                <option value="annualRevenueCr">Sort: Annual Revenue</option>
                <option value="valuationCr">Sort: Valuation</option>
              </select>
            </div>

            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Interactive Signal Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2.5">
          <button
            type="button"
            onClick={() => setSignalFilter('ALL')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              signalFilter === 'ALL'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Signals ({startups.length})
          </button>
          {SIGNAL_ORDER.map((sig) => (
            <button
              key={sig}
              type="button"
              onClick={() =>
                setSignalFilter(signalFilter === sig ? 'ALL' : sig)
              }
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                signalFilter === sig
                  ? 'bg-teal-800 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {sig} ({signalCounts[sig]})
            </button>
          ))}
        </div>
      </div>

      {/* High-Density Financial Data Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white px-6 py-12 text-center">
          <h3 className="text-sm font-semibold text-slate-900">
            No Karnataka startups match these exact filters
          </h3>
          <p className="mx-auto mt-1 max-w-md text-xs text-slate-500">
            Your current hub, sector, or signal filter narrowed the 100-startup
            universe to zero results. Relax one threshold or reset filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSignalFilter('ALL');
              setWatchlistOnly(false);
              onResetFilters();
            }}
            className="mt-4 rounded-md bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
          >
            Reset Screening Criteria
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold text-slate-500">
                  <th className="w-8 px-3 py-2.5" aria-label="Watchlist" />
                  <th className="px-3 py-2.5">Startup &amp; Hub</th>
                  <th className="px-3 py-2.5">Stage</th>
                  <th className="px-3 py-2.5 text-right">Price (₹)</th>
                  <th
                    className="cursor-pointer px-3 py-2.5 text-right hover:text-slate-900"
                    onClick={() => handleSortHeader('annualRevenueCr')}
                  >
                    ARR (Cr)
                  </th>
                  <th
                    className="cursor-pointer px-3 py-2.5 text-right hover:text-slate-900"
                    onClick={() => handleSortHeader('revenueGrowthYoYPct')}
                  >
                    YoY Gr
                  </th>
                  <th
                    className="cursor-pointer px-3 py-2.5 text-right hover:text-slate-900"
                    onClick={() => handleSortHeader('ebitdaMarginPct')}
                  >
                    EBITDA %
                  </th>
                  <th
                    className="cursor-pointer px-3 py-2.5 text-right hover:text-slate-900"
                    onClick={() => handleSortHeader('evToSales')}
                  >
                    EV/Sales
                  </th>
                  <th className="px-3 py-2.5 text-right">Runway</th>
                  <th className="px-3 py-2.5 text-right">Criteria</th>
                  <th
                    className="cursor-pointer px-3 py-2.5 text-right hover:text-slate-900"
                    onClick={() => handleSortHeader('upsidePct')}
                  >
                    Upside
                  </th>
                  <th className="px-3 py-2.5 text-right">Trading Signal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filtered.map((s) => {
                  const isSelected = selectedId === s.id;
                  const isSaved = watchlistIds.includes(s.id);
                  return (
                    <tr
                      key={s.id}
                      onClick={() => onSelectStartup(s)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-teal-50/60'
                          : 'hover:bg-slate-50/90'
                      }`}
                    >
                      <td
                        className="px-3 py-2.5"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWatchlist(s.id);
                        }}
                      >
                        <button
                          type="button"
                          aria-label={
                            isSaved
                              ? `Remove ${s.name} from watchlist`
                              : `Add ${s.name} to watchlist`
                          }
                          className={`rounded p-1 transition-colors ${
                            isSaved
                              ? 'text-teal-700 hover:bg-teal-100'
                              : 'text-slate-300 hover:bg-slate-100 hover:text-slate-600'
                          }`}
                        >
                          <Bookmark
                            className="h-3.5 w-3.5"
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-[11px] font-semibold text-teal-800">
                            {s.ticker}
                          </span>
                          <span className="font-semibold text-slate-900">
                            {s.name}
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                          <span>{s.hub}</span>
                          <span aria-hidden="true">·</span>
                          <span>{s.sector}</span>
                          <span aria-hidden="true">·</span>
                          <span>Est. {s.foundedYear}</span>
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-slate-600 whitespace-nowrap">
                        {s.stage}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                        <div className="font-medium text-slate-900">
                          ₹{s.sharePriceInr.toFixed(1)}
                        </div>
                        <div
                          className={`text-[10px] ${
                            s.priceChange30dPct >= 0
                              ? 'text-emerald-700'
                              : 'text-red-700'
                          }`}
                        >
                          {s.priceChange30dPct >= 0 ? '+' : ''}
                          {s.priceChange30dPct.toFixed(1)}%
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono font-medium text-slate-900 tabular-nums">
                        ₹{s.annualRevenueCr.toFixed(1)}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono font-medium text-slate-900 tabular-nums">
                        {s.revenueGrowthYoYPct}%
                      </td>
                      <td
                        className={`px-3 py-2.5 text-right font-mono font-medium tabular-nums ${
                          s.ebitdaMarginPct >= 0
                            ? 'text-slate-900'
                            : 'text-red-700'
                        }`}
                      >
                        {s.ebitdaMarginPct.toFixed(1)}%
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-slate-800 tabular-nums">
                        {s.evToSales.toFixed(1)}x
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-slate-700 tabular-nums whitespace-nowrap">
                        {s.runwayMonths >= 99 ? 'Cash+' : `${s.runwayMonths}m`}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono font-semibold text-slate-800 tabular-nums">
                        {s.criteriaPassed}/{s.criteriaTotal}
                      </td>
                      <td
                        className={`px-3 py-2.5 text-right font-mono font-semibold tabular-nums ${
                          s.upsidePct >= 0 ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {s.upsidePct >= 0 ? '+' : ''}
                        {s.upsidePct.toFixed(1)}%
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        <SignalLabel signal={s.signal} compact />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
