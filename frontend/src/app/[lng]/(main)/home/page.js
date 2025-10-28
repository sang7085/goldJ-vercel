import HeroSection from './sections/hero/Hero';
import SketchVideoSection from './sections/sketch-video/SketchVideo';
import DoctorsTeam from './sections/doctorsTeam/DoctorsTeam';

export default function HomePage({ isMobile }) {
  return (
    <>
      <HeroSection />
      <SketchVideoSection />
      <DoctorsTeam isMobile={isMobile} />
    </>
  );
}
