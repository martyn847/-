import { motion } from 'motion/react';
import { Zap, Users, Clock, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function FeaturesHero() {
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
          <Zap size={14} />
          ПОВНИЙ АРСЕНАЛ ТРЕНУВАНЬ
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-gradient-silver tracking-tight leading-[0.85] mb-6">
          МОЖЛИВОСТІ
        </h1>
        <p className="text-cs-text-gray text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Комплексний підхід до тренувань CS2. Від механіки стрільби до тактичного мислення - кожен аспект гри під контролем.
        </p>

        <div className="flex flex-wrap justify-center gap-8 mt-12">
          {[
            { icon: Users, value: '500+', label: 'Учнів' },
            { icon: Clock, value: '4,000+', label: 'Годин тренувань' },
            { icon: TrendingUp, value: '+145K', label: 'Elo набрано' },
            { icon: CheckCircle2, value: '98%', label: 'Задоволених' },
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
