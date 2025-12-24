import { Suspense } from 'react';
import './landing-reset.css';

export const metadata = {
  title: '랜딩 페이지',
  // icons를 제거하여 기본 브라우저 파비콘(globe icon) 사용
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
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