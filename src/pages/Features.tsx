import FeaturesHero from '../components/sections/FeaturesHero';
import TrainingModules from '../components/sections/TrainingModules';
import AdditionalSkills from '../components/sections/AdditionalSkills';
import ProcessSteps from '../components/sections/ProcessSteps';
import FeaturesCta from '../components/sections/FeaturesCta';

export default function Features() {
  return (
    <div className="flex flex-col gap-24 relative z-10 w-full">
      <FeaturesHero />

      <div className="max-w-6xl mx-auto px-4 w-full flex flex-col gap-24 pb-24">
        <TrainingModules />
        <AdditionalSkills />
        <ProcessSteps />
        <FeaturesCta />
      </div>
    </div>
  );
}
