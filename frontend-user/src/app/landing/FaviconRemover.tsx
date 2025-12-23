'use client';

import { useEffect } from 'react';

export default function FaviconRemover() {
  useEffect(() => {
    // 브라우저가 유휴 상태일 때 실행하여 성능 영향 최소화
    const removeFavicons = () => {
      const existingLinks = document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]');
      existingLinks.forEach(link => {
        const href = link.getAttribute('href');
        // 프로젝트 파비콘이 아닌 경우만 제거 (기본 브라우저 파비콘은 유지)
        if (href && !href.startsWith('data:')) {
          link.remove();
        }
      });
    };

    // requestIdleCallback을 지원하면 사용, 아니면 setTimeout으로 지연 실행
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      (window as unknown as { requestIdleCallback: typeof requestIdleCallback }).requestIdleCallback(removeFavicons, { timeout: 100 });
    } else {
      // requestIdleCallback을 지원하지 않는 브라우저는 setTimeout으로 지연 실행
      setTimeout(removeFavicons, 0);
    }
  }, []);

  return null;
}

