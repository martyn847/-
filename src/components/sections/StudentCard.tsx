import { ArrowRight, ChevronUp, Clock, Star } from 'lucide-react';
import StatBar from '../ui/StatBar';
import EloTimeline from '../ui/EloTimeline';
import LevelBadge from '../ui/LevelBadge';
import type { StudentResult } from '../../data/students';

interface StudentCardProps {
  student: StudentResult;
  isExpanded: boolean;
  onToggle: () => void;
}

export default function StudentCard({ student, isExpanded, onToggle }: StudentCardProps) {
  return (
    <article className="cs-card rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="w-full p-6 flex items-center gap-4 text-left cursor-pointer group"
      >
        <div className="h-14 w-14 rounded-full overflow-hidden bg-cs-panel border-2 border-white/10 group-hover:border-cs-orange/50 transition-colors shrink-0">
          <img src={student.avatar} alt={`${student.name} аватар`} className="h-full w-full object-cover" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-white font-display font-bold text-lg uppercase">{student.name}</h3>
            {student.highlight && (
              <span className="bg-cs-orange/10 text-cs-orange text-[10px] font-bold px-2 py-0.5 rounded-sm border border-cs-orange/30 uppercase tracking-wider">
                {student.highlight}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-cs-text-gray text-xs mt-1">
            <span className="flex items-center gap-1"><Clock size={12} />{student.duration}</span>
            <span className="w-px h-3 bg-white/10" />
            <span>{student.sessions} сесій</span>
            <span className="w-px h-3 bg-white/10" />
            <span className="text-cs-orange">{student.package}</span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <span className="text-cs-text-gray font-display font-bold text-xl">Lvl {student.before.faceitLevel}</span>
          <ArrowRight className="text-cs-orange" size={18} />
          <span className="text-cs-orange font-display font-bold text-xl">Lvl {student.after.faceitLevel}</span>
        </div>

        <ChevronUp
          size={20}
          className={`text-cs-text-gray group-hover:text-cs-orange transition-all duration-300 shrink-0 ${isExpanded ? '' : 'rotate-180'}`}
        />
      </button>

      <div className={`grid transition-all duration-400 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="px-6 pb-6 flex flex-col gap-6">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex items-center justify-center gap-4 lg:gap-6 bg-cs-dark/50 border border-white/10 rounded-lg p-5 lg:w-64 shrink-0">
                <LevelBadge level={student.before.faceitLevel} variant="before" />
                <div className="flex flex-col items-center gap-1">
                  <ArrowRight className="text-cs-orange" size={24} />
                  <span className="text-green-400 text-[10px] font-bold">
                    +{student.after.faceitLevel - student.before.faceitLevel} LVL
                  </span>
                </div>
                <LevelBadge level={student.after.faceitLevel} variant="after" />
              </div>

              <div className="flex-1 bg-cs-dark/50 border border-white/10 rounded-lg p-5">
                <EloTimeline before={student.before.elo} after={student.after.elo} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 bg-cs-dark/50 border border-white/10 rounded-lg p-5">
              <StatBar label="K/D Ratio" before={student.before.kd} after={student.after.kd} max={2.0} decimals={2} />
              <StatBar label="ADR" before={student.before.adr} after={student.after.adr} max={120} />
              <StatBar label="HS %" before={student.before.hsPercent} after={student.after.hsPercent} max={100} unit="%" />
              <StatBar label="Win Rate" before={student.before.winRate} after={student.after.winRate} max={100} unit="%" />
              <StatBar label="HLTV Rating" before={student.before.rating} after={student.after.rating} max={2.0} decimals={2} />
              <StatBar label="Faceit Elo" before={student.before.elo} after={student.after.elo} max={3500} />
            </div>

            <div className="flex gap-4 items-start bg-cs-dark/30 border border-white/5 rounded-lg p-5">
              <Star className="text-cs-orange shrink-0 mt-0.5" size={18} fill="currentColor" />
              <p className="text-slate-300 text-sm leading-relaxed italic">
                {'"'}{student.quote}{'"'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
