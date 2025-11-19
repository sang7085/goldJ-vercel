'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

export const LenisContext = createContext({
  lenis: null,
  smoothScrollTo: () => {},
  isDevice: 'pc',
});

export function useLenis() {
  return useContext(LenisContext).lenis;
}

export function useSmoothScrollTo() {
  return useContext(LenisContext).smoothScrollTo;
}

export function useDevice() {
  return useContext(LenisContext).isDevice;
}

export default function LenisProvider({ children, options }) {
  const [lenis, setLenis] = useState(null);
  const [isDevice, setIsDevice] = useState(null);
  const rafCallbackRef = useRef(null);
  const pathname = usePathname();

  // 💡 디바이스 체크
useEffect(() => {
  if (typeof window === 'undefined') return;

  const checkDevice = () => {
    const w = window.innerWidth;
    if (w <= 767) return 'mobile';
    if (w <= 1023) return 'tablet';
    return 'pc';
  };

  let current = checkDevice();
  setIsDevice(current);

  let resizeTimeout;
  const handleResize = () => {
    clearTimeout(resizeTimeout);
    
    const next = checkDevice();
    if (next !== current) {
      current = next;
      setIsDevice(next);
      console.log(`📱 디바이스 전환됨: ${next}`);
      
      // 디바이스 전환 시에만 refresh
      resizeTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 300);
    }
    // ⚠️ 단순 resize(모바일 스크롤)에서는 refresh 제거!
  };

  window.addEventListener('resize', handleResize);
  return () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);
    window.removeEventListener('resize', handleResize);
  };
}, []);

// 🎢 Lenis 초기화
useEffect(() => {
  const lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false,
    ...options,
  });

  setLenis(lenisInstance);
  rafCallbackRef.current = (time) => lenisInstance.raf(time * 1000);

  gsap.ticker.add(rafCallbackRef.current);
  gsap.ticker.lagSmoothing(0);

  const handleScroll = () => ScrollTrigger.update();
  lenisInstance.on('scroll', handleScroll);

  const scroller = document.documentElement;
  ScrollTrigger.scrollerProxy(scroller, {
    scrollTop(value) {
      if (arguments.length && typeof value === 'number') {
        lenisInstance.scrollTo(value, { immediate: false });
        return value;
      }
      return window.scrollY;
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    pinType: document.body.style.transform ? 'transform' : 'fixed',
  });

  ScrollTrigger.defaults({ scroller });

  // ⚠️ 이 resize 리스너 제거 (위에서 이미 처리하고 있음)
  // const handleResize = () => ScrollTrigger.refresh();
  // window.addEventListener('resize', handleResize);

  return () => {
    // window.removeEventListener('resize', handleResize);
    lenisInstance.off('scroll', handleScroll);
    if (rafCallbackRef.current) gsap.ticker.remove(rafCallbackRef.current);
    lenisInstance.destroy();
    setLenis(null);
    rafCallbackRef.current = null;
  };
}, [options]);

  // 라우트 변경 시 초기화
  useEffect(() => {
    if (!lenis) return;
    if (ScrollTrigger.clearScrollMemory) ScrollTrigger.clearScrollMemory();
    // lenis.scrollTo(0, { immediate: true });
    lenis.resize();
    ScrollTrigger.refresh();
    // const timeoutId = setTimeout(() => {
    // }, 100);
    // return () => clearTimeout(timeoutId);
  }, [pathname, lenis]);

  const smoothScrollTo = (target, opts) => {
    if (!lenis) return;
    lenis.scrollTo(target, { duration: 1.2, offset: 0, immediate: false, ...opts });
  };

  const contextValue = {
    lenis,
    smoothScrollTo,
    isDevice,
  };

  return <LenisContext.Provider value={contextValue}>{children}</LenisContext.Provider>;
}