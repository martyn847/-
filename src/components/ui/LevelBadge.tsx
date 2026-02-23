interface LevelBadgeProps {
  level: number;
  variant: 'before' | 'after';
}

export default function LevelBadge({ level, variant }: LevelBadgeProps) {
  const colors: Record<string, string> = {
    before: 'bg-cs-panel-light border-white/10 text-cs-text-gray',
    after:
      level >= 10
        ? 'bg-gradient-to-br from-cs-orange/20 to-cs-orange/5 border-cs-orange/50 text-cs-orange shadow-[0_0_15px_rgba(255,149,0,0.2)]'
        : 'bg-gradient-to-br from-cs-panel-light to-cs-panel border-cs-orange/30 text-cs-orange',
  };

  return (
    <div className={`flex flex-col items-center gap-1.5 px-5 py-3 rounded-lg border ${colors[variant]}`}>
      <span className="text-[10px] uppercase tracking-widest font-bold">
        {variant === 'before' ? 'До' : 'Після'}
      </span>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-display font-bold">{level}</span>
        <span className="text-xs opacity-70">lvl</span>
      </div>
    </div>
  );
}
