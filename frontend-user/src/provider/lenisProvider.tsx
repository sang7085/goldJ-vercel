'use client';

import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react';
import Lenis from 'lenis';
import type { LenisOptions as LenisConstructorOptions } from 'lenis';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

// 모달 닫기 & 인트로
import { atom } from 'jotai';
import { useAtomValue } from 'jotai';
import { isIntroFinishedAtom, isAnyModalOpenAtom } from '@/stores/uiAtoms';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

// ScrollTo 타겟 타입
type ScrollTarget = string | number | HTMLElement;

// Context 타입
interface LenisContextType {
  lenis: Lenis | null;
  smoothScrollTo: (target: ScrollTarget, opts?: Partial<LenisConstructorOptions>) => void;
}

// Provider Props 타입
interface LenisProviderProps {
  children: ReactNode;
  options?: Partial<LenisConstructorOptions>;
}

export const LenisContext = createContext<LenisContextType>({
  lenis: null,
  smoothScrollTo: () => {},
});

export function useLenis() {
  return useContext(LenisContext).lenis;
}

export function useSmoothScrollTo() {
  return useContext(LenisContext).smoothScrollTo;
}

export default function LenisProvider({ children, options }: LenisProviderProps) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const rafCallbackRef = useRef<((time: number) => void) | null>(null);
  const pathname = usePathname();

  // Lenis & GSAP 초기화
  useEffect(() => {
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,

      prevent: (node: HTMLElement) => {
        return !!node.closest('.lenis-ignore');
      },

      ...options,
    });

    setLenis(lenisInstance);

    // RAF 콜백을 ref에 저장 (cleanup 시 정확히 제거하기 위해)
    rafCallbackRef.current = (time: number) => {
      lenisInstance.raf(time * 1000);
    };

    gsap.ticker.add(rafCallbackRef.current);
    gsap.ticker.lagSmoothing(0);

    // Lenis 스크롤 이벤트 → ScrollTrigger 업데이트
    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenisInstance.on('scroll', handleScroll);

    // ScrollTrigger scrollerProxy 설정  (ScrollTrigger가 lenis의 위치를 사용)
    const scroller = document.documentElement;
    ScrollTrigger.scrollerProxy(scroller, {
      scrollTop(value?: number) {
        if (arguments.length && typeof value === 'number') {
          lenisInstance.scrollTo(value, { immediate: false });
          return value;
        }
        return window.scrollY;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: 'fixed',
    });

    ScrollTrigger.defaults({ scroller });

    // 리사이즈 핸들러
    // const handleResize = () => {
    //   lenisInstance.resize();
    //   ScrollTrigger.refresh();
    // };
    // window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      // window.removeEventListener('resize', handleResize);
      lenisInstance.off('scroll', handleScroll);

      // RAF 콜백 정확히 제거
      if (rafCallbackRef.current) {
        gsap.ticker.remove(rafCallbackRef.current);
      }

      lenisInstance.destroy();
      setLenis(null);
      rafCallbackRef.current = null;
    };
  }, [options]);

  // 라우트 변경 시 초기화
  useEffect(() => {
    if (!lenis) return;

    // 스크롤 메모리 클리어
    if (ScrollTrigger.clearScrollMemory) {
      ScrollTrigger.clearScrollMemory();
    }

    // 최상단으로 즉시 이동
    lenis.scrollTo(0, { immediate: true });

    // DOM 업데이트 후 레이아웃 갱신
    const timeoutId = setTimeout(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [pathname, lenis]);

    // 모달 열림 여부에 따른 Lenis 제어
    // const isIntroFinished = useAtomValue(isIntroFinishedAtom);
    const isAnyModalOpen = useAtomValue(isAnyModalOpenAtom);
    
    // useEffect(() => {
    //   if (!lenis) return;
    
    //   const segments = pathname.split('/').filter(Boolean);
    //   const isHome = segments.length === 0 || segments.length === 1;
    
    //   if (!isHome) {
    //     lenis.start();
    //     document.body.style.overflow = '';
    //     return;
    //   }
    
    //   if (!isIntroFinished) {
    //     lenis.stop();
    //     document.body.style.overflow = 'hidden';
    //   } else {
    //     lenis.start();
    //     document.body.style.overflow = '';
    //   }
    // }, [pathname, isIntroFinished, lenis]);

    // useEffect(() => {
    //   if (!lenis) return;
    
    //   if (isAnyModalOpen) {
    //     // 1. Lenis 정지
    //     lenis.stop();
    
    //     // 2. ScrollTrigger 완전 정지
    //     ScrollTrigger.disable(true);
    
    //     // 3. 네이티브 스크롤 차단
    //     document.documentElement.style.overflow = 'hidden';
    //     document.body.style.overflow = 'hidden';
    //   } else {
    //     // 1. Lenis 재시작
    //     lenis.start();
    
    //     // 2. ScrollTrigger 다시 활성화
    //     ScrollTrigger.enable();
    
    //     // 3. overflow 복구
    //     document.documentElement.style.overflow = '';
    //     document.body.style.overflow = '';
    //   }
    // }, [isAnyModalOpen, lenis]);;

  // 부드러운 스크롤 헬퍼 함수
  const smoothScrollTo = (target: ScrollTarget, opts?: Partial<LenisConstructorOptions>) => {
    if (!lenis) return;
    lenis.scrollTo(target, {
      duration: 1.2,
      offset: 0,
      immediate: false,
      ...opts,
    });
  };

  const contextValue = {
    lenis,
    smoothScrollTo,
  };

  return <LenisContext.Provider value={contextValue}>{children}</LenisContext.Provider>;
}
