import { useState } from 'react';
import { BarChart3, CheckCircle2 } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { mainFeatures } from '../../data/features';

export default function TrainingModules() {
  const [activeFeature, setActiveFeature] = useState('demo');
  const active = mainFeatures.find((f) => f.id === activeFeature)!;

  return (
    <section aria-label="Модулі навчання">
      <AnimatedSection>
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
          <div>
            <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">Основні напрямки</h3>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">МОДУЛІ НАВЧАННЯ</h2>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {mainFeatures.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFeature(f.id)}
              className={`p-4 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                activeFeature === f.id
                  ? 'bg-gradient-to-br from-cs-panel-light to-cs-panel border-cs-orange/50 shadow-[0_0_20px_rgba(255,149,0,0.1)]'
                  : 'bg-cs-panel/50 border-white/10 hover:border-white/20'
              }`}
            >
              <f.icon
                size={28}
                className={`mb-2 ${activeFeature === f.id ? 'text-cs-orange' : 'text-cs-text-gray'}`}
              />
              <h4
                className={`font-display font-bold text-sm uppercase tracking-wide ${
                  activeFeature === f.id ? 'text-white' : 'text-cs-text-gray'
                }`}
              >
                {f.title}
              </h4>
              <p className="text-cs-text-gray text-xs mt-1 hidden sm:block">{f.subtitle}</p>
            </button>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <div className="cs-card rounded-lg overflow-hidden">
          <div className={`h-1 bg-gradient-to-r ${active.color}`} />
          <div className="p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row gap-10">
              <div className="flex-1 flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5">
                    <active.icon size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-white uppercase">{active.title}</h3>
                    <p className="text-cs-orange text-sm font-bold uppercase tracking-widest">{active.subtitle}</p>
                  </div>
                </div>
                <p className="text-cs-text-gray text-base leading-relaxed">{active.description}</p>
                <div className="flex items-center gap-4 bg-cs-dark/50 border border-white/10 rounded-lg p-4 mt-2">
                  <BarChart3 className="text-cs-orange" size={24} />
                  <div>
                    <p className="text-white font-display font-bold text-2xl">{active.stats.value}</p>
                    <p className="text-cs-text-gray text-xs uppercase tracking-widest">{active.stats.label}</p>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-5">Що входить</h4>
                <div className="space-y-4">
                  {active.details.map((detail, i) => (
                    <div key={i} className="flex items-start gap-3 group">
                      <div className="mt-0.5 size-6 rounded bg-cs-orange/10 flex items-center justify-center shrink-0 group-hover:bg-cs-orange/20 transition-colors">
                        <CheckCircle2 className="text-cs-orange" size={14} />
                      </div>
                      <span className="text-slate-300 text-sm leading-relaxed">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
