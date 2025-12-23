import { fahkwang, nanumMyeongjo, pretendard, yleeMHIM } from './font';
import { headers } from 'next/headers';
import { defaultLocale } from '@/lib/i18n/settings';
import AnalyticsTracker from '@/components/common/AnalyticsTracker';
import ConsoleLogo from '@/components/common/ConsoleLogo';

import '@/styles/globals.css';
import '@/styles/global.scss';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const locale = headersList.get('x-locale') || defaultLocale;
  const pathname = headersList.get('x-pathname') || '';
  const isLandingPage = pathname.startsWith('/landing');

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <meta name="secret" content="https://wacuskorea.com" />
      </head>
      <body
        className={`${pretendard.variable} ${yleeMHIM.variable} ${nanumMyeongjo.variable} ${fahkwang.variable} `}
      >
        {!isLandingPage && (
          <>
            <ConsoleLogo />
          </>
        )}
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
