interface EloTimelineProps {
  before: number;
  after: number;
}

export default function EloTimeline({ before, after }: EloTimelineProps) {
  const diff = after - before;
  const steps = 6;
  const stepValue = diff / (steps - 1);
  const points = Array.from({ length: steps }, (_, i) => Math.round(before + stepValue * i));
  const maxElo = after + 100;
  const minElo = before - 100;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-cs-text-gray text-xs font-bold uppercase tracking-widest">Elo прогрес</span>
        <span className="text-green-400 text-xs font-bold">+{diff} Elo</span>
      </div>
      <div className="relative h-20 flex items-end gap-1">
        {points.map((elo, i) => {
          const height = ((elo - minElo) / (maxElo - minElo)) * 100;
          const isFirst = i === 0;
          const isLast = i === points.length - 1;
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <span
                className={`text-[9px] font-mono ${
                  isLast ? 'text-cs-orange font-bold' : isFirst ? 'text-cs-text-gray' : 'text-cs-text-gray/50'
                }`}
              >
                {isFirst || isLast ? elo : ''}
              </span>
              <div
                className={`w-full rounded-t transition-all duration-500 ${
                  isLast
                    ? 'bg-cs-orange shadow-[0_0_10px_rgba(255,149,0,0.3)]'
                    : 'bg-gradient-to-t from-cs-panel-light to-cs-text-gray/20'
                }`}
                style={{ height: `${height}%`, minHeight: '4px' }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
