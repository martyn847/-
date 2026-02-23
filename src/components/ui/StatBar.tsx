interface StatBarProps {
  label: string;
  before: number;
  after: number;
  max: number;
  unit?: string;
  decimals?: number;
}

export default function StatBar({ label, before, after, max, unit, decimals = 0 }: StatBarProps) {
  const beforePct = Math.min((before / max) * 100, 100);
  const afterPct = Math.min((after / max) * 100, 100);
  const diff = after - before;
  const isPositive = diff > 0;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-cs-text-gray text-xs font-bold uppercase tracking-widest">{label}</span>
        <span className={`text-xs font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{decimals > 0 ? diff.toFixed(decimals) : Math.round(diff)}{unit || ''}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-cs-text-gray text-[11px] w-10 shrink-0 text-right font-mono">
          {decimals > 0 ? before.toFixed(decimals) : before}{unit || ''}
        </span>
        <div className="flex-1 h-2 bg-cs-dark rounded-full overflow-hidden border border-white/5">
          <div
            className="h-full bg-cs-text-gray/40 rounded-full transition-all duration-700"
            style={{ width: `${beforePct}%` }}
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-cs-orange text-[11px] w-10 shrink-0 text-right font-mono font-bold">
          {decimals > 0 ? after.toFixed(decimals) : after}{unit || ''}
        </span>
        <div className="flex-1 h-2 bg-cs-dark rounded-full overflow-hidden border border-white/5">
          <div
            className="h-full bg-gradient-to-r from-cs-orange to-cs-orange/70 rounded-full transition-all duration-700 shadow-[0_0_8px_rgba(255,149,0,0.3)]"
            style={{ width: `${afterPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
