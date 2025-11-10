import HeroSection from './sections/hero/Hero';
import SketchVideoSection from './sections/sketch-video/SketchVideo';
import LiftingFillerSec from "./sections/liftingFillerSec/LiftingFillerSec"
import HandsSec from './sections/handsSec/HandsSec';
import DoctorsTeam from './sections/doctorsTeam/DoctorsTeam';
import PromotionSec from './sections/promotionSec/PromotionSec';
import ClinicMap from "./sections/clinicMap/ClinicMap"
import BeforeAfterSec from "./sections/beforeAfterSec/BeforeAfterSec"

export default function HomePage({ isDevice }) {
  return (
    <>
      <HeroSection />
      <SketchVideoSection />
      <LiftingFillerSec isDevice={isDevice} />
      <HandsSec />
      <DoctorsTeam isDevice={isDevice} />
      <PromotionSec isDevice={isDevice} />
      <ClinicMap isDevice={isDevice} />
      <BeforeAfterSec isDevice= {isDevice} />
    </>
  );
}
