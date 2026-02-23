import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../ui/AnimatedSection';

export default function FeaturesCta() {
  return (
    <AnimatedSection>
      <section className="relative overflow-hidden rounded-lg" aria-label="Заклик до дії">
        <div className="absolute inset-0 bg-gradient-to-r from-cs-orange/10 to-transparent" />
        <div className="absolute top-0 inset-x-0 h-1 bg-cs-orange shadow-[0_0_10px_#FF9500]" />
        <div className="cs-card rounded-lg p-10 lg:p-16 text-center relative">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase mb-4 text-balance">
            ГОТОВИЙ ДО <span className="text-cs-orange">ПРОГРЕСУ</span>?
          </h2>
          <p className="text-cs-text-gray text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Обери свій пакет тренувань та почни шлях до вершини рейтингу вже сьогодні.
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
  );
}
