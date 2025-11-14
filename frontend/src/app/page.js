'use client';
import { useEffect, useState, useRef } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import HomePage from './[lng]/(main)/home/page';
import IntroSec from './[lng]/(main)/home/sections/introSec/IntroSec';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false); // header에서 overflow 여부 넘겨받기
  const [isScroll, setisScroll] = useState(true);
  const once = useRef(false);
  const lastScroll = useRef(0);
  const [isIntro, setIsIntro] = useState(true);

  // header 메뉴 overflow
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  // device 체크
  // useEffect(() => {
  //   if (once.current) return;
  //   once.current = true;
  //   if (typeof window === 'undefined') return;

  //   // 📏 초기 체크
  //   const checkDevice = () => {
  //     const w = window.innerWidth;
  //     if (w <= 767) return 'mobile';
  //     if (w <= 1023) return 'tablet';
  //     return 'pc';
  //   };
  //   let current = checkDevice();
  //   setDevice(current);

  //   // 📡 리사이즈 핸들러
  //   const handleResize = () => {
  //     const next = checkDevice();
  //     if (next !== current) {
  //       current = next;
  //       setDevice(next);
  //     }
  //     console.log(
  //       next === 'mobile' ? '📱 모바일 전환됨' : next === 'tablet' ? '💊 태블릿 전환됨' : '💻 PC 전환됨'
  //     );
  //   };
  //   window.addEventListener('resize', handleResize);
  //   return () => window.removeEventListener('resize', handleResize);
  // }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = Math.max(window.scrollY, 0);

      if (currentScroll > lastScroll.current) {
        setisScroll(false);
      } else if (currentScroll < lastScroll.current) {
        setisScroll(true);
      }

      if(currentScroll === 0) {
        setisScroll(true);
      }

      lastScroll.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // // 인트로 캐시 남아있을 경우 실행 x
  // useEffect(() => {
  //   const seen = sessionStorage.getItem('introSeen');

  //   if (seen) {
  //     setIsIntro(false);
  //   }
  // }, []);

  // useEffect(() => {
  //   if (isIntro === false) {
  //     sessionStorage.setItem('introSeen', 'true');
  //   }
  // }, [isIntro]);

  return (
    <>
      {isIntro && <IntroSec setIsIntro={setIsIntro} />}
      <Header isIntro={isIntro} isOpen={isOpen} setIsOpen={setIsOpen} isScroll={isScroll} />
      <HomePage isIntro={isIntro} />
      <Footer isIntro={isIntro} isScroll={isScroll} />
    </>
  );
}
