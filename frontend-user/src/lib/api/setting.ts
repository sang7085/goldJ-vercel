import { API_URL } from './config';

const DEFAULT_SETTING = {
  title: '골드제이의원',
  description: '',
  logo: '',
  keywords: '골드제이의원, 골드제이의원, 골드제이의원, 골드제이의원',
  addr: '서울 강남구 테헤란로 332 (역삼동, HJ타워) 5층',
  hp: '02-576-0022',
  fax: '02-6959-1310',
  sanum: '196-99-01134 ',
  representative: '윤삼영',
  copyright: 'ⓒ 2025 첫눈애안과의원',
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
