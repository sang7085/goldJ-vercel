'use client';

import { useState, useEffect, useMemo } from 'react';
import { Link, usePathname } from '@/lib/i18n/navigation';
import { apiGet } from '@/lib/api/apiFetch';
import './YoutubePopup.scss';

interface YoutubePopupData {
  header: string;
  pageUrl: string;
  youtubeUrl: string;
  title: string;
  description: string;
}

interface BoardPopupItem {
  seq: number;
  title?: string;
  content?: string;
  cate?: string | null;
  etc1?: string | null;
  etc2?: string | null;
  etc3?: string | null;
}

interface BoardPopupListResponse {
  items: BoardPopupItem[];
  pagination?: unknown;
}

// 테스트 데이터
// const testData: YoutubePopupData[] = [
//   {
//     header: '금손닥터 이현주',
//     pageUrl: '/lifting/signature/scan-ulthera',
//     youtubeUrl: '1jcte4vZ6WU',
//     title: '스캔 울쎄라',
//     description: "울쎄라 가격이 다른 이유, 효과까지 핵심정리",
//   },
// ];

interface YoutubePopupProps {
  // props는 선택적으로 유지 (testData 사용 시 필요 없음)
  header?: string;
  pageUrl?: string;
  youtubeUrl?: string;
  title?: string;
  description?: string;
}

// locale prefix를 제외한 경로만 추출 (예: /ko/about -> /about)
function normalizePath(path: string): string {
  if (!path) return '';
  const segments = path.split('/').filter(Boolean);
  if (segments[0]?.length === 2) {
    return `/${segments.slice(1).join('/')}`;
  }
  return path;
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
  const [popupItems, setPopupItems] = useState<YoutubePopupData[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchPopupItems = async () => {
      try {
        const response = await apiGet<BoardPopupListResponse>('/board', {
          params: {
            code: 'POPUP',
            page: 1,
            itemsPerPage: 50, // 모든 팝업 데이터 가져오기
          },
        });

        if (!isMounted) return;

        const items = response.success && response.data?.items ? response.data.items : [];

        console.log('[YoutubePopup] API response:', {
          success: response.success,
          itemsCount: items.length,
          items,
        });

        // etc 필드를 활용해 실제 컴포넌트에서 필요한 데이터 형태로 매핑
        const mappedItems: YoutubePopupData[] = items
          .map(item => ({
            header: item.title || '', // 제목
            pageUrl: item.cate || '',
            youtubeUrl: item.etc1 || '', // 유튜브 URL/ID
            title: item.title || '', // 제목
            description: item.etc2 || item.content || '', // 소제목/설명
          }))
          .filter(item => item.header && item.youtubeUrl && item.pageUrl);

        console.log('[YoutubePopup] Mapped items:', mappedItems);
        setPopupItems(mappedItems);
      } catch (error) {
        console.error('Failed to load popup data', error);
        if (isMounted) {
          setPopupItems([]);
        }
      }
    };

    fetchPopupItems();

    return () => {
      isMounted = false;
    };
  }, []);

  // 스크롤링시 css hide 추가
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY >= 1);
    };

    handleScroll(); // 최초 1회 실행
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // API에서 받은 리스트 중 현재 경로와 일치하는 데이터 찾기
  const matchedData = useMemo(() => {
    const currentPath = normalizePath(pathname || '');
    console.log('[YoutubePopup] Path matching:', {
      pathname,
      currentPath,
      popupItems: popupItems.map(item => ({ pageUrl: item.pageUrl, header: item.header })),
    });
    
    const matched = popupItems.find(item => {
      if (!item.pageUrl) return false;
      const isMatch = currentPath === item.pageUrl;
      console.log('[YoutubePopup] Comparing:', {
        currentPath,
        itemPageUrl: item.pageUrl,
        isMatch,
      });
      return isMatch;
    }) || null;
    
    console.log('[YoutubePopup] Matched result:', matched);
    return matched;
  }, [pathname, popupItems]);

  // props가 있으면 props 우선 사용, 없으면 matchedData 사용
  const popupData = useMemo(() => {
    // props가 모두 있으면 props 사용
    if (header && youtubeUrl && title && description) {
      return { header, pageUrl, youtubeUrl, title, description };
    }
    // props가 없으면 API에서 찾은 데이터 사용
    return matchedData;
  }, [header, youtubeUrl, title, description, pageUrl, matchedData]);

  useEffect(() => {
    console.log('[YoutubePopup] Visibility effect:', {
      popupData,
      pathname,
      hasPopupData: !!popupData,
    });

    // 데이터가 없으면 표시하지 않음
    if (!popupData) {
      console.log('[YoutubePopup] No popup data');
      setIsVisible(false);
      return;
    }

    // 필수 데이터 확인 (description은 선택적)
    if (!popupData.header || !popupData.youtubeUrl || !popupData.title) {
      console.log('[YoutubePopup] Missing required fields:', {
        header: popupData.header,
        youtubeUrl: popupData.youtubeUrl,
        title: popupData.title,
      });
      setIsVisible(false);
      return;
    }

    // matchedData에서 이미 normalizePath로 정확히 비교했으므로,
    // 여기서는 추가 확인만 하면 됨 (일관성을 위해 normalizePath 사용)
    const currentPath = normalizePath(pathname || '');
    const isPageMatch = popupData.pageUrl && currentPath === popupData.pageUrl;

    console.log('[YoutubePopup] Page match check:', {
      currentPath,
      popupPageUrl: popupData.pageUrl,
      isPageMatch,
    });

    // 페이지가 일치하지 않으면 표시하지 않음
    if (!isPageMatch) {
      console.log('[YoutubePopup] Page does not match');
      setIsVisible(false);
      return;
    }

    // 현재 경로를 기반으로 고유한 쿠키 이름 생성
    const cookieName = getCookieName(pathname);
    const cookieValue = getCookie(cookieName);

    console.log('[YoutubePopup] Cookie check:', {
      cookieName,
      cookieValue,
      shouldShow: !cookieValue,
    });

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
    <div className={`youtube-popup ${isScrolled ? 'hide' : ''}`}>
      <div className="header">
        <h2>{displayHeader}</h2>
      </div>

      <div className="youtube-box">
        <iframe
          src={`https://www.youtube.com/embed/${displayYoutubeUrl}?autoplay=0&rel=0&enablejsapi=1`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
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