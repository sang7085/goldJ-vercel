import { fahkwang, nanumMyeongjo, pretendard, yleeMHIM } from './font';
import { headers } from 'next/headers';
import { defaultLocale } from '@/lib/i18n/settings';

import '@/styles/globals.css';
import '@/styles/global.scss';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const locale = headersList.get('x-locale') || defaultLocale;

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${pretendard.variable} ${yleeMHIM.variable} ${nanumMyeongjo.variable} ${fahkwang.variable} `}
      >
        {children}
      </body>
    </html>
  );
}
