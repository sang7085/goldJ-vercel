// providers/viewport-height-updater.js
'use client';

import { useEffect } from 'react';

/**
 * iOS Safari 대응 뷰포트 높이 CSS 변수 설정
 * @param {Object} props
 * @param {string} props.varName - CSS 변수 이름 (기본값: '--vh')
 */
export default function ViewportHeightUpdater({ varName = '--vh' }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isKakao = () => {
      const ua = navigator.userAgent.toLowerCase();
      return ua.includes('kakaotalk');
    };

    const updateVh = () => {
      // iOS Safari 대응: visualViewport가 있으면 그 높이를 우선 사용
      const vv = window.visualViewport;
      const height = vv?.height || window.innerHeight;
      let vh = height * 0.01;

      // 카카오 인앱브라우저면 추가 보정
      if (isKakao()) {
        vh = (height + 130) * 0.01;
        document.body.classList.add('kakao-webview');
      }

      document.documentElement.style.setProperty(varName, `${vh}px`);
    };

    // 초기 설정
    updateVh();

    // // 리사이즈 이벤트 리스너 (추후 리사이징 필요하면 주석 해제)
    // window.addEventListener('resize', updateVh);
    // window.visualViewport?.addEventListener('resize', updateVh);

    // return () => {
    //   window.removeEventListener('resize', updateVh);
    //   window.visualViewport?.removeEventListener('resize', updateVh);
    // };
  }, [varName]);

  return null;
}
