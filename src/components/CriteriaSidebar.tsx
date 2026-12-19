import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import {
  ALL_KARNATAKA_HUBS,
  ALL_MARKET_STAGES,
  ALL_STARTUP_SECTORS,
} from '../data/karnatakaStartups.ts';
import type {
  KarnatakaHub,
  MarketStage,
  ScreeningCriteria,
  StartupSector,
} from '../types/startup.ts';
import { DEFAULT_CRITERIA, STRATEGY_PRESETS } from '../utils/signalEngine.ts';

interface CriteriaSidebarProps {
  criteria: ScreeningCriteria;
  onChange: (next: ScreeningCriteria) => void;
  activePresetId: string | null;
  onApplyPreset: (presetId: string) => void;
  onReset: () => void;
}

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: SliderRowProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="font-mono font-semibold text-slate-900 tabular-nums">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded bg-slate-200 accent-teal-700"
      />
    </div>
  );
}

export function CriteriaSidebar({
  criteria,
  onChange,
  activePresetId,
  onApplyPreset,
  onReset,
}: CriteriaSidebarProps) {
  const toggleHub = (hub: KarnatakaHub) => {
    const exists = criteria.hubs.includes(hub);
    onChange({
      ...criteria,
      hubs: exists
        ? criteria.hubs.filter((h) => h !== hub)
        : [...criteria.hubs, hub],
    });
  };

  const toggleSector = (sector: StartupSector) => {
    const exists = criteria.sectors.includes(sector);
    onChange({
      ...criteria,
      sectors: exists
        ? criteria.sectors.filter((s) => s !== sector)
        : [...criteria.sectors, sector],
    });
  };

  const toggleStage = (stage: MarketStage) => {
    const exists = criteria.stages.includes(stage);
    onChange({
      ...criteria,
      stages: exists
        ? criteria.stages.filter((st) => st !== stage)
        : [...criteria.stages, stage],
    });
  };

  const isDefault =
    JSON.stringify(criteria) === JSON.stringify(DEFAULT_CRITERIA);

  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white lg:w-76 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-slate-600" />
          <h2 className="text-sm font-semibold text-slate-900">
            Signal Criteria
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          disabled={isDefault}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="space-y-6 p-4">
        {/* Preset Strategies */}
        <section className="space-y-2">
          <h3 className="text-xs font-semibold text-slate-500">
            Strategy Presets
          </h3>
          <div className="grid grid-cols-1 gap-1.5">
            {STRATEGY_PRESETS.map((preset) => {
              const active = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyPreset(preset.id)}
                  className={`w-full rounded-md border px-3 py-2 text-left transition-colors ${
                    active
                      ? 'border-teal-700 bg-teal-50/70 text-teal-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-semibold">{preset.name}</div>
                  <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                    {preset.description}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Fundamental Thresholds */}
        <section className="space-y-3.5 border-t border-slate-200 pt-4">
          <h3 className="text-xs font-semibold text-slate-500">
            Fundamental Thresholds
          </h3>

          <SliderRow
            label="Min YoY Growth"
            value={criteria.minRevenueGrowthPct}
            min={0}
            max={140}
            step={5}
            unit="%"
            onChange={(v) =>
              onChange({ ...criteria, minRevenueGrowthPct: v })
            }
          />

          <SliderRow
            label="Max EV / Sales"
            value={criteria.maxEvToSales}
            min={2}
            max={15}
            step={0.5}
            unit="x"
            onChange={(v) => onChange({ ...criteria, maxEvToSales: v })}
          />

          <SliderRow
            label="Min Gross Margin"
            value={criteria.minGrossMarginPct}
            min={20}
            max={85}
            step={2}
            unit="%"
            onChange={(v) =>
              onChange({ ...criteria, minGrossMarginPct: v })
            }
          />

          <SliderRow
            label="Min EBITDA Margin"
            value={criteria.minEbitdaMarginPct}
            min={-20}
            max={25}
            step={1}
            unit="%"
            onChange={(v) =>
              onChange({ ...criteria, minEbitdaMarginPct: v })
            }
          />

          <SliderRow
            label="Max Debt / Equity"
            value={criteria.maxDebtToEquity}
            min={0.1}
            max={1.2}
            step={0.05}
            unit="x"
            onChange={(v) => onChange({ ...criteria, maxDebtToEquity: v })}
          />

          <SliderRow
            label="Min Cash Runway"
            value={criteria.minRunwayMonths}
            min={6}
            max={48}
            step={3}
            unit=" mo"
            onChange={(v) => onChange({ ...criteria, minRunwayMonths: v })}
          />

          <SliderRow
            label="Min LTV / CAC"
            value={criteria.minLtvToCac}
            min={1.5}
            max={6.0}
            step={0.2}
            unit="x"
            onChange={(v) => onChange({ ...criteria, minLtvToCac: v })}
          />

          <label className="flex cursor-pointer items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
            <span>Net Profitable Only (PAT &gt; 0)</span>
            <input
              type="checkbox"
              checked={criteria.profitableOnly}
              onChange={(e) =>
                onChange({ ...criteria, profitableOnly: e.target.checked })
              }
              className="h-4 w-4 rounded border-slate-300 accent-teal-700"
            />
          </label>
        </section>

        {/* Market Stage */}
        <section className="space-y-2 border-t border-slate-200 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-slate-500">
              Market Stage
            </h3>
            {criteria.stages.length > 0 && (
              <button
                type="button"
                onClick={() => onChange({ ...criteria, stages: [] })}
                className="text-[11px] font-medium text-teal-700 hover:underline"
              >
                All
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {ALL_MARKET_STAGES.map((stage) => {
              const active = criteria.stages.includes(stage);
              return (
                <button
                  key={stage}
                  type="button"
                  onClick={() => toggleStage(stage)}
                  className={`rounded border px-2 py-1.5 text-left text-[11px] font-medium transition-colors truncate ${
                    active
                      ? 'border-teal-700 bg-teal-50 text-teal-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {stage}
                </button>
              );
            })}
          </div>
        </section>

        {/* Karnataka Hubs */}
        <section className="space-y-2 border-t border-slate-200 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-slate-500">
              Karnataka Hubs
            </h3>
            {criteria.hubs.length > 0 && (
              <button
                type="button"
                onClick={() => onChange({ ...criteria, hubs: [] })}
                className="text-[11px] font-medium text-teal-700 hover:underline"
              >
                All Hubs
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {ALL_KARNATAKA_HUBS.map((hub) => {
              const active = criteria.hubs.includes(hub);
              return (
                <button
                  key={hub}
                  type="button"
                  onClick={() => toggleHub(hub)}
                  className={`rounded border px-2 py-1.5 text-left text-[11px] font-medium transition-colors truncate ${
                    active
                      ? 'border-teal-700 bg-teal-50 text-teal-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {hub}
                </button>
              );
            })}
          </div>
        </section>

        {/* Sectors */}
        <section className="space-y-2 border-t border-slate-200 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-slate-500">Sectors</h3>
            {criteria.sectors.length > 0 && (
              <button
                type="button"
                onClick={() => onChange({ ...criteria, sectors: [] })}
                className="text-[11px] font-medium text-teal-700 hover:underline"
              >
                All Sectors
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {ALL_STARTUP_SECTORS.map((sector) => {
              const active = criteria.sectors.includes(sector);
              return (
                <button
                  key={sector}
                  type="button"
                  onClick={() => toggleSector(sector)}
                  className={`rounded border px-2.5 py-1.5 text-left text-[11px] font-medium transition-colors truncate ${
                    active
                      ? 'border-teal-700 bg-teal-50 text-teal-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {sector}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </aside>
  );
}
