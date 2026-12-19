import { MessageSquare, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AgentWorkspace } from './components/AgentWorkspace.tsx';
import { CriteriaSidebar } from './components/CriteriaSidebar.tsx';
import { HubAnalytics } from './components/HubAnalytics.tsx';
import { ScreenerTable } from './components/ScreenerTable.tsx';
import { StartupDetailDrawer } from './components/StartupDetailDrawer.tsx';
import { KARNATAKA_STARTUPS } from './data/karnatakaStartups.ts';
import type {
  EvaluatedStartup,
  KarnatakaHub,
  KarnatakaStartup,
  ScreeningCriteria,
  StartupSector,
} from './types/startup.ts';
import {
  DEFAULT_CRITERIA,
  STRATEGY_PRESETS,
  evaluateStartup,
} from './utils/signalEngine.ts';

type ActiveView = 'screener' | 'agent' | 'analytics';

const STORAGE_CRITERIA_KEY = 'ka_screener_criteria_v1';
const STORAGE_WATCHLIST_KEY = 'ka_screener_watchlist_v1';

export default function App() {
  const [rawStartups, setRawStartups] =
    useState<KarnatakaStartup[]>(KARNATAKA_STARTUPS);
  const [activeView, setActiveView] = useState<ActiveView>('screener');
  const [criteria, setCriteria] = useState<ScreeningCriteria>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CRITERIA_KEY);
      if (saved) {
        return { ...DEFAULT_CRITERIA, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_CRITERIA;
  });
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [watchlistIds, setWatchlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WATCHLIST_KEY);
      if (saved) return JSON.parse(saved) as string[];
    } catch {
      // ignore
    }
    return ['KVRX', 'NARM', 'SAHY']
      .map((t) => KARNATAKA_STARTUPS.find((s) => s.ticker === t)?.id)
      .filter((id): id is string => Boolean(id));
  });
  const [selectedStartupId, setSelectedStartupId] = useState<string | null>(
    null
  );
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/startups')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.startups && Array.isArray(data.startups)) {
          setRawStartups(data.startups);
        }
      })
      .catch(() => {
        // Fallback already populated from bundled KARNATAKA_STARTUPS
      });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CRITERIA_KEY, JSON.stringify(criteria));
    } catch {
      // ignore
    }
  }, [criteria]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WATCHLIST_KEY, JSON.stringify(watchlistIds));
    } catch {
      // ignore
    }
  }, [watchlistIds]);

  const allEvaluated = useMemo(
    () => rawStartups.map((s) => evaluateStartup(s, criteria)),
    [rawStartups, criteria]
  );

  const scopedEvaluated = useMemo(
    () => allEvaluated.filter((s) => s.matchesScopeFilters),
    [allEvaluated]
  );

  const selectedStartup = useMemo(
    () => allEvaluated.find((s) => s.id === selectedStartupId) ?? null,
    [allEvaluated, selectedStartupId]
  );

  const handleApplyPreset = (presetId: string) => {
    const preset = STRATEGY_PRESETS.find((p) => p.id === presetId);
    if (preset) {
      setCriteria(preset.criteria);
      setActivePresetId(preset.id);
    }
  };

  const handleCriteriaChange = (next: ScreeningCriteria) => {
    setCriteria(next);
    setActivePresetId(null);
  };

  const handleResetCriteria = () => {
    setCriteria(DEFAULT_CRITERIA);
    setActivePresetId(null);
  };

  const handleApplySuggestedCriteria = (
    patch: Partial<ScreeningCriteria>,
    _label: string
  ) => {
    setCriteria((prev) => ({
      ...prev,
      ...patch,
    }));
    setActivePresetId(null);
  };

  const handleToggleWatchlist = (id: string) => {
    setWatchlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAskAgentAboutStartup = (startup: EvaluatedStartup) => {
    setSelectedStartupId(null);
    setQueuedPrompt(
      `Analyze ${startup.name} (${startup.ticker}) in ${startup.hub} across its fundamentals, unit economics, valuation multiple, and active ${startup.signal} trading signal.`
    );
    if (activeView !== 'agent') {
      setCopilotOpen(true);
    }
  };

  const handleFilterHubFromAnalytics = (hub: KarnatakaHub) => {
    setCriteria((prev) => ({ ...prev, hubs: [hub], sectors: [] }));
    setActivePresetId(null);
    setActiveView('screener');
  };

  const handleFilterSectorFromAnalytics = (sector: StartupSector) => {
    setCriteria((prev) => ({ ...prev, sectors: [sector], hubs: [] }));
    setActivePresetId(null);
    setActiveView('screener');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-8 border-b border-slate-200 bg-white px-6 py-3.5">
        <a
          href="#screener"
          onClick={(e) => {
            e.preventDefault();
            setActiveView('screener');
          }}
          className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          Karnataka Alpha Screener
        </a>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => setActiveView('screener')}
            className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'screener'
                ? 'border-teal-800 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Screener
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveView('agent');
              setCopilotOpen(false);
            }}
            className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'agent'
                ? 'border-teal-800 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            AI Agent
          </button>
          <button
            type="button"
            onClick={() => setActiveView('analytics')}
            className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'analytics'
                ? 'border-teal-800 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Hub Analytics
          </button>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => {
              if (activeView === 'agent') {
                setActiveView('screener');
              } else {
                setCopilotOpen(!copilotOpen);
              }
            }}
            className="inline-flex items-center gap-2 rounded-md bg-teal-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-900 whitespace-nowrap shrink-0"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>
              {activeView === 'agent'
                ? 'View Screener'
                : copilotOpen
                ? 'Close Copilot'
                : 'Ask AI Agent'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      {activeView === 'screener' && (
        <main className="flex flex-col lg:flex-row">
          <CriteriaSidebar
            criteria={criteria}
            onChange={handleCriteriaChange}
            activePresetId={activePresetId}
            onApplyPreset={handleApplyPreset}
            onReset={handleResetCriteria}
          />
          <ScreenerTable
            startups={scopedEvaluated}
            totalUniverseCount={rawStartups.length}
            selectedId={selectedStartupId}
            onSelectStartup={(s) => setSelectedStartupId(s.id)}
            watchlistIds={watchlistIds}
            onToggleWatchlist={handleToggleWatchlist}
            onResetFilters={handleResetCriteria}
          />
        </main>
      )}

      {activeView === 'agent' && (
        <main>
          <AgentWorkspace
            allEvaluatedStartups={allEvaluated}
            activeCriteria={criteria}
            onApplySuggestedCriteria={handleApplySuggestedCriteria}
            onSelectStartup={(s) => setSelectedStartupId(s.id)}
            queuedPrompt={queuedPrompt}
            onClearQueuedPrompt={() => setQueuedPrompt(null)}
          />
        </main>
      )}

      {activeView === 'analytics' && (
        <main>
          <HubAnalytics
            startups={allEvaluated}
            onFilterHub={handleFilterHubFromAnalytics}
            onFilterSector={handleFilterSectorFromAnalytics}
            onSelectStartup={(s) => setSelectedStartupId(s.id)}
          />
        </main>
      )}

      {/* Docked Slide-Over AI Copilot Drawer (available from Screener & Hub Analytics) */}
      {copilotOpen && activeView !== 'agent' && (
        <div className="fixed inset-y-0 right-0 z-40 flex w-full max-w-lg flex-col border-l border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5">
            <span className="text-xs font-semibold text-slate-700">
              AI Screener Copilot
            </span>
            <button
              type="button"
              onClick={() => setCopilotOpen(false)}
              className="rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900"
              aria-label="Close copilot"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 min-h-0">
            <AgentWorkspace
              allEvaluatedStartups={allEvaluated}
              activeCriteria={criteria}
              onApplySuggestedCriteria={handleApplySuggestedCriteria}
              onSelectStartup={(s) => setSelectedStartupId(s.id)}
              queuedPrompt={queuedPrompt}
              onClearQueuedPrompt={() => setQueuedPrompt(null)}
              compact
            />
          </div>
        </div>
      )}

      {/* Startup Detail & Fundamental Memo Drawer */}
      <StartupDetailDrawer
        startup={selectedStartup}
        criteria={criteria}
        isWatchlisted={
          selectedStartup ? watchlistIds.includes(selectedStartup.id) : false
        }
        onToggleWatchlist={handleToggleWatchlist}
        onClose={() => setSelectedStartupId(null)}
        onAskAgent={handleAskAgentAboutStartup}
      />
    </div>
  );
}
