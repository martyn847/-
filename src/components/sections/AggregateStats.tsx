import { Target, TrendingUp, Crosshair, Zap, BarChart3, ArrowRight } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import StaggerGrid, { StaggerItem } from '../ui/StaggerGrid';
import { students } from '../../data/students';

export default function AggregateStats() {
  const avgEloBefore = Math.round(students.reduce((s, st) => s + st.before.elo, 0) / students.length);
  const avgEloAfter = Math.round(students.reduce((s, st) => s + st.after.elo, 0) / students.length);
  const avgEloGain = avgEloAfter - avgEloBefore;

  const stats = [
    {
      icon: Target,
      label: 'Faceit Level',
      before: (students.reduce((s, st) => s + st.before.faceitLevel, 0) / students.length).toFixed(1),
      after: (students.reduce((s, st) => s + st.after.faceitLevel, 0) / students.length).toFixed(1),
      diff: `+${((students.reduce((s, st) => s + st.after.faceitLevel, 0) - students.reduce((s, st) => s + st.before.faceitLevel, 0)) / students.length).toFixed(1)}`,
    },
    {
      icon: TrendingUp,
      label: 'Faceit Elo',
      before: avgEloBefore.toString(),
      after: avgEloAfter.toString(),
      diff: `+${avgEloGain}`,
    },
    {
      icon: Crosshair,
      label: 'K/D Ratio',
      before: (students.reduce((s, st) => s + st.before.kd, 0) / students.length).toFixed(2),
      after: (students.reduce((s, st) => s + st.after.kd, 0) / students.length).toFixed(2),
      diff: `+${((students.reduce((s, st) => s + st.after.kd, 0) - students.reduce((s, st) => s + st.before.kd, 0)) / students.length).toFixed(2)}`,
    },
    {
      icon: Zap,
      label: 'ADR',
      before: Math.round(students.reduce((s, st) => s + st.before.adr, 0) / students.length).toString(),
      after: Math.round(students.reduce((s, st) => s + st.after.adr, 0) / students.length).toString(),
      diff: `+${Math.round((students.reduce((s, st) => s + st.after.adr, 0) - students.reduce((s, st) => s + st.before.adr, 0)) / students.length)}`,
    },
    {
      icon: Target,
      label: 'HS %',
      before: `${Math.round(students.reduce((s, st) => s + st.before.hsPercent, 0) / students.length)}%`,
      after: `${Math.round(students.reduce((s, st) => s + st.after.hsPercent, 0) / students.length)}%`,
      diff: `+${Math.round((students.reduce((s, st) => s + st.after.hsPercent, 0) - students.reduce((s, st) => s + st.before.hsPercent, 0)) / students.length)}%`,
    },
    {
      icon: BarChart3,
      label: 'Win Rate',
      before: `${Math.round(students.reduce((s, st) => s + st.before.winRate, 0) / students.length)}%`,
      after: `${Math.round(students.reduce((s, st) => s + st.after.winRate, 0) / students.length)}%`,
      diff: `+${Math.round((students.reduce((s, st) => s + st.after.winRate, 0) - students.reduce((s, st) => s + st.before.winRate, 0)) / students.length)}%`,
    },
  ];

  return (
    <section aria-label="Середній прогрес">
      <AnimatedSection>
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
          <div>
            <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">Загальна картина</h3>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">СЕРЕДНІЙ ПРОГРЕС</h2>
          </div>
        </div>
      </AnimatedSection>

      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map((stat, i) => (
          <StaggerItem key={i}>
            <div className="cs-card rounded-lg p-6 flex flex-col gap-4 h-full">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5">
                    <stat.icon size={20} />
                  </div>
                  <span className="text-cs-text-gray text-sm font-bold uppercase tracking-widest">{stat.label}</span>
                </div>
                <span className="text-green-400 text-sm font-bold font-display">{stat.diff}</span>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-cs-text-gray text-[10px] uppercase tracking-widest">До</span>
                  <span className="text-cs-text-gray font-display font-bold text-2xl">{stat.before}</span>
                </div>
                <ArrowRight className="text-cs-orange mb-1" size={20} />
                <div className="flex flex-col items-end">
                  <span className="text-cs-orange text-[10px] uppercase tracking-widest">Після</span>
                  <span className="text-cs-orange font-display font-bold text-2xl">{stat.after}</span>
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
