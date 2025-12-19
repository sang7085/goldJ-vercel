'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { getUserAgentInfo } from '@/lib/utils/userAgent';
import { apiPost } from '@/lib/api/apiFetch';

export default function AnalyticsTracker() {
  const pathname = usePathname();
  // React StrictMode 등 중복 실행 방지용 Ref
  const isVisitSent = useRef(false);
  // 페이지 진입 시간 추적
  const pageEnterTime = useRef<number>(0);

  // 체류시간을 카테고리로 변환하는 함수
  const getStayTimeCategory = (seconds: number): string => {
    if (seconds < 10) return '0-10초';
    if (seconds < 30) return '10-30초';
    if (seconds < 60) return '30초-1분';
    if (seconds < 180) return '1-3분';
    if (seconds < 300) return '3-5분';
    if (seconds < 600) return '5-10분';
    return '10분 이상';
  };

  // 방문 기록 (세션당 1회)
  useEffect(() => {
    // SSR 방지
    if (typeof window === 'undefined') return;

    // 세션 스토리지 키 정의 (필요 시 버전업하여 강제 갱신 가능)
    const SESSION_KEY = 'has_visited_session_v1';

    try {
      const hasVisited = sessionStorage.getItem(SESSION_KEY);
      
      // 아직 방문 기록이 없고, 이번 마운트에서 보내지 않았다면 실행
      if (!hasVisited && !isVisitSent.current) {
        isVisitSent.current = true; // 락 설정

        const ua = getUserAgentInfo();
        if (ua) {
          apiPost('/analytics/visit', {
            ip: '', // 백엔드에서 처리
            referrer: ua.referrer,
            homepage: window.location.href, // 랜딩 페이지
            device: ua.device,
            browser: ua.browser,
            os: ua.os,
            uniqueId: ua.uniqueId,
          }).then((res) => {
            if (res.success) {
              sessionStorage.setItem(SESSION_KEY, 'true');
            } else {
              console.error('Analytics visit log failed:', res.message);
            }
          }).catch(err => {
            console.error('Analytics visit log network error:', err);
          });
        }
      } else {
        // 이미 방문한 세션임
        // console.log('[Analytics] Visit already logged for this session.');
      }
    } catch (error) {
      console.error('Analytics visit error:', error);
    }
  }, []); // 마운트 시 1회 실행

  // 페이지 조회 기록 (경로 변경 시마다)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 이전 페이지의 체류시간 업데이트 (pathname 변경 시)
    const updatePreviousPageStayTime = () => {
      if (pageEnterTime.current > 0) {
        const staySeconds = Math.floor((Date.now() - pageEnterTime.current) / 1000);
        const stayCategory = getStayTimeCategory(staySeconds);
        
        const ua = getUserAgentInfo();
        if (ua) {
          // 이전 페이지의 체류시간 업데이트 (비동기로 보내고 기다리지 않음)
          apiPost('/analytics/view/update-stay-time', {
            uniqueId: ua.uniqueId,
            stayTime: stayCategory,
          }).catch(err => {
            console.error('Failed to update stay time:', err);
          });
        }
      }
    };

    // 이전 페이지가 있다면 체류시간 업데이트
    updatePreviousPageStayTime();

    // 새 페이지 진입 시간 기록
    pageEnterTime.current = Date.now();

    const trackView = async () => {
      const ua = getUserAgentInfo();
      if (ua) {
        await apiPost('/analytics/view', {
          ip: '', // 백엔드에서 처리
          referrer: document.referrer || '', // 현재 페이지의 referrer (사실 SPA라 navigation시에는 의미가 적을 수 있음)
          homepage: window.location.href, // 현재 보고 있는 페이지 URL
          device: ua.device,
          browser: ua.browser,
          os: ua.os,
          uniqueId: ua.uniqueId,
          stayTime: '0-10초', // 초기값
        });
      }
    };

    trackView();

  }, [pathname]);

  return null;
}