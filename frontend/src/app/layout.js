import LenisProvider from '@/provider/lenisProvider';
import ViewportHeightUpdater from '@/provider/viewportHeightUpdater';
// import FixedVhSetter from '@/provider/fixedVhSetter';
import { fahkwang, nanumMyeongjo, pretendard, yleeMHIM } from './fonts';
import '../styles/main.scss';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <head>
        <script
            type="module"
            src="https://unpkg.com/@splinetool/viewer@1.3.9/build/spline-viewer.js"
          ></script>
      </head> */}
      <body
        className={`${pretendard.variable} ${nanumMyeongjo.variable} ${fahkwang.variable} ${yleeMHIM.variable}`}
      >
        {/* {children} */}
        <LenisProvider>{children}</LenisProvider>
        <ViewportHeightUpdater />/
        {/* <FixedVhSetter /> */}
      </body>
    </html>
  );
}
