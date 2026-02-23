import { motion } from 'motion/react';
import { Calendar, Flag, Zap, ExternalLink, Medal, Clock, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import StaggerGrid, { StaggerItem } from '../ui/StaggerGrid';

export default function HeroSection() {
  return (
    <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 flex flex-col items-center overflow-hidden w-full">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(11, 15, 18, 0.85), rgba(11, 15, 18, 1)), url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cs-orange/30 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-8 lg:gap-16 w-full">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-cs-orange/10 border border-cs-orange/30 text-cs-orange text-xs font-bold tracking-widest mb-6 backdrop-blur-sm uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-cs-orange animate-pulse" />
            ПРИЙМАЮ НОВИХ УЧНІВ
          </div>

          <h1 className="text-7xl md:text-9xl font-display font-bold text-gradient-silver tracking-tight leading-[0.8] mb-4 drop-shadow-2xl">
            MARTYN
          </h1>
          <h2 className="text-xl md:text-3xl font-medium text-cs-orange tracking-[0.2em] mb-6 uppercase font-display">
            ПРОФЕСІЙНИЙ ТРЕНЕР CS2
          </h2>

          <div className="flex items-center gap-6 text-cs-text-gray text-sm font-bold uppercase tracking-wider mb-10 bg-cs-panel/50 px-6 py-3 rounded-md cs-border backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Calendar className="text-cs-orange" size={18} />
              <span>ВІК: 17</span>
            </div>
            <div className="w-px h-4 bg-white/20" />
            <div className="flex items-center gap-2">
              <Flag className="text-cs-orange" size={18} />
              <span>УКРАЇНА</span>
            </div>
          </div>

          <p className="text-cs-text-gray text-lg md:text-xl max-w-xl mb-12 leading-relaxed">
            Вдосконалюй своє розуміння гри. Опановуй мету. Піднімайся в рейтингу з персоналізованими тренуваннями, розробленими для майбутніх про-гравців.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start items-center">
            <button className="flex items-center justify-center gap-2 bg-cs-orange text-black h-14 px-10 rounded-sm skew-x-[-10deg] font-bold text-lg hover:bg-white transition-all duration-300 shadow-[0_0_15px_rgba(255,149,0,0.15)] w-full sm:w-auto group cursor-pointer">
              <span className="skew-x-[10deg]">ПОЧАТИ ТРЕНУВАННЯ</span>
              <Zap className="group-hover:translate-x-1 transition-transform skew-x-[10deg]" size={20} />
            </button>
            <Link
              to="/reviews"
              className="flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 text-white border border-white/20 h-14 px-10 rounded-sm skew-x-[-10deg] font-bold text-lg transition-all w-full sm:w-auto backdrop-blur-sm group"
            >
              <span className="skew-x-[10deg]">ПЕРЕГЛЯНУТИ ВІДГУКИ</span>
              <ExternalLink className="text-sm skew-x-[10deg] group-hover:text-cs-orange" size={18} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 relative flex justify-center lg:justify-end mt-12 lg:mt-0"
        >
          <div className="relative w-80 md:w-96 lg:w-[450px] aspect-[3/4] rounded-lg overflow-hidden group cs-border bg-cs-panel">
            <div className="absolute inset-0 bg-gradient-to-t from-cs-dark via-transparent to-transparent opacity-80 z-10" />
            <div className="absolute -inset-1 bg-cs-orange/10 blur-3xl rounded-full opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
            <img
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop"
              alt="Martyn CS2 Coach"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[30%] group-hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cs-orange/50 z-20" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cs-orange/50 z-20" />
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="relative z-20 mt-20 w-full max-w-6xl px-4">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Medal, value: '3500+', label: 'Faceit Elo' },
            { icon: Clock, value: '10,000+', label: 'ГОДИН У ГРІ' },
            { icon: Trophy, value: 'TIER 1', label: 'ПРО-ДОСВІД' },
          ].map((stat, i) => (
            <StaggerItem key={i}>
              <div className="cs-card p-6 rounded-lg flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5 group-hover:border-cs-orange/50 transition-colors">
                  <stat.icon size={32} />
                </div>
                <div className="text-left">
                  <p className="text-4xl font-display font-bold text-white tracking-tight">{stat.value}</p>
                  <p className="text-cs-text-gray text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </header>
  );
}
