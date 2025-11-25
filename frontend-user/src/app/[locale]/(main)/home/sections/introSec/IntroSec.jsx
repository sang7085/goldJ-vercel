'use client';
import './introSec.scss';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useLenis } from '@/provider/lenisProvider';
import { useAtom } from 'jotai';
import { isIntroFinishedAtom } from '@/stores/uiAtoms';

export default function IntroSec() {
  const [isIntroFinished, setIsIntroFinished] = useAtom(isIntroFinishedAtom);

  const scaleRef = useRef();
  const pathRef1 = useRef();
  const pathRef2 = useRef();
  const [showLight, setShowLight] = useState(true);

  const lightRef = useRef(null);
  const pos = useRef({ x: 50, y: 50 });
  const target = useRef({ x: 50, y: 50 });
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    if (!isIntroFinished) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isIntroFinished, lenis]);

  // 기존 GSAP 애니메이션
  useEffect(() => {
    const tl = gsap.timeline();
    tl.to(pathRef1.current, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 2,
    })
      .to(pathRef2.current, {
        clipPath: 'inset(0 0% 0 0)',
        duration: 2,
      })
      .to(scaleRef.current, {
        scale: 8,
        duration: 1.2,
        opacity: 0,
        onStart: () => {
          setShowLight(false);
          setIsIntroFinished(true);
        },
      });
  }, []);

  // 스포트라이트 효과
  useEffect(() => {
    const light = lightRef.current;
    const scaleEl = scaleRef.current;
    if (!light || !scaleEl) return;

    const handleMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // 마우스 위치를 퍼센트로 변환 (0~100)
      const mouseX = (clientX / innerWidth) * 100;
      const mouseY = (clientY / innerHeight) * 100;

      // 중앙(50, 50)에서 최대 20%만 이동하도록 제한
      const maxOffset = 20;
      const offsetX = (mouseX - 50) * 0.4; // 40% 감도
      const offsetY = (mouseY - 50) * 0.4;

      target.current.x = 50 + Math.max(-maxOffset, Math.min(maxOffset, offsetX));
      target.current.y = 50 + Math.max(-maxOffset, Math.min(maxOffset, offsetY));
    };

    window.addEventListener('mousemove', handleMove);

    let raf;
    const follow = () => {
      // intro-sec가 사라졌는지 체크 (scale 8 이상이면 거의 사라진 상태)
      const currentScale = gsap.getProperty(scaleEl, 'scale');
      if (currentScale >= 7) {
        cancelAnimationFrame(raf);
        return;
      }

      // 부드러운 따라가기 (easing)
      pos.current.x += (target.current.x - pos.current.x) * 0.1;
      pos.current.y += (target.current.y - pos.current.y) * 0.1;

      // 가운데만 밝게 빛나는 효과 (주변은 투명)
      light.style.background = `
        radial-gradient(
          circle at ${pos.current.x}% ${pos.current.y}%,
          rgba(255, 255, 255, 0.15) 0%,
          rgba(255, 255, 255, 0.08) 15%,
          rgba(255, 255, 255, 0.03) 30%,
          transparent 50%
        )
      `;

      raf = requestAnimationFrame(follow);
    };
    follow();

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="intro-sec" ref={scaleRef}>
      <div className="mask-wrap">
        {/* <img src="/images/common/img-intro-frame2.png" alt="" /> */}
      </div>

      {showLight && <div className="light" ref={lightRef}></div>}
      <div className="tit-wrap">
        <div className="tit" ref={pathRef1}>
          " The Art of Aesthetic Precision "
        </div>
        <div className="txt" ref={pathRef2}>
          Gold J Clinic | Est. 2022
        </div>
      </div>
    </div>
  );
}
