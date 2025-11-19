// providers/viewport-height-updater.js
'use client';

import { useEffect } from 'react';

/**
 * iOS/Kakao 인앱 대응 뷰포트 높이 CSS 변수 설정
 * @param {string} varName - CSS 변수 이름 (기본값: '--vh')
 */
export default function ViewportHeightUpdater({ varName = '--vh' }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isKakao = () => {
      const ua = navigator.userAgent.toLowerCase();
      return ua.includes('kakaotalk');
    };

    const updateVh = () => {
      const height = window.innerHeight;
      let vh = height * 0.01;

      // 카카오 인앱브라우저면 추가 보정
      if (isKakao()) {
        vh = (height + 130) * 0.01;
        document.body.classList.add('kakao-webview');
      }

      document.documentElement.style.setProperty(varName, `${vh}px`);
    };

    // 초기 실행
    updateVh();

    // 필요시 resize, visualViewport 이벤트 추가 가능
    // window.addEventListener('resize', updateVh);
    // window.visualViewport?.addEventListener('resize', updateVh);

    // return () => {
    //   window.removeEventListener('resize', updateVh);
    //   window.visualViewport?.removeEventListener('resize', updateVh);
    // };
  }, [varName]);

  return null;
}
