import { getDeviceType } from '@/lib/utils/deviceDetector';
import { atom } from 'jotai';

export const isHeaderOpenAtom = atom(false);
export const isModalOpenAtom = atom(false);
export const isIntroFinishedAtom = atom(false);

export const closeAllUiAtoms = atom(null, (get, set) => {
  set(isHeaderOpenAtom, false);
  set(isModalOpenAtom, false);
});

export const deviceAtom = atom<'pc' | 'tablet' | 'mobile'>(getDeviceType());

export const toastAtom = atom<{ message: string; type: 'success' | 'error' } | null>(null);

// 모달 타입으로 구분
export type ModalType =
  | 'parking'
  | 'confirm'
  | 'auth'
  | null;

export const modalAtom = atom<ModalType>(null);