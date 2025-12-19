'use client';
import './handsSec.scss';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HandsSec() {
  const sectionRef = useRef(null);
  const pin = useRef(null);
  const liRefs = useRef([]);

  const pencilTxt = [
    <>오랜 임상 경험과 정품 · 정량 원칙을 바탕으로,</>,
    <>
      환자 개개인의 본연의 아름다움을 <br className="only-mob" /> 존중하는 시술을 추구합니다.
    </>,
    <>자연스럽고 오래가는 결과, 골드제이에서 만나보세요.</>,
  ];

  useEffect(() => {
    if (!sectionRef.current || !pin.current) return;

    const maskTween = gsap.to(pin.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          if (!pin.current) return;

          const progress = self.progress * 100;
          const current = 100 - progress;

          pin.current.style.maskPosition = `${current}% 0%`;
          pin.current.style.webkitMaskPosition = `${current}% 0%`;
        },
      },
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    liRefs.current.forEach((el, i) => {
      if (!el) return;

      tl.to(
        el,
        {
          duration: 1,
          maskPositionX: '0',
        },
        i
      );
    });

    return () => {
      maskTween.scrollTrigger && maskTween.scrollTrigger.kill();
      maskTween.kill();
      tl.scrollTrigger && tl.scrollTrigger.kill();
      tl.kill();
    };
  }, []);

  return (
    <section className="hands-sec" ref={sectionRef}>
      <div className="hands-info">
        <div className="hands-wrap">
          <div className="tit">Gold J doctors</div>
          <div className="sub-tit">
            <span>숙련된 금손</span> 원장들이 모인 골드제이의원
          </div>

          <div className="img-box">
            <img
              src="/images/common/img-hands-on.png"
              alt=""
              className="path-out"
              ref={pin}
            />
            <img src="/images/common/img-hands-off.png" alt="" />
          </div>

          <ul className="path-txt">
            {pencilTxt.map((txt, i) => (
              <li
                key={i}
                ref={(el) => {
                  liRefs.current[i] = el;
                }}
              >
                {txt}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
