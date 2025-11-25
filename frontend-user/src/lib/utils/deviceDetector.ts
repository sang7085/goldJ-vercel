/**
 * 현재 뷰포트 크기에 따른 디바이스 타입 반환
 */
export function getDeviceType(): 'pc' | 'tablet' | 'mobile' {
  if (typeof window === 'undefined') return 'pc';

  const w = window.innerWidth;
  if (w <= 767) return 'mobile';
  if (w <= 1023) return 'tablet';
  return 'pc';
}
