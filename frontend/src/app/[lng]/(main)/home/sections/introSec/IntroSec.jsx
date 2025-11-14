'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function IntroSec({ setIsIntro }) {
  const scaleRef = useRef();
  const pathRef1 = useRef();
  const pathRef2 = useRef();

  useEffect(() => {
    const tl = gsap.timeline();

    tl.to(pathRef1.current, {
      clipPath: "inset(0 0% 0 0)",
      duration: 2,
    })
    .to(pathRef2.current, {
      clipPath: "inset(0 0% 0 0)",
      duration: 2,
    })
    .to(scaleRef.current, {
      scale: 7,
      duration: 1.2,
      onStart: () => {
        setIsIntro(false);
      }
    })
  }, []);
  

  return (
    <div className="intro-sec" ref={scaleRef}>
      <div className="mask-wrap">
        {/* <img src="/images/common/img-intro-frame2.png" alt="" /> */}
      </div>
      <div className="tit-wrap">
        <div className="tit" ref={pathRef1}>“ The Art of Aesthetic Precision ”</div>
        <div className="txt" ref={pathRef2}>Gold J Clinic | Est. 2022</div>
      </div>
    </div>
  );
}
