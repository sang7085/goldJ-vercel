'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function IntroSec({ setIsIntro }) {
  const scaleRef = useRef();
  const pathRef1 = useRef();
  const pathRef2 = useRef();

  const lightRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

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
      scale: 8,
      duration: 1.2,
      onStart: () => {
        setIsIntro(false);
      }
    })
  }, []);
  
  // useEffect(() => {
  //   const light = lightRef.current;
  //   if (!light) return;

  //   const centerX = window.innerWidth / 2;
  //   const centerY = window.innerHeight / 2;

  //   // 최대 이동 반경 (조명의 움직임 제한)
  //   const maxMove = Math.min(window.innerWidth, window.innerHeight) * 0.08;

  //   const handleMove = (e) => {
  //     const dx = e.clientX - centerX;
  //     const dy = e.clientY - centerY;

  //     // 중심에서 마우스까지의 벡터 길이
  //     const distance = Math.sqrt(dx * dx + dy * dy);

  //     // maxMove 안에서만 움직이게 비율 조정
  //     let ratio = Math.min(distance, maxMove) / (distance || 1);
  //     if (distance > 0) {
  //       ratio = Math.min(distance, maxMove) / distance;
  //     }

  //     target.current.x = centerX + dx * ratio;
  //     target.current.y = centerY + dy * ratio;
  //   };

  //   window.addEventListener("mousemove", handleMove);

  //   let rafId;
  //   const follow = () => {
  //     pos.current.x += (target.current.x - pos.current.x) * 0.12;
  //     pos.current.y += (target.current.y - pos.current.y) * 0.12;

  //     light.style.transform = `
  //       translate(
  //         calc(-50% + ${pos.current.x}px),
  //         calc(-50% + ${pos.current.y}px)
  //       )
  //     `;

  //     rafId = requestAnimationFrame(follow);
  //   };

  //   follow();

  //   return () => {
  //     window.removeEventListener("mousemove", handleMove);
  //     cancelAnimationFrame(rafId);
  //   };
  // }, []);


  return (
    <div className="intro-sec" ref={scaleRef}>
      <div className="mask-wrap">
        {/* <img src="/images/common/img-intro-frame2.png" alt="" /> */}
      </div>
      {/* <div className="light" ref={lightRef}></div> */}
      <div className="tit-wrap">
        <div className="tit" ref={pathRef1}>“ The Art of Aesthetic Precision ”</div>
        <div className="txt" ref={pathRef2}>Gold J Clinic | Est. 2022</div>
      </div>
    </div>
  );
}
