import { getDeviceType } from '@/lib/utils/deviceDetector';
import { atom } from 'jotai';

export const isHeaderOpenAtom = atom(false);
export const isIntroFinishedAtom = atom(false);

export const isAnyModalOpenAtom = atom((get) => {
  return (
    get(authModalAtom) ||
    get(parkingModalAtom) ||
    get(privacyModalAtom) ||
    get(termsModalAtom) ||
    get(patientModalAtom) ||
    get(paymentModalAtom) ||
    get(mainPopupAtom) 
  );
});

export const deviceAtom = atom<'pc' | 'tablet' | 'mobile'>(getDeviceType());

export const toastAtom = atom<{
  message: string;
  type: 'success' | 'error';
} | null>(null);

// mainPopup
export const mainPopupAtom = atom(false);

// mainPopup 쿠키관리
const POPUP_COOKIE_NAME = 'hideMainPopup';
export const mainPopupVisibleAtom = atom((get) => {
  if (typeof document === 'undefined') return false;

  const hasCookie = document.cookie
    .split('; ')
    .some((c) => c.startsWith(`${POPUP_COOKIE_NAME}=`));

  return get(mainPopupAtom) && !hasCookie;
});

// Auth (로그인 / 회원가입)
export const authModalAtom = atom(false);

// Parking (주차)
export const parkingModalAtom = atom(false);

// 개인정보방침
export const privacyModalAtom = atom(false);

// 이용약관
export const termsModalAtom = atom(false);

// 환자의권리와의무
export const patientModalAtom = atom(false);

// 환자의권리와의무
export const paymentModalAtom = atom(false);

export const closeAllUiAtoms = atom(null, (get, set) => {
  set(isHeaderOpenAtom, false);
  set(authModalAtom, false);
  set(parkingModalAtom, false);
  set(privacyModalAtom, false);
  set(termsModalAtom, false);
  set(patientModalAtom, false);
  set(paymentModalAtom, false);
  set(mainPopupAtom, false);
});
