'use client';

import { useEffect, useState } from 'react';

export function MSWBrowserProvider({ children }: { children: React.ReactNode }) {
  const [mswReady, setMswReady] = useState(false);

  useEffect(() => {
    const initMSW = async () => {
      // if (process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_USE_MSW === 'true') {
      if (process.env.NEXT_PUBLIC_USE_MSW === 'true') {
        try {
          // const { worker } = await import('@/mocks/browser');
          // await worker.start({
          //   onUnhandledRequest: 'bypass', // 모킹 안 된 요청은 그냥 통과
          // });

          console.log('🟢 MSW started');
        } catch (error) {
          console.error('❌ MSW failed to start:', error);
        }

        setMswReady(true);
      } else {
        setMswReady(true);
      }
    };

    initMSW();
  }, []);

  if (!mswReady) {
    return null; // 또는 로딩 스피너
  }

  return <>{children}</>;
}
