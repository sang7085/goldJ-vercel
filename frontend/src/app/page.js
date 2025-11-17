'use client';
import { useEffect, useState, useRef } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import HomePage from './[lng]/(main)/home/page';
import IntroSec from './[lng]/(main)/home/sections/introSec/IntroSec';
import { useDevice } from '@/provider/lenisProvider';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false); // header에서 overflow 여부 넘겨받기
  const [isScroll, setisScroll] = useState(true);
  const [isIntro, setIsIntro] = useState(true);
  const once = useRef(false);
  const lastScroll = useRef(0);
  const isDevice = useDevice();

  const cursorRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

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
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMove);

    let raf;
    const follow = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.15;
      pos.current.y += (target.current.y - pos.current.y) * 0.15;

      cursor.style.left = pos.current.x + 'px';
      cursor.style.top = pos.current.y + 'px';

      raf = requestAnimationFrame(follow);
    };
    follow();

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = Math.max(window.scrollY, 0);

      if (currentScroll > lastScroll.current) {
        setisScroll(false);
      } else if (currentScroll < lastScroll.current) {
        setisScroll(true);
      }

      if (currentScroll === 0) {
        setisScroll(true);
      }

      lastScroll.current = currentScroll;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // cursor hover
  useEffect(() => {
    const cursor = document.querySelector('.cursor');
    if (!cursor) return;

    const hoverTargets = document.querySelectorAll(
      'a, button, [data-cursor="hover"], .swiper-pagination-bullet, .hover-info'
    );

    const add = () => cursor.classList.add('active');
    const remove = () => cursor.classList.remove('active');

    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', add);
      el.addEventListener('mouseleave', remove);
    });

    return () => {
      hoverTargets.forEach((el) => {
        el.removeEventListener('mouseenter', add);
        el.removeEventListener('mouseleave', remove);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={cursorRef}>
        <div className="cursor-dot"></div>
      </div>
      <IntroSec setIsIntro={setIsIntro} />
      <Header isIntro={isIntro} isOpen={isOpen} setIsOpen={setIsOpen} isScroll={isScroll} />
      <HomePage isIntro={isIntro} />
      <Footer isIntro={isIntro} isScroll={isScroll} />
    </>
  );
}
