import createMiddleware from 'next-intl/middleware';
import { routing } from './lib/i18n/routing';
import { auth } from './auth';
import { NextResponse } from 'next/server';

// 로그인이 필요한 페이지 목록
const protectedRoutes = ['/community/review/[id]'];
// const protectedRoutes = [''];

// 로그인하면 접근 불가능한 페이지 목록
const authRoutes = ['/sign-in', '/sign-up'];

const handleI18nRouting = createMiddleware(routing);

// 라우트 매칭 함수
function isProtectedRoute(pathname: string): boolean {
  // locale 제거 (/en/dashboard → /dashboard)
  const pathWithoutLocale = pathname.split('/').slice(2).join('/') || '/';

  return protectedRoutes.some((route) => {
    // 빈 문자열이나 공백만 있는 경우 무시
    if (!route || route.trim() === '') return false;

    // 정확한 매칭
    if (`/${pathWithoutLocale}` === route) return true;

    // 와일드카드 매칭
    const pattern = route.replace(/\[id\]/g, '[^/]+').replace(/\//g, '\\/');
    const regex = new RegExp(`^${pattern}(/.*)?$`);

    return regex.test(`/${pathWithoutLocale}`);
  });
}

// 인증 페이지인지 체크
function isAuthRoute(pathname: string): boolean {
  const pathWithoutLocale = pathname.split('/').slice(2).join('/') || '/';
  return authRoutes.some((route) => `/${pathWithoutLocale}` === route);
}

export default auth((req: any) => {
  const pathname = req.nextUrl.pathname;
  const locale = pathname.split('/')[1] || 'ko';
  const isLoggedIn = !!req.auth?.user;

  const callbackUrl = encodeURIComponent(req.nextUrl.pathname + req.nextUrl.search);

  // 로그인이 필요한 페이지인데 로그인 안 되어 있으면 → 로그인 페이지로
  if (isProtectedRoute(pathname) && !isLoggedIn) {
    return NextResponse.redirect(
      new URL(`/${locale}/sign-in?callbackUrl=${callbackUrl}`, req.nextUrl.origin)
    );
  }

  // 로그인 페이지인데 이미 로그인되어 있으면 → 메인 페이지으로
  if (isAuthRoute(pathname) && isLoggedIn) {
    return NextResponse.redirect(new URL(`/${locale}`, req.nextUrl.origin));
  }

  return handleI18nRouting(req);
});

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
