import HeroSection from './sections/hero/Hero';
import SketchVideoSection from './sections/sketch-video/SketchVideo';
import HandsSec from './sections/handsSec/HandsSec';
import DoctorsTeam from './sections/doctorsTeam/DoctorsTeam';
import PromotionSec from './sections/promotionSec/PromotionSec';

export default function HomePage({ isMobile }) {
  return (
    <>
      <HeroSection />
      <SketchVideoSection />
      <HandsSec />
      <DoctorsTeam isMobile={isMobile} />
      <PromotionSec isMobile={isMobile} />
    </>
  );
}
