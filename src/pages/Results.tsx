import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResultsHero from '../components/sections/ResultsHero';
import StudentCard from '../components/sections/StudentCard';
import AggregateStats from '../components/sections/AggregateStats';
import AnimatedSection from '../components/ui/AnimatedSection';
import { students } from '../data/students';

export default function Results() {
  const [expandedId, setExpandedId] = useState<number | null>(students[0].id);

  return (
    <div className="flex flex-col gap-24 relative z-10 w-full">
      <ResultsHero />

      <div className="max-w-6xl mx-auto px-4 w-full flex flex-col gap-24 pb-24">
        {/* Legend */}
        <AnimatedSection>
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
        </AnimatedSection>

        {/* Student cards */}
        <section aria-label="Прогрес учнів">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row justify-between items-end mb-6 gap-4 border-b border-white/10 pb-6">
              <div>
                <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">Детальна статистика</h3>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">ПРОГРЕС УЧНІВ</h2>
              </div>
              <p className="text-cs-text-gray text-sm">Натисни на картку для детальної статистики</p>
            </div>
          </AnimatedSection>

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

        <AggregateStats />

        {/* CTA */}
        <AnimatedSection>
          <section className="relative overflow-hidden rounded-lg" aria-label="Заклик до дії">
            <div className="absolute inset-0 bg-gradient-to-r from-cs-orange/10 to-transparent" />
            <div className="absolute top-0 inset-x-0 h-1 bg-cs-orange shadow-[0_0_10px_#FF9500]" />
            <div className="cs-card rounded-lg p-10 lg:p-16 text-center relative">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase mb-4 text-balance">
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
        </AnimatedSection>
      </div>
    </div>
  );
}
