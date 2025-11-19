'use client';

import { useEffect } from 'react';

/**
 * 주소창 변화에 영향받지 않는 '최대 100vh 높이(px)'를 측정해서
 * --fixed-vh CSS 변수에 고정 저장하는 컴포넌트
 */
export default function FixedVhSetter() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const setMaxHeight = () => {
      // 1. 임시 요소 생성
      const vhTestDiv = document.createElement('div');
      vhTestDiv.style.height = '100vh';
      vhTestDiv.style.position = 'absolute';
      vhTestDiv.style.top = '-9999px';
      vhTestDiv.style.left = '0';
      vhTestDiv.style.right = '0';
      document.body.appendChild(vhTestDiv);

      // 2. 브라우저가 계산한 실제 px 값
      const fixedHeight = vhTestDiv.clientHeight;

      // 3. 제거
      document.body.removeChild(vhTestDiv);

      // 4. CSS 변수 설정
      document.documentElement.style.setProperty('--fixed-vh', `${fixedHeight}px`);
    };

    // 최초 1회 실행
    setMaxHeight();

    // 화면 방향 전환 시에만 다시 계산
    const handleOrientation = () => {
      setTimeout(setMaxHeight, 200); // 딜레이 필수 (iOS)
    };

    window.addEventListener('orientationchange', handleOrientation);

    return () => {
      window.removeEventListener('orientationchange', handleOrientation);
    };
  }, []);

  return null;
}
