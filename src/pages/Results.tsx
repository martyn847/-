import {
  TrendingUp,
  ArrowRight,
  ChevronUp,
  Clock,
  Target,
  Crosshair,
  BarChart3,
  Users,
  Award,
  Zap,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface StudentResult {
  id: number;
  name: string;
  avatar: string;
  duration: string;
  sessions: number;
  package: string;
  before: {
    faceitLevel: number;
    elo: number;
    kd: number;
    adr: number;
    hsPercent: number;
    winRate: number;
    rating: number;
  };
  after: {
    faceitLevel: number;
    elo: number;
    kd: number;
    adr: number;
    hsPercent: number;
    winRate: number;
    rating: number;
  };
  quote: string;
  highlight?: string;
}

const students: StudentResult[] = [
  {
    id: 1,
    name: 'Sasha_CS',
    avatar: 'https://i.pravatar.cc/150?u=1',
    duration: '2 місяці',
    sessions: 12,
    package: 'Повне опанування',
    before: { faceitLevel: 4, elo: 1250, kd: 0.85, adr: 62, hsPercent: 38, winRate: 44, rating: 0.82 },
    after: { faceitLevel: 8, elo: 2050, kd: 1.18, adr: 84, hsPercent: 52, winRate: 58, rating: 1.15 },
    quote: 'Мартин пояснив макро-гру так, як я ніколи раніше не розумів. За два місяці я підняв 800 ело.',
    highlight: '+800 Elo',
  },
  {
    id: 2,
    name: 'KilleR_UA',
    avatar: 'https://i.pravatar.cc/150?u=2',
    duration: '3 місяці',
    sessions: 18,
    package: 'Повне опанування',
    before: { faceitLevel: 7, elo: 1780, kd: 1.02, adr: 76, hsPercent: 45, winRate: 50, rating: 1.01 },
    after: { faceitLevel: 10, elo: 2650, kd: 1.35, adr: 92, hsPercent: 56, winRate: 62, rating: 1.32 },
    quote: 'Нарешті апнув 10 лвл! Дякую за розбір демок і роботу над помилками.',
    highlight: 'Level 10!',
  },
  {
    id: 3,
    name: 'Anna_AWP',
    avatar: 'https://i.pravatar.cc/150?u=3',
    duration: '6 тижнів',
    sessions: 8,
    package: 'Сесія 1-на-1',
    before: { faceitLevel: 3, elo: 1050, kd: 0.72, adr: 55, hsPercent: 32, winRate: 40, rating: 0.71 },
    after: { faceitLevel: 6, elo: 1620, kd: 1.05, adr: 74, hsPercent: 48, winRate: 54, rating: 1.04 },
    quote: 'Дуже крутий підхід до навчання новачків. Все чітко, зрозуміло і без нервів.',
    highlight: '+570 Elo',
  },
  {
    id: 4,
    name: 'Ghost_Rider',
    avatar: 'https://i.pravatar.cc/150?u=5',
    duration: '2.5 місяці',
    sessions: 15,
    package: 'Повне опанування',
    before: { faceitLevel: 5, elo: 1420, kd: 0.92, adr: 68, hsPercent: 41, winRate: 47, rating: 0.91 },
    after: { faceitLevel: 9, elo: 2380, kd: 1.28, adr: 88, hsPercent: 54, winRate: 60, rating: 1.25 },
    quote: 'Покращив розуміння позиціонування. Раніше просто бігав і стріляв, тепер думаю.',
    highlight: '+960 Elo',
  },
  {
    id: 5,
    name: 'Elena_Pro',
    avatar: 'https://i.pravatar.cc/150?u=6',
    duration: '2 місяці',
    sessions: 10,
    package: 'Сесія 1-на-1',
    before: { faceitLevel: 2, elo: 870, kd: 0.65, adr: 50, hsPercent: 28, winRate: 38, rating: 0.64 },
    after: { faceitLevel: 6, elo: 1580, kd: 1.08, adr: 76, hsPercent: 46, winRate: 55, rating: 1.06 },
    quote: 'Не думала що тренер може так сильно вплинути на гру. Це було вау!',
    highlight: '+710 Elo',
  },
  {
    id: 6,
    name: 'V1per_Snipe',
    avatar: 'https://i.pravatar.cc/150?u=7',
    duration: '4 місяці',
    sessions: 22,
    package: 'Повне опанування',
    before: { faceitLevel: 6, elo: 1580, kd: 0.98, adr: 72, hsPercent: 43, winRate: 48, rating: 0.96 },
    after: { faceitLevel: 10, elo: 2820, kd: 1.42, adr: 96, hsPercent: 58, winRate: 64, rating: 1.38 },
    quote: 'Від 6 до 10 лвл за 4 місяці. Структурований підхід реально працює.',
    highlight: 'Level 10!',
  },
];

function StatBar({ label, before, after, max, unit, decimals = 0 }: {
  label: string;
  before: number;
  after: number;
  max: number;
  unit?: string;
  decimals?: number;
}) {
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
      {/* Before bar */}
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
      {/* After bar */}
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

function EloTimeline({ before, after }: { before: number; after: number }) {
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
              <span className={`text-[9px] font-mono ${isLast ? 'text-cs-orange font-bold' : isFirst ? 'text-cs-text-gray' : 'text-cs-text-gray/50'}`}>
                {isFirst || isLast ? elo : ''}
              </span>
              <div
                className={`w-full rounded-t transition-all duration-500 ${
                  isLast ? 'bg-cs-orange shadow-[0_0_10px_rgba(255,149,0,0.3)]' : 'bg-gradient-to-t from-cs-panel-light to-cs-text-gray/20'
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

function LevelBadge({ level, variant }: { level: number; variant: 'before' | 'after' }) {
  const colors: Record<string, string> = {
    before: 'bg-cs-panel-light border-white/10 text-cs-text-gray',
    after: level >= 10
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

function StudentCard({ student, isExpanded, onToggle }: {
  student: StudentResult;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="cs-card rounded-lg overflow-hidden">
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full p-6 flex items-center gap-4 text-left cursor-pointer group"
      >
        <div className="h-14 w-14 rounded-full overflow-hidden bg-cs-panel border-2 border-white/10 group-hover:border-cs-orange/50 transition-colors shrink-0">
          <img src={student.avatar} alt={student.name} className="h-full w-full object-cover" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-white font-display font-bold text-lg uppercase">{student.name}</h3>
            {student.highlight && (
              <span className="bg-cs-orange/10 text-cs-orange text-[10px] font-bold px-2 py-0.5 rounded-sm border border-cs-orange/30 uppercase tracking-wider">
                {student.highlight}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-cs-text-gray text-xs mt-1">
            <span className="flex items-center gap-1"><Clock size={12} />{student.duration}</span>
            <span className="w-px h-3 bg-white/10" />
            <span>{student.sessions} сесій</span>
            <span className="w-px h-3 bg-white/10" />
            <span className="text-cs-orange">{student.package}</span>
          </div>
        </div>

        {/* Level comparison mini */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-cs-text-gray font-display font-bold text-xl">Lvl {student.before.faceitLevel}</span>
          <ArrowRight className="text-cs-orange" size={18} />
          <span className="text-cs-orange font-display font-bold text-xl">Lvl {student.after.faceitLevel}</span>
        </div>

        <ChevronUp
          size={20}
          className={`text-cs-text-gray group-hover:text-cs-orange transition-all duration-300 shrink-0 ${isExpanded ? '' : 'rotate-180'}`}
        />
      </button>

      {/* Expandable detail */}
      <div className={`grid transition-all duration-400 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="px-6 pb-6 flex flex-col gap-6">
            {/* Level + Elo comparison */}
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Levels */}
              <div className="flex items-center justify-center gap-4 lg:gap-6 bg-cs-dark/50 border border-white/10 rounded-lg p-5 lg:w-64 shrink-0">
                <LevelBadge level={student.before.faceitLevel} variant="before" />
                <div className="flex flex-col items-center gap-1">
                  <ArrowRight className="text-cs-orange" size={24} />
                  <span className="text-green-400 text-[10px] font-bold">
                    +{student.after.faceitLevel - student.before.faceitLevel} LVL
                  </span>
                </div>
                <LevelBadge level={student.after.faceitLevel} variant="after" />
              </div>

              {/* Elo chart */}
              <div className="flex-1 bg-cs-dark/50 border border-white/10 rounded-lg p-5">
                <EloTimeline before={student.before.elo} after={student.after.elo} />
              </div>
            </div>

            {/* Stat bars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 bg-cs-dark/50 border border-white/10 rounded-lg p-5">
              <StatBar label="K/D Ratio" before={student.before.kd} after={student.after.kd} max={2.0} decimals={2} />
              <StatBar label="ADR" before={student.before.adr} after={student.after.adr} max={120} />
              <StatBar label="HS %" before={student.before.hsPercent} after={student.after.hsPercent} max={100} unit="%" />
              <StatBar label="Win Rate" before={student.before.winRate} after={student.after.winRate} max={100} unit="%" />
              <StatBar label="HLTV Rating" before={student.before.rating} after={student.after.rating} max={2.0} decimals={2} />
              <StatBar label="Faceit Elo" before={student.before.elo} after={student.after.elo} max={3500} />
            </div>

            {/* Quote */}
            <div className="flex gap-4 items-start bg-cs-dark/30 border border-white/5 rounded-lg p-5">
              <Star className="text-cs-orange shrink-0 mt-0.5" size={18} fill="currentColor" />
              <p className="text-slate-300 text-sm leading-relaxed italic">
                {'"'}{student.quote}{'"'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Results() {
  const [expandedId, setExpandedId] = useState<number | null>(students[0].id);

  const avgEloBefore = Math.round(students.reduce((s, st) => s + st.before.elo, 0) / students.length);
  const avgEloAfter = Math.round(students.reduce((s, st) => s + st.after.elo, 0) / students.length);
  const avgEloGain = avgEloAfter - avgEloBefore;
  const totalSessions = students.reduce((s, st) => s + st.sessions, 0);
  const lvl10Count = students.filter((s) => s.after.faceitLevel >= 10).length;

  return (
    <div className="flex flex-col gap-24 relative z-10 w-full">
      {/* Hero */}
      <header className="relative pt-32 pb-16 lg:pt-44 lg:pb-24 px-4 flex flex-col items-center overflow-hidden w-full">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(11, 15, 18, 0.8), rgba(11, 15, 18, 1)), url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cs-orange/30 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto text-center w-full">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-cs-orange/10 border border-cs-orange/30 text-cs-orange text-xs font-bold tracking-widest mb-6 backdrop-blur-sm uppercase">
            <TrendingUp size={14} />
            ДОВЕДЕНО РЕЗУЛЬТАТАМИ
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-gradient-silver tracking-tight leading-[0.85] mb-6">
            РЕАЛЬНІ РЕЗУЛЬТАТИ
          </h1>
          <p className="text-cs-text-gray text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Кожен учень - реальна людина з реальним прогресом. Переглянь детальну статистику до та після тренувань.
          </p>

          {/* Summary stats */}
          <div className="flex flex-wrap justify-center gap-6 lg:gap-10 mt-12">
            {[
              { icon: Users, value: `${students.length}`, label: 'Кейсів нижче' },
              { icon: TrendingUp, value: `+${avgEloGain}`, label: 'Середній ело' },
              { icon: BarChart3, value: `${totalSessions}`, label: 'Сесій всього' },
              { icon: Award, value: `${lvl10Count}`, label: 'Досягли 10 lvl' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="size-10 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5">
                  <stat.icon size={20} />
                </div>
                <div className="text-left">
                  <p className="text-white font-display font-bold text-xl">{stat.value}</p>
                  <p className="text-cs-text-gray text-xs uppercase tracking-widest">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 w-full flex flex-col gap-24 pb-24">
        {/* Legend */}
        <div className="flex flex-wrap gap-6 items-center justify-center text-xs font-bold uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-8 h-2 bg-cs-text-gray/40 rounded-full" />
            <span className="text-cs-text-gray">До тренувань</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-2 bg-gradient-to-r from-cs-orange to-cs-orange/70 rounded-full shadow-[0_0_8px_rgba(255,149,0,0.3)]" />
            <span className="text-cs-orange">Після тренувань</span>
          </div>
        </div>

        {/* Student cards */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-6 gap-4 border-b border-white/10 pb-6">
            <div>
              <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">
                Детальна статистика
              </h3>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">
                ПРОГРЕС УЧНІВ
              </h2>
            </div>
            <p className="text-cs-text-gray text-sm">
              Натисни на картку для детальної статистики
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                isExpanded={expandedId === student.id}
                onToggle={() => setExpandedId(expandedId === student.id ? null : student.id)}
              />
            ))}
          </div>
        </section>

        {/* Aggregate stats */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
            <div>
              <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">
                Загальна картина
              </h3>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">
                СЕРЕДНІЙ ПРОГРЕС
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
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
            ].map((stat, i) => (
              <div key={i} className="cs-card rounded-lg p-6 flex flex-col gap-4">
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
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden rounded-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-cs-orange/10 to-transparent" />
          <div className="absolute top-0 inset-x-0 h-1 bg-cs-orange shadow-[0_0_10px_#FF9500]" />
          <div className="cs-card rounded-lg p-10 lg:p-16 text-center relative">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase mb-4">
              ТВІЙ <span className="text-cs-orange">РЕЗУЛЬТАТ</span> НАСТУПНИЙ
            </h2>
            <p className="text-cs-text-gray text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Приєднуйся до 500+ гравців, які вже підвищили свій рівень. Почни свій шлях до вершини.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/"
                className="flex items-center justify-center gap-2 bg-cs-orange text-black h-14 px-10 rounded-sm skew-x-[-10deg] font-bold text-lg hover:bg-white transition-all duration-300 shadow-[0_0_15px_rgba(255,149,0,0.15)] w-full sm:w-auto group"
              >
                <span className="skew-x-[10deg]">ОБРАТИ ПАКЕТ</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform skew-x-[10deg]" size={20} />
              </Link>
              <Link
                to="/reviews"
                className="flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 text-white border border-white/20 h-14 px-10 rounded-sm skew-x-[-10deg] font-bold text-lg transition-all w-full sm:w-auto backdrop-blur-sm"
              >
                <span className="skew-x-[10deg]">ПЕРЕГЛЯНУТИ ВІДГУКИ</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
