'use client';

import { useState, useEffect, useMemo } from 'react';
import { Link, usePathname } from '@/lib/i18n/navigation';
import './YoutubePopup.scss';

interface YoutubePopupData {
  header: string;
  pageUrl: string;
  youtubeUrl: string;
  title: string;
  description: string;
}
// 테스트 데이터
const testData: YoutubePopupData[] = [
  {
    header: '금손닥터 이현주',
    pageUrl: '/lifting/signature/scan-ulthera',
    youtubeUrl: '1jcte4vZ6WU',
    title: '스캔 울쎄라',
    description: "울쎄라 가격이 다른 이유, 효과까지 핵심정리",
  },
];

interface YoutubePopupProps {
  // props는 선택적으로 유지 (testData 사용 시 필요 없음)
  header?: string;
  pageUrl?: string;
  youtubeUrl?: string;
  title?: string;
  description?: string;
}

// 쿠키 유틸리티 함수 - 현재 경로(pathname)를 기반으로 쿠키 이름 생성
function getCookieName(pathname: string): string {
  const urlKey = pathname || 'default';
  const safeKey = urlKey.replace(/[^a-zA-Z0-9]/g, '_');
  return `youtube_popup_hidden_${safeKey}`;
}

function setCookie(name: string, value: string, days: number) {
  if (typeof document === 'undefined') return;
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = `expires=${date.toUTCString()}`;
  document.cookie = `${name}=${value};${expires};path=/`;
}

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const nameEQ = `${name}=`;
  const ca = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c?.charAt(0) === ' ') c = c.substring(1, c.length);
    if (c?.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
}

export default function YoutubePopup({ header, title, description, youtubeUrl, pageUrl }: YoutubePopupProps) {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  // testData에서 현재 경로와 일치하는 데이터 찾기
  const matchedData = useMemo(() => {
    console.log('[Popup Debug] pathname:', pathname);
  
    const found =
      testData.find(item => {
        console.log('[Popup Debug] compare:', pathname, 'vs', item.pageUrl);
        return pathname.includes(item.pageUrl);
      }) || null;
  
    console.log('[Popup Debug] matchedData:', found);
  
    return found;
  }, [pathname]);

  // props가 있으면 props 우선 사용, 없으면 matchedData 사용
  const popupData = useMemo(() => {
    // props가 모두 있으면 props 사용
    if (header && youtubeUrl && title && description) {
      return { header, pageUrl, youtubeUrl, title, description };
    }
    // props가 없으면 testData에서 찾은 데이터 사용
    return matchedData;
  }, [header, youtubeUrl, title, description, pageUrl, matchedData]);

  useEffect(() => {
    // 데이터가 없으면 표시하지 않음
    if (!popupData) {
      setIsVisible(false);
      return;
    }

    // 필수 데이터 확인
    if (!popupData.header || !popupData.youtubeUrl || !popupData.title || !popupData.description) {
      setIsVisible(false);
      return;
    }

    // 현재 경로(pathname)와 pageUrl이 일치하는지 확인
    const isPageMatch = popupData.pageUrl && pathname.includes(popupData.pageUrl);

    // 페이지가 일치하지 않으면 표시하지 않음
    if (!isPageMatch) {
      setIsVisible(false);
      return;
    }

    // 현재 경로를 기반으로 고유한 쿠키 이름 생성
    const cookieName = getCookieName(pathname);
    const cookieValue = getCookie(cookieName);

    // 쿠키가 없으면 팝업 표시
    const shouldShow = !cookieValue;
    setIsVisible(shouldShow);
  }, [pathname, popupData]);

  const handleHideForDay = () => {
    const cookieName = getCookieName(pathname);
    setCookie(cookieName, 'true', 1);
    setIsVisible(false);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  // 데이터가 없거나 표시하지 않을 때
  if (!popupData || !isVisible) {
    return null;
  }

  const { header: displayHeader, youtubeUrl: displayYoutubeUrl, title: displayTitle, description: displayDescription } = popupData;

  return (
    <div className="youtube-popup">
      <div className="header">
        <h2>{displayHeader}</h2>
      </div>

      <div className="youtube-box">
        <iframe
          src={`https://www.youtube.com/embed/${displayYoutubeUrl}?autoplay=0&rel=0`}
          title="YouTube video player"
          allowFullScreen
        />
      </div>

      <div className="txt-wrap">
        <h5 className="tit">{displayTitle}</h5>
        <p>{displayDescription}</p>
        <Link href="#" target="_blank" className="counsel">
          <span>카톡 상담하기</span>
        </Link>
        <ul className="btn-wrap">
        <li>
          <Link className="btn-link" href={"https://www.youtube.com/watch?v=1jcte4vZ6WU"} target='_blank'>유튜브 바로가기</Link>
          {/* <button onClick={handleHideForDay}>다음에 볼게요</button> */}
        </li>
        <li>
          <button onClick={handleClose}>다음에 볼게요</button>
        </li>
      </ul>
      </div>
    </div>
  );
}