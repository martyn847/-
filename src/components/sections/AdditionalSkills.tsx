import AnimatedSection from '../ui/AnimatedSection';
import StaggerGrid, { StaggerItem } from '../ui/StaggerGrid';
import { additionalSkills } from '../../data/features';

export default function AdditionalSkills() {
  return (
    <section aria-label="Додаткові навички">
      <AnimatedSection>
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
          <div>
            <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">Додаткові навички</h3>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">ЩО ЩЕ ТИ ВИВЧИШ</h2>
          </div>
        </div>
      </AnimatedSection>

      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {additionalSkills.map((skill, i) => (
          <StaggerItem key={i}>
            <div className="cs-card p-6 rounded-lg group cursor-default relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-cs-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-cs-text-gray group-hover:text-cs-orange mb-4 transition-colors">
                <skill.icon size={36} strokeWidth={1.5} />
              </div>
              <h4 className="text-base font-bold font-display uppercase tracking-wide text-white mb-2 group-hover:text-cs-orange transition-colors">
                {skill.title}
              </h4>
              <p className="text-cs-text-gray text-sm leading-relaxed">{skill.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
