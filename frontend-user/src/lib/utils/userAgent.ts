// UUID 생성을 위한 간단한 유틸 (crypto API 지원 안 하는 구형 브라우저 대비)
const generateUUID = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export interface UserAgentData {
  referrer: string;
  homepage: string;
  device: string;
  browser: string;
  os: string;
  date: Date;      // Prisma DateTime 대응
  time: Date;      // Prisma DateTime 대응
  uniqueId: string;
}

export const getUserAgentInfo = (): UserAgentData | null => {
  // SSR(서버 사이드 렌더링) 중일 때는 빈 값 반환 (window 객체 없음)
  if (typeof window === 'undefined') {
    return null;
  }

  const ua = window.navigator.userAgent;
  let device = 'PC';
  let os = 'Unknown OS';
  let browser = 'Unknown Browser';

  // 모바일/PC 체크
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  device = isMobile ? 'Mobile' : 'PC';

  // OS 체크
  if (ua.indexOf('Win') !== -1) os = 'Windows';
  else if (ua.indexOf('Mac') !== -1) os = 'Mac/iOS';
  else if (ua.indexOf('X11') !== -1) os = 'UNIX';
  else if (ua.indexOf('Linux') !== -1) os = 'Linux';
  else if (ua.indexOf('Android') !== -1) os = 'Android';
  else if (ua.indexOf('like Mac') !== -1) os = 'iOS';

  // 브라우저 체크
  if (ua.indexOf('Chrome') !== -1) browser = 'Chrome';
  else if (ua.indexOf('Safari') !== -1) browser = 'Safari';
  else if (ua.indexOf('Firefox') !== -1) browser = 'Firefox';
  else if (ua.indexOf('Edge') !== -1) browser = 'Edge';
  else if (ua.indexOf('MSIE') !== -1 || ua.indexOf('Trident/') !== -1) browser = 'IE';
  // Chrome에는 Safari라는 단어도 포함되어 있어서 후처리
  if (browser === 'Safari' && ua.indexOf('Chrome') !== -1) browser = 'Chrome';

  // Unique ID 생성 및 관리 (LocalStorage 사용)
  // 브라우저에 저장된 ID가 있으면 쓰고, 없으면 새로 만들어서 저장
  let uniqueId = localStorage.getItem('visitor_uid');
  if (!uniqueId) {
    uniqueId = generateUUID();
    localStorage.setItem('visitor_uid', uniqueId);
  }

  // 시간 처리
  const now = new Date();

  // 레퍼러 (이전 페이지)
  const referrer = document.referrer || '';

  return {
    referrer,
    homepage: window.location.href, // 현재 방문한 페이지 전체 주소
    device,
    browser, // 파싱된 브라우저 이름
    os, // 파싱된 OS 이름       
    date: now,
    time: now,
    uniqueId,
  };
};