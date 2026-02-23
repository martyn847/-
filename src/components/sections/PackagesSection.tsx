import { Check, ArrowRight } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import StaggerGrid, { StaggerItem } from '../ui/StaggerGrid';

export default function PackagesSection() {
  return (
    <section aria-label="Пакети тренувань">
      <AnimatedSection>
        <div className="text-center mb-16 relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-64 h-32 bg-cs-orange/5 blur-3xl rounded-full" />
          <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-2 relative z-10">
            Інвестуй у свої навички
          </h3>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white uppercase relative z-10">
            ПАКЕТИ ТРЕНУВАНЬ
          </h2>
        </div>
      </AnimatedSection>

      <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Basic */}
        <StaggerItem>
          <div className="cs-card p-8 rounded-lg flex flex-col relative overflow-hidden group border-t-4 border-t-transparent hover:border-t-cs-orange transition-all duration-300 h-full">
            <h4 className="text-3xl font-display font-bold text-white mb-1 uppercase">РОЗБІР ДЕМО</h4>
            <p className="text-cs-orange font-bold text-sm mb-8 tracking-widest uppercase">ОДНА СЕСІЯ</p>
            <div className="text-cs-text-gray text-sm leading-relaxed flex-grow space-y-4 mb-8">
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>Глибокий аналіз одного повного реплею</span></div>
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>Детальне виявлення та виправлення помилок</span></div>
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>PDF-звіт з ключовими висновками та завданнями</span></div>
            </div>
            <button className="w-full py-3 rounded-sm border border-cs-orange text-cs-orange font-bold hover:bg-cs-orange hover:text-black transition-all duration-300 uppercase tracking-widest text-sm skew-x-[-10deg] cursor-pointer">
              <span className="skew-x-[10deg] inline-block">Обрати план</span>
            </button>
          </div>
        </StaggerItem>

        {/* Pro */}
        <StaggerItem>
          <div className="bg-gradient-to-b from-[#2a3036] to-[#14181C] border border-cs-orange/40 shadow-[0_0_20px_rgba(255,149,0,0.1)] p-8 rounded-lg flex flex-col relative overflow-hidden transform md:-translate-y-4 z-10 h-full">
            <div className="absolute top-0 inset-x-0 h-1 bg-cs-orange shadow-[0_0_10px_#FF9500]" />
            <div className="absolute top-4 right-4 bg-cs-orange text-black text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest">
              Популярне
            </div>
            <h4 className="text-3xl font-display font-bold text-white mb-1 uppercase">СЕСІЯ 1-НА-1</h4>
            <p className="text-cs-orange font-bold text-sm mb-8 tracking-widest uppercase">Live Коучинг</p>
            <div className="text-gray-300 text-sm leading-relaxed flex-grow space-y-4 mb-8">
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>60-хвилинна персональна live сесія</span></div>
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>Створення персональної програми стрільби</span></div>
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>Огляд тактичного позиціювання та гранат</span></div>
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>Live запитання-відповіді та прямий фідбек</span></div>
            </div>
            <button className="w-full py-3 rounded-sm bg-cs-orange text-black font-bold hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 uppercase tracking-widest text-sm flex items-center justify-center gap-2 skew-x-[-10deg] cursor-pointer">
              <span className="skew-x-[10deg] flex items-center gap-2">Почати <ArrowRight size={18} /></span>
            </button>
          </div>
        </StaggerItem>

        {/* Elite */}
        <StaggerItem>
          <div className="cs-card p-8 rounded-lg flex flex-col relative overflow-hidden group border-t-4 border-t-transparent hover:border-t-cs-orange transition-all duration-300 h-full">
            <h4 className="text-3xl font-display font-bold text-white mb-1 uppercase">ПОВНЕ ОПАНУВАННЯ</h4>
            <p className="text-cs-orange font-bold text-sm mb-8 tracking-widest uppercase">Повний пакет</p>
            <div className="text-cs-text-gray text-sm leading-relaxed flex-grow space-y-4 mb-8">
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>Пакет з 5 live сесій + 2 розбори демо</span></div>
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>Комплексний довгостроковий план розвитку</span></div>
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>Постійна підтримка через Discord</span></div>
              <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5 shrink-0" size={18} /><span>Пріоритетне бронювання всіх сесій</span></div>
            </div>
            <button className="w-full py-3 rounded-sm border border-cs-orange text-cs-orange font-bold hover:bg-cs-orange hover:text-black transition-all duration-300 uppercase tracking-widest text-sm skew-x-[-10deg] cursor-pointer">
              <span className="skew-x-[10deg] inline-block">Обрати план</span>
            </button>
          </div>
        </StaggerItem>
      </StaggerGrid>
    </section>
  );
}
