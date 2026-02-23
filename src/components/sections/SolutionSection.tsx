import { CheckCircle2, BarChart3, Mic, Target, Crosshair } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import StaggerGrid, { StaggerItem } from '../ui/StaggerGrid';
import { Link } from 'react-router-dom';

const solutions = [
  {
    icon: BarChart3,
    problem: 'Застряг на рангу',
    solution: 'Аналіз демо',
    desc: 'Знаходжу конкретні причини стагнації через покадровий аналіз твоїх матчів та складаю план дій.',
  },
  {
    icon: Mic,
    problem: 'Повторюєш помилки',
    solution: 'Live коучинг',
    desc: 'Виправляю помилки в реальному часі під час матчу. Формую правильні звички замість шкідливих.',
  },
  {
    icon: Target,
    problem: 'Час без результату',
    solution: 'Персональний план',
    desc: 'Структурована програма з чіткими цілями та вимірюваними метриками прогресу.',
  },
  {
    icon: Crosshair,
    problem: 'Не знаєш що робити',
    solution: 'Система навчання',
    desc: 'Покрокова методологія від механіки до тактики. Кожен урок будується на попередньому.',
  },
];

export default function SolutionSection() {
  return (
    <section aria-label="Рішення">
      <AnimatedSection>
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
          <div>
            <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">Як я це вирішую</h3>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase text-balance">
              РІШЕННЯ ДЛЯ КОЖНОЇ ПРОБЛЕМИ
            </h2>
          </div>
          <Link
            to="/features"
            className="text-cs-orange text-sm font-bold uppercase tracking-widest hover:text-white transition-colors shrink-0"
          >
            Всі можливості &rarr;
          </Link>
        </div>
      </AnimatedSection>

      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {solutions.map((item, i) => (
          <StaggerItem key={i}>
            <div className="cs-card p-6 rounded-lg group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-cs-orange/40 group-hover:bg-cs-orange/70 transition-colors" />
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-md bg-cs-orange/10 flex items-center justify-center text-cs-orange border border-cs-orange/20 shrink-0 group-hover:bg-cs-orange/20 transition-colors">
                  <item.icon size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-cs-text-gray text-xs line-through">{item.problem}</span>
                    <span className="text-cs-text-gray text-xs">&rarr;</span>
                    <span className="text-cs-orange text-xs font-bold flex items-center gap-1">
                      <CheckCircle2 size={12} /> {item.solution}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold font-display uppercase text-white mb-2 group-hover:text-cs-orange transition-colors">
                    {item.solution}
                  </h4>
                  <p className="text-cs-text-gray text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
