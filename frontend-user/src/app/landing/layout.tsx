'use client'; // 해당 부분 useEffect 에러 터짐

import { Suspense } from 'react';
import './landing-reset.css';

import { Suspense, useEffect } from 'react';
import './landing-reset.css';

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // 파비콘 링크 제거
    const removeFavicons = () => {
      const existingLinks = document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]');
      existingLinks.forEach(link => {
        link.remove();
      });
    };

    // 즉시 실행 및 DOM 변경 감지
    removeFavicons();
    
    // MutationObserver로 동적으로 추가되는 파비콘도 제거
    const observer = new MutationObserver(() => {
      removeFavicons();
    });

    observer.observe(document.head, {
      childList: true,
      subtree: true
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          /* Landing 페이지 전용 리셋 스타일 - 전역 스타일 오버라이드 */
          body {
            margin: 0 !important;
            padding: 0 !important;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif !important;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            overflow-x: hidden;
          }
        `
      }} />
      <Suspense fallback={
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh' 
        }}>
          로딩 중...
        </div>
      }>
        {children}
      </Suspense>
    </>
  );
}