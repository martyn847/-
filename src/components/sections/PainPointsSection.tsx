import { AlertTriangle, TrendingDown, Clock, Brain } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import StaggerGrid, { StaggerItem } from '../ui/StaggerGrid';

const painPoints = [
  {
    icon: TrendingDown,
    title: 'Застряг на рангу',
    desc: 'Граєш місяцями, але рейтинг не росте. Не розумієш, що саме заважає піднятися вище.',
  },
  {
    icon: AlertTriangle,
    title: 'Повторюєш помилки',
    desc: 'Одні й ті ж самі помилки кожен матч: невірне позиціонування, погані тайминги, зайва агресія.',
  },
  {
    icon: Clock,
    title: 'Час без результату',
    desc: 'Тренуєшся годинами в aim-тренерах, але в реальних матчах нічого не змінюється.',
  },
  {
    icon: Brain,
    title: 'Не знаєш що робити',
    desc: 'Немає чіткого плану розвитку. Дивишся гайди, але не можеш зібрати все в систему.',
  },
];

export default function PainPointsSection() {
  return (
    <section aria-label="Знайомі проблеми">
      <AnimatedSection>
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
          <div>
            <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">Знайомо?</h3>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase text-balance">
              ПРОБЛЕМИ, ЯКІ ЗАВАЖАЮТЬ РОСТИ
            </h2>
          </div>
        </div>
      </AnimatedSection>

      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {painPoints.map((point, i) => (
          <StaggerItem key={i}>
            <div className="cs-card p-6 rounded-lg group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500/40 group-hover:bg-red-500/70 transition-colors" />
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-md bg-red-500/10 flex items-center justify-center text-red-400 border border-red-500/20 shrink-0 group-hover:bg-red-500/20 transition-colors">
                  <point.icon size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold font-display uppercase text-white mb-2 group-hover:text-red-400 transition-colors">
                    {point.title}
                  </h4>
                  <p className="text-cs-text-gray text-sm leading-relaxed">{point.desc}</p>
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
