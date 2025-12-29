// middleware.ts
import createMiddleware from 'next-intl/middleware';
import { routing } from './lib/i18n/routing';
import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = ['/community/review/[id]'];
const authRoutes = ['/sign-in', '/sign-up'];

const handleI18nRouting = createMiddleware(routing);

function isProtectedRoute(pathname: string): boolean {
  const pathWithoutLocale = pathname.split('/').slice(2).join('/') || '/';

  return protectedRoutes.some((route) => {
    if (!route || route.trim() === '') return false;

    if (`/${pathWithoutLocale}` === route) return true;

    const pattern = route.replace(/\[id\]/g, '[^/]+').replace(/\//g, '\\/');
    const regex = new RegExp(`^${pattern}(/.*)?$`);

    return regex.test(`/${pathWithoutLocale}`);
  });
}

function isAuthRoute(pathname: string): boolean {
  const pathWithoutLocale = pathname.split('/').slice(2).join('/') || '/';
  return authRoutes.some((route) => `/${pathWithoutLocale}` === route);
}

export default function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  
  // ✅ /landing 경로는 미들웨어 처리 없이 바로 통과
  if (pathname === '/landing' || pathname.startsWith('/landing/')) {
    return handleI18nRouting(req);
  }

  // 토큰 확인 (쿠키 또는 Authorization 헤더에서)
  // 미들웨어는 서버 사이드이므로 localStorage 접근 불가
  // 실제 인증 검증은 클라이언트 사이드에서 처리
  // 여기서는 기본적인 라우팅만 처리

  const locale = pathname.split('/')[1] || 'ko';
  // const isLoggedIn = !!req.auth?.user;

  // const callbackUrl = encodeURIComponent(req.nextUrl.pathname + req.nextUrl.search);

  // // 로그인 필요한 페이지 + 비로그인
  // if (isProtectedRoute(pathname) && !isLoggedIn) {
  //   return NextResponse.redirect(
  //     new URL(`/${locale}/sign-in?callbackUrl=${callbackUrl}`, req.nextUrl.origin)
  //   );
  // }

  // // 로그인 페이지 + 이미 로그인
  // if (isAuthRoute(pathname) && isLoggedIn) {
  //   return NextResponse.redirect(new URL(`/${locale}`, req.nextUrl.origin));
  // }
  
  // subTop data 연결
  const res = handleI18nRouting(req);

  // 레이아웃에서 받을 pathname 추가
  res.headers.set("x-pathname", pathname);

  return res;
}

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};