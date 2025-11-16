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