import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  FileText,
  Loader2,
  MessageSquare,
  X,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  EvaluatedStartup,
  ScreeningCriteria,
  StartupMemo,
} from '../types/startup.ts';
import { SignalLabel } from './SignalBadge.tsx';

interface StartupDetailDrawerProps {
  startup: EvaluatedStartup | null;
  criteria: ScreeningCriteria;
  isWatchlisted: boolean;
  onToggleWatchlist: (id: string) => void;
  onClose: () => void;
  onAskAgent: (startup: EvaluatedStartup) => void;
}

export function StartupDetailDrawer({
  startup,
  criteria,
  isWatchlisted,
  onToggleWatchlist,
  onClose,
  onAskAgent,
}: StartupDetailDrawerProps) {
  const [memo, setMemo] = useState<StartupMemo | null>(null);
  const [loadingMemo, setLoadingMemo] = useState(false);
  const [memoError, setMemoError] = useState<string | null>(null);

  useEffect(() => {
    setMemo(null);
    setMemoError(null);
    setLoadingMemo(false);
  }, [startup?.id]);

  if (!startup) return null;

  const generateMemo = async () => {
    setLoadingMemo(true);
    setMemoError(null);
    try {
      const res = await fetch('/api/agent/analyze-startup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ startupId: startup.id, criteria }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate AI fundamental memo.');
      }
      setMemo(data as StartupMemo);
    } catch (err) {
      setMemoError(
        err instanceof Error ? err.message : 'Unable to reach AI agent.'
      );
    } finally {
      setLoadingMemo(false);
    }
  };

  const maxQuarterRev = Math.max(
    1,
    ...startup.quarterlyHistory.map((q) => q.revenueCr)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/35"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col border-l border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-semibold text-teal-800">
                {startup.ticker}
              </span>
              <span aria-hidden="true">·</span>
              <span>{startup.id}</span>
              <span aria-hidden="true">·</span>
              <span>
                {startup.hub} ({startup.microHub})
              </span>
              <span aria-hidden="true">·</span>
              <span>{startup.stage}</span>
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              {startup.name}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">{startup.tagline}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <SignalLabel signal={startup.signal} />
            <button
              type="button"
              onClick={() => onToggleWatchlist(startup.id)}
              className={`rounded-md border p-2 transition-colors ${
                isWatchlisted
                  ? 'border-teal-700 bg-teal-50 text-teal-800'
                  : 'border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
              aria-label="Toggle watchlist"
            >
              <Bookmark
                className="h-4 w-4"
                fill={isWatchlisted ? 'currentColor' : 'none'}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              aria-label="Close detail panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="text-xs text-slate-700">
              <span className="font-semibold text-slate-900">
                Signal Summary:{' '}
              </span>
              <span>{startup.signalRationale}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onAskAgent(startup)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100 whitespace-nowrap"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Ask AI Agent</span>
              </button>
              <button
                type="button"
                onClick={generateMemo}
                disabled={loadingMemo}
                className="inline-flex items-center gap-1.5 rounded-md bg-teal-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-900 disabled:opacity-60 whitespace-nowrap"
              >
                {loadingMemo ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <FileText className="h-3.5 w-3.5" />
                )}
                <span>
                  {loadingMemo ? 'Analyzing...' : 'Generate AI Memo'}
                </span>
              </button>
            </div>
          </div>

          {/* AI Fundamental Memo */}
          {memoError && (
            <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <div className="font-semibold">AI Analysis Unavailable</div>
                <div className="mt-0.5">{memoError}</div>
              </div>
            </div>
          )}

          {memo && (
            <section className="space-y-4 rounded-lg border border-teal-200 bg-teal-50/40 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-teal-200/70 pb-3">
                <div>
                  <div className="text-[11px] font-semibold text-teal-800">
                    AI Equity Research Memo
                  </div>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    {memo.signalHeadline}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-slate-500">
                    AI Fair Value Est.
                  </div>
                  <div className="font-mono text-base font-bold text-teal-900 tabular-nums">
                    ₹{memo.fairValueEstimateInr.toFixed(1)}
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-700">
                {memo.thesisSummary}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold text-emerald-800">
                    Bull Case
                  </h4>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                    {memo.bullCase.map((pt, idx) => (
                      <li key={idx} className="flex gap-1.5">
                        <span className="font-mono text-emerald-700">+</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-red-800">
                    Bear Case &amp; Risks
                  </h4>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                    {memo.bearCase.map((pt, idx) => (
                      <li key={idx} className="flex gap-1.5">
                        <span className="font-mono text-red-700">-</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-teal-200/70 pt-3 text-xs text-slate-700">
                <span className="font-semibold text-slate-900">
                  Entry Strategy:{' '}
                </span>
                <span>{memo.entryStrategy}</span>
              </div>
            </section>
          )}

          {/* Core Fundamental Grid */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-500">
              Fundamental Snapshot
            </h3>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-4">
              {[
                {
                  label: 'Share Price',
                  value: `₹${startup.sharePriceInr.toFixed(1)}`,
                  sub: `${startup.priceChange30dPct >= 0 ? '+' : ''}${startup.priceChange30dPct.toFixed(1)}% (30d)`,
                },
                {
                  label: 'Valuation / MCap',
                  value: `₹${startup.valuationCr.toFixed(1)} Cr`,
                  sub: `Fair Est: ₹${startup.valuationFairValueCr.toFixed(1)} Cr`,
                },
                {
                  label: 'Annual Revenue',
                  value: `₹${startup.annualRevenueCr.toFixed(1)} Cr`,
                  sub: `${startup.revenueGrowthYoYPct}% YoY`,
                },
                {
                  label: 'EV / Sales',
                  value: `${startup.evToSales.toFixed(1)}x`,
                  sub: startup.peRatio ? `P/E: ${startup.peRatio}x` : 'P/E: N/A',
                },
                {
                  label: 'Gross Margin',
                  value: `${startup.grossMarginPct.toFixed(1)}%`,
                  sub: `NRR: ${startup.nrrPct}%`,
                },
                {
                  label: 'EBITDA Margin',
                  value: `${startup.ebitdaMarginPct.toFixed(1)}%`,
                  sub: `PAT: ₹${startup.netProfitCr.toFixed(1)} Cr`,
                },
                {
                  label: 'Cash & Runway',
                  value: `₹${startup.cashReservesCr.toFixed(1)} Cr`,
                  sub:
                    startup.runwayMonths >= 99
                      ? 'Cash-flow positive'
                      : `${startup.runwayMonths} mo runway`,
                },
                {
                  label: 'Leverage & Unit Econ',
                  value: `${startup.debtToEquity.toFixed(2)}x D/E`,
                  sub: `LTV/CAC: ${startup.ltvToCac.toFixed(1)}x`,
                },
              ].map((cell) => (
                <div key={cell.label} className="bg-white px-3.5 py-2.5">
                  <div className="text-[11px] text-slate-500">{cell.label}</div>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    {cell.value}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-slate-500 tabular-nums">
                    {cell.sub}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6-Quarter Revenue Trajectory (SVG) */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-500">
                Quarterly Revenue Trajectory (₹ Cr)
              </h3>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                ROE: {startup.roePct.toFixed(1)}% · Team: {startup.headcount}
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="grid grid-cols-6 items-end gap-3 h-32">
                {startup.quarterlyHistory.map((q) => {
                  const pct = Math.max(
                    12,
                    Math.round((q.revenueCr / maxQuarterRev) * 100)
                  );
                  return (
                    <div
                      key={q.quarter}
                      className="flex h-full flex-col items-center justify-end gap-1.5"
                    >
                      <span className="font-mono text-[10px] font-medium text-slate-700 tabular-nums">
                        {q.revenueCr.toFixed(1)}
                      </span>
                      <div className="flex w-full flex-1 items-end justify-center">
                        <div
                          className="w-8 rounded-t bg-teal-700/85 transition-all"
                          style={{ height: `${pct}%` }}
                          title={`${q.quarter}: ₹${q.revenueCr} Cr · EBITDA ${q.ebitdaMarginPct}%`}
                        />
                      </div>
                      <span className="text-[10px] text-slate-500 whitespace-nowrap">
                        {q.quarter}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Custom Criteria Audit */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-500">
                Custom Screening Criteria Audit ({startup.criteriaPassed}/
                {startup.criteriaTotal} Passed)
              </h3>
              <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums">
                Score: {startup.fundamentalScore}/99
              </span>
            </div>
            <div className="overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] text-slate-500">
                    <th className="px-3 py-2 text-left font-medium">Rule</th>
                    <th className="px-3 py-2 text-right font-medium">Actual</th>
                    <th className="px-3 py-2 text-right font-medium">Target</th>
                    <th className="px-3 py-2 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {startup.audits.map((a) => (
                    <tr key={a.key}>
                      <td className="px-3 py-2 font-medium text-slate-800">
                        {a.label}
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-slate-900 tabular-nums">
                        {a.actualFormatted}
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-slate-500 tabular-nums">
                        {a.thresholdFormatted}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {a.passed ? (
                          <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Pass</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-medium text-red-700">
                            <XCircle className="h-3.5 w-3.5" />
                            <span>Miss</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Catalysts, Risks & Backing */}
          <section className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 text-xs sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="font-semibold text-slate-900">Key Catalyst</div>
              <p className="mt-1 leading-relaxed text-slate-600">
                {startup.keyCatalyst}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="font-semibold text-slate-900">Primary Risk</div>
              <p className="mt-1 leading-relaxed text-slate-600">
                {startup.keyRisk}
              </p>
            </div>
          </section>

          <div className="text-xs text-slate-500">
            <span className="font-semibold text-slate-700">
              Institutional Backing:{' '}
            </span>
            <span>{startup.leadInvestors.join(' · ')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
