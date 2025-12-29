import { AppProviders } from '@/app/providers';
import IntlErrorHandlingProvider from '@/provider/intlErrorHandlingProvider';
import { getMessages, getTimeZone } from 'next-intl/server';
import Header from '@/components/header/Header';
import Footer from '@/components/footer/Footer';
import CustomMousePointer from '@/components/cursor/CustomMousePointer';
import dynamic from "next/dynamic";
import AuthModal from '@/app/[locale]/(auth)/components/authModal/authModal';
import ParkingModal from '@/components/modal/parkingModal/parkingModal';
import PrivacyModal from '@/components/modal/privacyModal/privacyModal';
import TermsModal from '@/components/modal/termsModal/TermsModal';
import PatientModal from '@/components/modal/patientModal/PatientModal';
import PaymentModal from '@/components/modal/paymentModal/PaymentModal';
import MainPopup from '@/components/modal/MainPopup/mainPopup';

export const metadata = {
  title: '골드제이의원',
  description: '골드제이의원입니다.',
  openGraph: {
    type: 'website',
    siteName: '골드제이의원',
    title: '골드제이의원',
    description: '프리미엄 피부과 골드제이의원',
    images: [
      {
        url: '/images/common/og-img.jpg',
        width: 1200,
        height: 630,
        alt: '골드제이의원',
      },
    ],
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // 서버 컴포넌트에서 messages 가져오기
  const messages = await getMessages();
  const timeZone = await getTimeZone();

  
  // const Header = dynamic(() => import('@/components/header/Header'), {
  //   ssr: false,
  // });

  return (
    <>
      <IntlErrorHandlingProvider locale={locale} messages={messages} timeZone={timeZone}>
        <AppProviders>
          <Header />
          <main>{children}</main>
          <Footer />
          <MainPopup />
          <AuthModal />
          <ParkingModal />
          <PrivacyModal />
          <TermsModal />
          <PatientModal />
          <PaymentModal />
        </AppProviders>
      </IntlErrorHandlingProvider>
      <CustomMousePointer />
    </>
  );
}
