import localFont from 'next/font/local';
import { Nanum_Myeongjo, Fahkwang} from 'next/font/google';

// pretendard
export const pretendard = localFont({
  src: [
    {
      path: '../../public/fonts/Pretendard/woff2/Pretendard-Thin.woff2',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/woff2/Pretendard-ExtraLight.woff2',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/woff2/Pretendard-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/woff2/Pretendard-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/woff2/Pretendard-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/woff2/Pretendard-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/woff2/Pretendard-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/woff2/Pretendard-ExtraBold.woff2',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/woff2/Pretendard-Black.woff2',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-pretendard',
  display: 'swap',
  fallback: ['system-ui', 'arial'],
});

export const bricolageGrotesque = localFont({
  src: [
    {
      path: '../../public/fonts/BricolageGrotesque/BricolageGrotesque-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/BricolageGrotesque/BricolageGrotesque-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/BricolageGrotesque/BricolageGrotesque-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/BricolageGrotesque/BricolageGrotesque-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/BricolageGrotesque/BricolageGrotesque-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-bricolageGrotesque',
  display: 'swap',
  fallback: ['system-ui', 'arial'],
});

export const yleeMHIM = localFont({
  src: '../../public/fonts/YleeMHIM/woff2/YleeMHIM.woff2',
  variable: '--font-yleeMHIM',
  display: 'swap',
  fallback: ['system-ui', 'arial'],
});

// nanum myeongjo
export const nanumMyeongjo = Nanum_Myeongjo({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-nanumMyeongjo',
  display: 'swap',
  fallback: ['system-ui', 'arial'],
});

// fahkwang
export const fahkwang = Fahkwang({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-fahkwang',
  display: 'swap',
  fallback: ['system-ui', 'arial'],
});
