import LenisProvider from '@/provider/lenisProvider';
import { fahkwang, nanumMyeongjo, pretendard, yleeMHIM } from './fonts';
import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${pretendard.variable} ${nanumMyeongjo.variable} ${fahkwang.variable} ${yleeMHIM.variable}`}
      >
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
