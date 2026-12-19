import {
  AlertCircle,
  ArrowRight,
  Bot,
  Check,
  Loader2,
  Send,
  Terminal,
  Trash2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type {
  AgentChatMessage,
  EvaluatedStartup,
  ScreeningCriteria,
} from '../types/startup.ts';
import { SignalLabel } from './SignalBadge.tsx';

interface AgentWorkspaceProps {
  allEvaluatedStartups: EvaluatedStartup[];
  activeCriteria: ScreeningCriteria;
  onApplySuggestedCriteria: (
    patch: Partial<ScreeningCriteria>,
    label: string
  ) => void;
  onSelectStartup: (startup: EvaluatedStartup) => void;
  queuedPrompt: string | null;
  onClearQueuedPrompt: () => void;
  compact?: boolean;
}

const STARTER_QUESTIONS = [
  'Find Strong Buy startups outside Bengaluru with >50% growth and EV/Sales under 6x',
  'Which Karnataka EV & CleanTech startups are already EBITDA profitable?',
  'Compare KVRX, CHAM, and BELG on margins, cash runway, and valuation upside',
  'Design a conservative GARP strategy for Listed SME startups and evaluate all 100',
  'Rank all 10 Karnataka hubs by median revenue growth and Strong Buy density',
];

function renderFormattedLine(line: string, idx: number) {
  // Clean bold **text** parser without raw HTML injection
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span key={idx}>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={i} className="font-semibold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
}

function FormattedMarkdown({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Markdown table block
    if (trimmed.startsWith('|') && i + 1 < lines.length && lines[i + 1].includes('---')) {
      const tableRows: string[][] = [];
      const parseCells = (row: string) =>
        row
          .split('|')
          .slice(1, -1)
          .map((c) => c.trim());
      const headers = parseCells(trimmed);
      i += 2; // skip separator
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableRows.push(parseCells(lines[i].trim()));
        i++;
      }
      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-2 overflow-x-auto rounded-md border border-slate-200"
        >
          <table className="w-full border-collapse text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold text-slate-600">
              <tr className="border-b border-slate-200">
                {headers.map((h, hi) => (
                  <th key={hi} className="px-2.5 py-1.5 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {tableRows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className="px-2.5 py-1.5 font-mono text-[11px] text-slate-800"
                    >
                      {renderFormattedLine(cell, ci)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    if (trimmed.startsWith('### ')) {
      blocks.push(
        <h4
          key={`h4-${i}`}
          className="mt-3 mb-1 text-xs font-bold text-slate-900"
        >
          {renderFormattedLine(trimmed.slice(4), i)}
        </h4>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="mt-3 mb-1 text-sm font-bold text-slate-900"
        >
          {renderFormattedLine(trimmed.slice(3), i)}
        </h3>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const items: string[] = [];
      while (
        i < lines.length &&
        (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))
      ) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-1.5 space-y-1 pl-4 list-disc text-xs text-slate-700">
          {items.map((item, li) => (
            <li key={li}>{renderFormattedLine(item, li)}</li>
          ))}
        </ul>
      );
      continue;
    }

    blocks.push(
      <p key={`p-${i}`} className="my-1.5 text-xs leading-relaxed text-slate-700">
        {renderFormattedLine(trimmed, i)}
      </p>
    );
    i++;
  }

  return <div>{blocks}</div>;
}

export function AgentWorkspace({
  allEvaluatedStartups,
  activeCriteria,
  onApplySuggestedCriteria,
  onSelectStartup,
  queuedPrompt,
  onClearQueuedPrompt,
  compact = false,
}: AgentWorkspaceProps) {
  const [messages, setMessages] = useState<AgentChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [interactionId, setInteractionId] = useState<string | null>(null);
  const [appliedMsgIds, setAppliedMsgIds] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: AgentChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          previousInteractionId: interactionId,
          activeCriteria,
          history: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Agent request failed.');
      }

      if (data.interactionId) {
        setInteractionId(data.interactionId);
      }

      const assistantMsg: AgentChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        toolTrace: data.toolTrace ?? [],
        highlightedStartupIds: data.highlightedStartupIds ?? [],
        suggestedCriteria: data.suggestedCriteria ?? null,
        strategyLabel: data.strategyLabel ?? null,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const errMsg: AgentChatMessage = {
        id: `e-${Date.now()}`,
        role: 'assistant',
        content: '',
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        error:
          err instanceof Error
            ? err.message
            : 'Unable to reach AI screener agent.',
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (queuedPrompt && !loading) {
      const prompt = queuedPrompt;
      onClearQueuedPrompt();
      sendMessage(prompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queuedPrompt]);

  const startupMap = new Map(allEvaluatedStartups.map((s) => [s.id, s]));

  return (
    <div
      className={`flex flex-col bg-white ${
        compact ? 'h-full' : 'mx-auto h-[calc(100vh-65px)] max-w-5xl border-x border-slate-200'
      }`}
    >
      {/* Agent Subheader */}
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-teal-800">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Karnataka Equity Research Agent
            </h2>
            <p className="text-[11px] text-slate-500">
              Queries live fundamentals &amp; evaluates custom signal rules across
              all 100 startups
            </p>
          </div>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setInteractionId(null);
            }}
            className="inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {/* Message Stream */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.length === 0 ? (
          <div className="space-y-5 py-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Ask any fundamental or screening question
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                The agent invokes deterministic screening, comparison, and
                sector-benchmark tools over the 100 Karnataka startups,
                generates trading signals from your custom rules, and can apply
                new strategies directly to your live screener.
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500">
                Suggested Research Queries
              </div>
              <div className="grid grid-cols-1 gap-2">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-left text-xs font-medium text-slate-800 transition-colors hover:border-teal-700 hover:bg-teal-50/40"
                  >
                    <span>{q}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              {msg.role === 'user' ? (
                <div className="max-w-xl rounded-lg bg-slate-900 px-4 py-2.5 text-xs leading-relaxed text-white">
                  {msg.content}
                </div>
              ) : (
                <div className="w-full space-y-3 rounded-lg border border-slate-200 bg-white p-4">
                  {/* Tool Proof-of-Work Trace */}
                  {msg.toolTrace && msg.toolTrace.length > 0 && (
                    <div className="space-y-1 border-b border-slate-100 pb-2.5">
                      {msg.toolTrace.map((trace, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 font-mono text-[11px] text-slate-500"
                        >
                          <Terminal className="h-3 w-3 shrink-0 text-teal-700" />
                          <span className="font-semibold text-slate-700">
                            {trace.toolName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{trace.summary}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.error ? (
                    <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-800">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{msg.error}</span>
                    </div>
                  ) : (
                    <FormattedMarkdown text={msg.content} />
                  )}

                  {/* Apply Suggested Strategy Action */}
                  {msg.suggestedCriteria && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-teal-200 bg-teal-50/50 px-3 py-2">
                      <div className="text-xs text-teal-950">
                        <span className="font-semibold">
                          Strategy Evaluated:{' '}
                        </span>
                        <span>{msg.strategyLabel || 'Custom AI Rules'}</span>
                      </div>
                      <button
                        type="button"
                        disabled={Boolean(appliedMsgIds[msg.id])}
                        onClick={() => {
                          onApplySuggestedCriteria(
                            msg.suggestedCriteria!,
                            msg.strategyLabel || 'AI Strategy'
                          );
                          setAppliedMsgIds((prev) => ({
                            ...prev,
                            [msg.id]: true,
                          }));
                        }}
                        className="inline-flex items-center gap-1.5 rounded bg-teal-800 px-3 py-1 text-xs font-medium text-white hover:bg-teal-900 disabled:bg-emerald-700 whitespace-nowrap"
                      >
                        {appliedMsgIds[msg.id] ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Applied to Screener</span>
                          </>
                        ) : (
                          <span>Apply Strategy to Screener</span>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Referenced Startups Strip */}
                  {msg.highlightedStartupIds &&
                    msg.highlightedStartupIds.length > 0 && (
                      <div className="border-t border-slate-100 pt-2.5">
                        <div className="mb-1.5 text-[11px] font-semibold text-slate-500">
                          Inspect Referenced Startups
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.highlightedStartupIds.slice(0, 8).map((id) => {
                            const st = startupMap.get(id);
                            if (!st) return null;
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => onSelectStartup(st)}
                                className="inline-flex items-center gap-2 rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-left text-xs transition-colors hover:border-teal-700 hover:bg-white"
                              >
                                <span className="font-mono font-semibold text-teal-800">
                                  {st.ticker}
                                </span>
                                <span className="font-medium text-slate-800">
                                  {st.name}
                                </span>
                                <SignalLabel signal={st.signal} compact />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                </div>
              )}
            </div>
          ))
        )}

        {loading && (
          <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-teal-700" />
            <span>
              Screening Karnataka startup fundamentals and computing trading
              signals...
            </span>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="border-t border-slate-200 bg-white p-4"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about fundamentals, custom criteria, or compare Karnataka startups..."
            disabled={loading}
            className="flex-1 rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:bg-white focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 rounded-md bg-teal-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Analyze</span>
          </button>
        </div>
      </form>
    </div>
  );
}
