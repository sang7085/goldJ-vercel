'use client';

import { useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useSetAtom } from 'jotai';
import { authModalAtom } from '@/stores/uiAtoms';

export default function AuthCallbackPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { verifyAuth } = useAuth();
  const setAuthOpen = useSetAtom(authModalAtom);

  useEffect(() => {
    const token = searchParams.get('token');
    const provider = searchParams.get('provider');
    const userParam = searchParams.get('user');
    const error = searchParams.get('error');

    // 현재 경로에서 locale 추출 (예: /ko/auth/callback -> ko)
    const locale = pathname.split('/')[1] || 'ko';
    const validLocales = ['ko', 'en'];
    const currentLocale = validLocales.includes(locale) ? locale : 'ko';

    if (error) {
      // 알럿 제거하고 모달 열기
      setAuthOpen(true);
      router.push(`/${currentLocale}`);
      return;
    }

    if (token) {
      // 토큰을 localStorage에 저장
      localStorage.setItem('user-auth.session-token', token);
      
      // 사용자 정보가 있으면 저장
      if (userParam) {
        try {
          const userData = JSON.parse(decodeURIComponent(userParam));
          localStorage.setItem('user-auth.user', JSON.stringify(userData));
        } catch (e) {
          console.error('Failed to parse user data:', e);
        }
      }
      
      // 인증 확인 후 메인 페이지로 리다이렉트
      verifyAuth().then(() => {
        router.push(`/${currentLocale}`);
        // 페이지 새로고침으로 상태 업데이트
        window.location.reload();
      });
    } else {
      // 알럿 제거하고 모달 열기
      setAuthOpen(true);
      router.push(`/${currentLocale}`);
    }
  }, [searchParams, router, pathname, verifyAuth, setAuthOpen]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <p>로그인 처리 중...</p>
    </div>
  );
}

