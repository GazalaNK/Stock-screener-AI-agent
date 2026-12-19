import { ArrowDownRight, ArrowUpRight, Eye, Minus, TrendingUp } from 'lucide-react';
import type { TradingSignal } from '../types/startup.ts';

interface SignalBadgeProps {
  signal: TradingSignal;
  compact?: boolean;
}

export function SignalLabel({ signal, compact = false }: SignalBadgeProps) {
  const styles: Record<
    TradingSignal,
    { text: string; bg: string; border: string }
  > = {
    'STRONG BUY': {
      text: 'text-emerald-800',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
    },
    ACCUMULATE: {
      text: 'text-teal-800',
      bg: 'bg-teal-50',
      border: 'border-teal-200',
    },
    HOLD: {
      text: 'text-amber-800',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
    },
    WATCH: {
      text: 'text-slate-700',
      bg: 'bg-slate-100',
      border: 'border-slate-200',
    },
    REDUCE: {
      text: 'text-red-800',
      bg: 'bg-red-50',
      border: 'border-red-200',
    },
  };

  const cfg = styles[signal];

  const Icon =
    signal === 'STRONG BUY'
      ? TrendingUp
      : signal === 'ACCUMULATE'
      ? ArrowUpRight
      : signal === 'HOLD'
      ? Minus
      : signal === 'WATCH'
      ? Eye
      : ArrowDownRight;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border font-mono font-semibold tracking-tight whitespace-nowrap shrink-0 ${
        cfg.bg
      } ${cfg.text} ${cfg.border} ${
        compact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2 py-0.5 text-xs'
      }`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{signal}</span>
    </span>
  );
}
