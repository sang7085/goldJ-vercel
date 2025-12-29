import { getDeviceType } from '@/lib/utils/deviceDetector';
import { atom } from 'jotai';

// header / intro
export const isHeaderOpenAtom = atom(false);
export const isIntroFinishedAtom = atom(false);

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

// Auth / Modals
export const authModalAtom = atom(false);
export const parkingModalAtom = atom(false);
export const privacyModalAtom = atom(false);
export const termsModalAtom = atom(false);
export const patientModalAtom = atom(false);
export const paymentModalAtom = atom(false);

// ⭐ 스크롤 락 기준 atom (정답)
export const isAnyModalOpenAtom = atom((get) => {
  return (
    get(mainPopupVisibleAtom) ||
    get(authModalAtom) ||
    get(parkingModalAtom) ||
    get(privacyModalAtom) ||
    get(termsModalAtom) ||
    get(patientModalAtom) ||
    get(paymentModalAtom)
  );
});

// device
export const deviceAtom = atom<'pc' | 'tablet' | 'mobile'>(getDeviceType());

// toast
export const toastAtom = atom<{
  message: string;
  type: 'success' | 'error';
} | null>(null);

// 전체 닫기
export const closeAllUiAtoms = atom(null, (_get, set) => {
  set(isHeaderOpenAtom, false);
  set(authModalAtom, false);
  set(parkingModalAtom, false);
  set(privacyModalAtom, false);
  set(termsModalAtom, false);
  set(patientModalAtom, false);
  set(paymentModalAtom, false);
  set(mainPopupAtom, false);
});
