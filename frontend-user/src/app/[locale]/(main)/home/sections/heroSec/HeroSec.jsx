'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';
import Image from 'next/image';
import { useAtomValue, useSetAtom } from 'jotai';
import { mainPopupAtom } from '@/stores/uiAtoms';
import { isIntroFinishedAtom } from '@/stores/uiAtoms';
import { useDevice } from '@/hooks/useDevice';
import './heroSec.scss';

export default function HeroSection({ onReady }) {
  const isIntroFinished = useAtomValue(isIntroFinishedAtom);
  const openMainPopup = useSetAtom(mainPopupAtom);
  const isDevice = useDevice();

  const introImgRef01 = useRef();
  const introImgRef02 = useRef();
  const introImgRef0301 = useRef();
  const introImgRef0302 = useRef();

  const opacityRef02 = useRef();
  const opacityRef03 = useRef();
  const opacityRef04 = useRef();
  const opacityRef05 = useRef();

  const sketchRef01 = useRef();
  const sketchRef02 = useRef();
  const sketchRef03 = useRef();

  useEffect(() => {
    if (!isIntroFinished) return;

    const viewed =
      typeof window !== 'undefined' &&
      sessionStorage.getItem('INTRO_VIEWED') === 'true';

    // ✅ 재방문 → 즉시 세팅
    if (viewed) {
      gsap.set(introImgRef01.current, {
        bottom: '12.1rem',
        left: '-3.5rem',
        scale: 1,
      });

      gsap.set(introImgRef02.current, {
        top: '5.6rem',
        left: '7rem',
        scale: 1,
        opacity: isDevice === 'pc' ? 1 : 0,
        rotate: 0,
      });

      gsap.set(introImgRef0301.current, {
        bottom: '9.3rem',
        right: '20.1rem',
        scale: 1,
        opacity: isDevice === 'pc' ? 1 : 0,
      });

      gsap.set(introImgRef0302.current, {
        bottom: '3.3rem',
        right: '4.1rem',
        scale: 1,
        opacity: isDevice === 'pc' ? 1 : 0,
      });

      gsap.set(
        [
          opacityRef02.current,
          opacityRef03.current,
          opacityRef04.current,
          opacityRef05.current,
        ],
        { opacity: 1, y: 0 }
      );

      gsap.set(
        [sketchRef01.current, sketchRef02.current, sketchRef03.current],
        { clipPath: 'inset(0 0% 0 0)' }
      );

      const hideToday =
        typeof window !== 'undefined' &&
        localStorage.getItem('MAIN_POPUP_HIDE_TODAY') === 'true';

      if (!hideToday) {
        openMainPopup(true);
      }

      return;
    }

    // ✅ 첫 방문 → Hero 모션
    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('INTRO_VIEWED', 'true');

        const hideToday =
          typeof window !== 'undefined' &&
          localStorage.getItem('MAIN_POPUP_HIDE_TODAY') === 'true';

        if (!hideToday) {
          openMainPopup(true);
        }
      },
    });

    tl.to(introImgRef01.current, {
      bottom: '12.1rem',
      left: '-3.5rem',
      scale: 1,
      duration: 1.2,
    })
      .to(introImgRef02.current, {
        top: '5.6rem',
        left: '7rem',
        scale: 1,
        duration: 1.2,
        opacity: isDevice === 'pc' ? 1 : 0,
      }, '<')
      .to(introImgRef0301.current, {
        bottom: '9.3rem',
        right: '20.1rem',
        scale: 1,
        duration: 1.2,
        opacity: isDevice === 'pc' ? 1 : 0,
      }, '<')
      .to(introImgRef0302.current, {
        bottom: '3.3rem',
        right: '4.1rem',
        scale: 1,
        duration: 1.2,
        opacity: isDevice === 'pc' ? 1 : 0,
      }, '<')
      .to(opacityRef03.current, { opacity: 1, y: 0 }, '-=.2')
      .to(introImgRef02.current, { rotate: 0, duration: 1.2 }, '<')
      .to(opacityRef04.current, { opacity: 0.8, y: 0 }, '-=.2')
      .to(opacityRef05.current, { opacity: 1, right: 0, rotate: 0 }, '-=.2')
      .to(opacityRef02.current, { opacity: 1, y: 0 }, '-=.2')
      .to(sketchRef01.current, { clipPath: 'inset(0 0% 0 0)' }, '-=.2')
      .to(sketchRef02.current, { clipPath: 'inset(0 0% 0 0)' }, '-=.3')
      .to(sketchRef03.current, { clipPath: 'inset(0 0% 0 0)' }, '-=.3');
  }, [isIntroFinished, isDevice, onReady]);

  return (
    <section className="hero-sec">
      <div className="img-box">
        <div className="hero-item" ref={introImgRef01}>
          <Image src="/images/common/img-intro-01.png" alt="" fill quality={90} /> 
        </div>
        <div className="hero-item" ref={introImgRef02}>
          <Image src="/images/common/img-intro-02.png" alt="" fill quality={90} /> 
        </div>
        <div className="hero-item" ref={opacityRef04}>
          <Image src="/images/common/img-intro-03.png" alt="" fill quality={90} /> 
        </div>
        <div className="hero-item" ref={introImgRef0301}>
          <Image src="/images/common/img-intro-04-01.png" alt="" fill quality={90} /> 
        </div>
        <div className="hero-item" ref={introImgRef0302}>
          <Image src="/images/common/img-intro-04-02.png" alt="" fill quality={90} /> 
        </div>
        <div className="hero-item" ref={opacityRef05}>
          <Image src="/images/common/img-intro-05.png" alt="" fill quality={90} /> 
        </div>
        <div className="hero-item" ref={opacityRef03}>
          <Image className="only-pc" src="/images/common/img-intro-main.png" alt="" fill quality={90} /> 
          <Image className="only-mob" src="/images/common/img-intro-main-mob.png" alt="" fill quality={90} /> 
          <Image className="pc-effect" src="/images/common/img-intro-main-effect.png" alt="" fill quality={90} /> 
          {/* {isDevice === 'pc' ? (
            <Image src="/images/common/img-intro-main.png" alt="" fill quality={90} /> 
          ) : (
            <Image src="/images/common/img-intro-main-mob.png" alt="" fill quality={90} /> 
          )} */}
        </div>
      </div>
      <div className="img-box sketch">
        <div className="hero-sketch" ref={sketchRef01}>
          <p className="txt">Timeless Beauty</p>
          {/* <Image src="/images/common/img-intro-sketch01.svg" alt="" fill quality={90} />  */}
        </div>
        <div className="hero-sketch" ref={sketchRef02}>
          <p className="txt">Touch-up Kiss</p>
          {/* <Image src="/images/common/img-intro-sketch03.svg" alt="" fill quality={90} />  */}
        </div>
        <div className="hero-sketch" ref={sketchRef03}>
          <p className="txt">Bright Eyes</p>
          {/* <Image src="/images/common/img-intro-sketch04.svg" alt="" fill quality={90} />  */}
        </div>
      </div>
      <div className="info-wrap" ref={opacityRef02}>
        <div className="sketch-txt">
          <p className="sub-tit">Timeless Beauty, Crafted by Experts </p>
          {/* <Image src="/images/common/img-intro-sketch02.svg" alt="" fill quality={90} />  */}
        </div>
        <div className="tit">
          가장 섬세한 두 부위, <br />
          <span>입술과 눈밑</span>에서 시작된 장인정신
        </div>
        <div className="txt">
          자연스러운 아름다움은 자신감 있는 삶을 만듭니다. <br className="only-pc" />
          골드제이의원은 내원하시는 모든 분들의 개성을 존중하며, <br className="only-pc" />
          섬세한 손길과 정직한 진료로 진정성 있는 아름다움을 완성합니다.
        </div>
        <Link href={"/ko/about/clinic"} className="primary-btn big">
          <span>About Gold J</span>
        </Link>
      </div>
    </section>
  );
}
