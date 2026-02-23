import { ChevronRight } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import StaggerGrid, { StaggerItem } from '../ui/StaggerGrid';
import { processSteps } from '../../data/features';

export default function ProcessSteps() {
  return (
    <section aria-label="Процес тренування">
      <AnimatedSection>
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
          <div>
            <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">Як це працює</h3>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">ПРОЦЕС ТРЕНУВАННЯ</h2>
          </div>
        </div>
      </AnimatedSection>

      <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {processSteps.map((step, i) => (
          <StaggerItem key={i}>
            <div className="relative">
              {i < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(100%+1px)] w-[calc(100%-40px)] h-px">
                  <div className="w-full h-full bg-gradient-to-r from-cs-orange/40 to-white/10" />
                  <ChevronRight className="absolute -right-2 -top-2 text-cs-orange/40" size={16} />
                </div>
              )}
              <div className="cs-card p-6 rounded-lg h-full flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-cs-orange font-display font-bold text-3xl opacity-40">{step.step}</span>
                  <div className="size-10 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5">
                    <step.icon size={22} />
                  </div>
                </div>
                <h4 className="text-lg font-bold font-display uppercase text-white">{step.title}</h4>
                <p className="text-cs-text-gray text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
