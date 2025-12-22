'use client';

import HtmlLangUpdater from '@/provider/htmlLangUpdater';
import LenisProvider from '@/provider/lenisProvider';
import { MSWBrowserProvider } from '@/provider/mswBrowserProvider';
import RouteChangeHandler from '@/provider/routeChangeHandler';
import ViewportHeightUpdater from '@/provider/viewportHeightUpdater';
import React from 'react';
import { SessionProvider } from 'next-auth/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DeviceInitializer } from '@/provider/DeviceInitializer';
import { Provider as JotaiProvider } from 'jotai';

const queryClient = new QueryClient();

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JotaiProvider>
        {/* 전역 side effects */}
        <HtmlLangUpdater /> {/* HTML lang 업데이트 */}
        <ViewportHeightUpdater /> {/* --vh속성 업데이트 */}
        <RouteChangeHandler /> {/* 라우트 변경 시 동작할 것들 (ex.헤더 닫기 등) */}
        <DeviceInitializer />
        {/* 이외 providers */}
        {/* <MSWBrowserProvider> */}
        <QueryClientProvider client={queryClient}>
          <SessionProvider>
            <LenisProvider>{children}</LenisProvider>
          </SessionProvider>
        </QueryClientProvider>
        {/* </MSWBrowserProvider> */}
      </JotaiProvider>
    </>
  );
}
