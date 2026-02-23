import { motion } from 'motion/react';
import { TrendingUp, Users, BarChart3, Award } from 'lucide-react';
import { students } from '../../data/students';

export default function ResultsHero() {
  const avgEloBefore = Math.round(students.reduce((s, st) => s + st.before.elo, 0) / students.length);
  const avgEloAfter = Math.round(students.reduce((s, st) => s + st.after.elo, 0) / students.length);
  const avgEloGain = avgEloAfter - avgEloBefore;
  const totalSessions = students.reduce((s, st) => s + st.sessions, 0);
  const lvl10Count = students.filter((s) => s.after.faceitLevel >= 10).length;

  return (
    <header className="relative pt-32 pb-16 lg:pt-44 lg:pb-24 px-4 flex flex-col items-center overflow-hidden w-full">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(11, 15, 18, 0.8), rgba(11, 15, 18, 1)), url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cs-orange/30 via-transparent to-transparent pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-6xl mx-auto text-center w-full"
      >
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

        <div className="flex flex-wrap justify-center gap-6 lg:gap-10 mt-12">
          {[
            { icon: Users, value: `${students.length}`, label: 'Кейсів нижче' },
            { icon: TrendingUp, value: `+${avgEloGain}`, label: 'Середній ело' },
            { icon: BarChart3, value: `${totalSessions}`, label: 'Сесій всього' },
            { icon: Award, value: `${lvl10Count}`, label: 'Досягли 10 lvl' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="size-10 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5">
                <stat.icon size={20} />
              </div>
              <div className="text-left">
                <p className="text-white font-display font-bold text-xl">{stat.value}</p>
                <p className="text-cs-text-gray text-xs uppercase tracking-widest">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </header>
  );
}
