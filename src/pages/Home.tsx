import HeroSection from '../components/sections/HeroSection';
import PainPointsSection from '../components/sections/PainPointsSection';
import SolutionSection from '../components/sections/SolutionSection';
import FaqSection from '../components/sections/FaqSection';
import PackagesSection from '../components/sections/PackagesSection';
import CtaFinalSection from '../components/sections/CtaFinalSection';

export default function Home() {
  return (
    <div className="flex flex-col gap-24 relative z-10 w-full">
      <HeroSection />

      <div className="max-w-6xl mx-auto px-4 w-full flex flex-col gap-24 pb-24">
        <PainPointsSection />
        <SolutionSection />
        <PackagesSection />
        <FaqSection />
        <CtaFinalSection />
      </div>
    </div>
  );
}
