import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { faqData, type FaqItem as FaqItemType } from '../../data/faq';

interface FaqItemProps {
  question: string;
  answer: string;
}

function FaqItem({ question, answer }: FaqItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 py-6 text-left group cursor-pointer"
      >
        <span className="text-lg font-display font-bold text-white group-hover:text-cs-orange transition-colors">
          {question}
        </span>
        <ChevronDown
          size={22}
          className={`text-cs-text-gray shrink-0 transition-transform duration-300 group-hover:text-cs-orange ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${open ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="text-cs-text-gray leading-relaxed text-[15px]">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqSection() {
  return (
    <section aria-label="Часті запитання">
      <AnimatedSection>
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
          <div>
            <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">Відповіді на питання</h3>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">ЧАСТІ ЗАПИТАННЯ</h2>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="cs-card rounded-lg p-2 md:p-8">
          {faqData.map((item: FaqItemType, i: number) => (
            <FaqItem key={i} question={item.q} answer={item.a} />
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
