import { API_URL } from './config';

const DEFAULT_SETTING = {
  title: '골드제이의원',
  description: '',
  logo: '',
  keywords: '골드제이의원, 골드제이의원, 골드제이의원, 골드제이의원',
  addr: '서울 강남구 테헤란로 332 (역삼동, HJ타워) 5층',
  hp: '',
  fax: '',
  sanum: '821-23-01332',
  representative: '이현주',
  copyright: 'Copyright@2022 by GOLD J SKIN DESIGN CLINIC. All Rights reserved.',
};

export async function getSetting() {
  try {
    // API_URL이 없으면 기본값 반환
    if (!API_URL) {
      console.warn('API not set');
      return DEFAULT_SETTING;
    }

    const result = await fetch(`${API_URL}/setting`, {
      cache: 'no-store',
      // next:{
      // revalidate: 3600,
      // tags: ['setting'],
      // }
    });

    if (!result.ok) {
      throw new Error(`Failed to fetch setting: ${result.status}`);
    }

    const data = await result.json();
    return data.data || DEFAULT_SETTING;
  } catch (error) {
    console.error(error);
    // throw error;

    return DEFAULT_SETTING;
  }
}
