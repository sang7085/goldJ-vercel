import IntroSec from './(main)/home/sections/introSec/IntroSec';
import HeroSection from './(main)/home/sections/heroSec/HeroSec';
import SketchVideoSection from './(main)/home/sections/sketch-video/SketchVideo';
import LiftingFillerSec from './(main)/home/sections/liftingFillerSec/LiftingFillerSec';
import HandsSec from './(main)/home/sections/handsSec/HandsSec';
import DoctorsTeam from './(main)/home/sections/doctorsTeam/DoctorsTeam';
import PromotionSec from './(main)/home/sections/promotionSec/PromotionSec';
import ClinicMap from './(main)/home/sections/clinicMap/ClinicMap';
import BeforeAfterSec from './(main)/home/sections/beforeAfterSec/BeforeAfterSec';

// import '@/styles/main.scss';

export default function HomePage() {
  return (
    <>
      <IntroSec />
      <HeroSection />
      <SketchVideoSection />
      <LiftingFillerSec />
      <HandsSec />
      <DoctorsTeam />
      <PromotionSec />
      <ClinicMap />
      <BeforeAfterSec />
    </>
  );
}
