'use client';
import { useEffect, useState, useRef } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import HomePage from './[lng]/(main)/home/page';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false); // header에서 overflow 여부 넘겨받기
  const [isDevice, setDevice] = useState(null);
  const [isHeaderActive, setIsHeaderActive] = useState(true);
  const once = useRef(false);
  const lastScroll = useRef(0);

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
        setIsHeaderActive(false);
      } else if (currentScroll < lastScroll.current) {
        setIsHeaderActive(true);
      }

      if(currentScroll === 0) {
        setIsHeaderActive(true);
      }

      lastScroll.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Header isOpen={isOpen} setIsOpen={setIsOpen} isHeaderActive={isHeaderActive} />
      <HomePage />
      <Footer />
    </>
  );
}
