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
  const [islang, SetIslang] = useState(false);
  const [isIntro, setIsIntro] = useState(true);
  const once = useRef(false);
  const lastScroll = useRef(0);
  const isDevice = useDevice();

  const cursorRef = useRef(null);
  const cursor2Ref = useRef(null);
  const cursor3Ref = useRef(null);
  const pos1 = useRef({ x: 0, y: 0 });
  const pos2 = useRef({ x: 0, y: 0 });
  const pos3 = useRef({ x: 0, y: 0 });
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

  // useEffect(() => {
  //   if (typeof window === 'undefined') return;

  //   const ua = navigator.userAgent.toLowerCase();
  //   const isKakao = ua.includes('kakaotalk');

  //   if (isKakao) {
  //     alert('카카오 인앱브라우저에서 접속하셨습니다.');
  //   }
  // }, []);

  // 커서
  useEffect(() => {
    const cursor1 = cursorRef.current;
    const cursor2 = cursor2Ref.current;
    const cursor3 = cursor3Ref.current;
    if (!cursor1 || !cursor2 || !cursor3) return;

    const handleMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMove);

    let raf;
    const follow = () => {
      pos1.current.x += (target.current.x - pos1.current.x) * 0.15;
      pos1.current.y += (target.current.y - pos1.current.y) * 0.15;
      cursor1.style.left = pos1.current.x + 'px';
      cursor1.style.top = pos1.current.y + 'px';

      pos2.current.x += (target.current.x - pos2.current.x) * 0.08;
      pos2.current.y += (target.current.y - pos2.current.y) * 0.08;
      cursor2.style.left = pos2.current.x + 'px';
      cursor2.style.top = pos2.current.y + 'px';

      pos3.current.x += (target.current.x - pos3.current.x) * 0.06;
      pos3.current.y += (target.current.y - pos3.current.y) * 0.06;
      cursor3.style.left = pos3.current.x + 'px';
      cursor3.style.top = pos3.current.y + 'px';

      raf = requestAnimationFrame(follow);
    };
    follow();

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // 헤더 스크롤 업다운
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

      SetIslang(false);
      lastScroll.current = currentScroll;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 커서 호버시
  useEffect(() => {
    const cursor = document.querySelector('.cursor');
    const cursorWrap = document.querySelector('.cursor-wrap');
    if (!cursor) return;

    const hoverTargets = document.querySelectorAll(
      'a, button, [data-cursor="hover"], .swiper-pagination-bullet, .hover-info, .doctor-list',
    );

    const add = () => cursorWrap.classList.add('active');
    const remove = () => cursorWrap.classList.remove('active');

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
      <div className="cursor-wrap">
        <div className="cursor" ref={cursorRef}>
          <div className="cursor-dot"></div>
        </div>
        <div className="cursor" ref={cursor2Ref}>
        </div>
        <div className="cursor" ref={cursor3Ref}>
        </div>
      </div>
      <IntroSec isIntro={isIntro} setIsIntro={setIsIntro} />
      <Header isIntro={isIntro} isOpen={isOpen} setIsOpen={setIsOpen} islang={islang} SetIslang={SetIslang} isScroll={isScroll} />
      <HomePage isIntro={isIntro} />
      <Footer isIntro={isIntro} isScroll={isScroll} />
    </>
  );
}
