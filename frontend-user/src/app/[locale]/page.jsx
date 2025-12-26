'use client';

import { useEffect, useState } from 'react';
import { useSetAtom } from 'jotai';
import { isIntroFinishedAtom } from '@/stores/uiAtoms';

import IntroSec from './(main)/home/sections/introSec/IntroSec';
import HeroSection from './(main)/home/sections/heroSec/HeroSec';
import SketchVideoSection from './(main)/home/sections/sketch-video/SketchVideo';
import LiftingFillerSec from './(main)/home/sections/liftingFillerSec/LiftingFillerSec';
import HandsSec from './(main)/home/sections/handsSec/HandsSec';
import DoctorsTeam from './(main)/home/sections/doctorsTeam/DoctorsTeam';
import PromotionSec from './(main)/home/sections/promotionSec/PromotionSec';
import ClinicMap from './(main)/home/sections/clinicMap/ClinicMap';
import BeforeAfterSec from './(main)/home/sections/beforeAfterSec/BeforeAfterSec';

export default function HomePage() {
  const setIsIntroFinished = useSetAtom(isIntroFinishedAtom);

  const [showIntro, setShowIntro] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    setMounted(true);

    const viewed =
      typeof window !== 'undefined' &&
      sessionStorage.getItem('INTRO_VIEWED') === 'true';

    if (viewed) {
      setIsIntroFinished(true);
      setShowIntro(false);
      setHeroReady(true);
    } else {
      setShowIntro(true);
    }
  }, [setIsIntroFinished]);

  if (!mounted) return null;

  return (
    <>
      {showIntro && <IntroSec />}

      <HeroSection onReady={() => setHeroReady(true)} />

      {heroReady && (
        <>
          <SketchVideoSection />
          <LiftingFillerSec />
          <HandsSec />
          <DoctorsTeam />
          <PromotionSec />
          <ClinicMap />
          <BeforeAfterSec />
        </>
      )}
    </>
  );
}
