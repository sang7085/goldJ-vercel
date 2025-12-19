// 공통 API 설정: 실행 환경에 따라 올바른 API 기본 URL 선택

// 코드가 서버에서 실행 중인지 확인 (window 객체가 없으면 서버)
const IS_SERVER = typeof window === 'undefined';

// 개발 환경 확인
const IS_DEVELOPMENT = process.env.NODE_ENV === 'development';

// 실행 환경에 따라 올바른 API 주소 선택
// - 서버: 내부 네트워크 주소 사용 (없으면 백엔드 기본값으로 폴백)
// - 클라이언트: 공개 주소가 없으면 동일 도메인 `/api` 로 폴백 (CORS/loopback 차단 회피)
export const API_URL = IS_SERVER
  ? (IS_DEVELOPMENT
      ? process.env.NEXT_PUBLIC_API_URL || process.env.INTERNAL_API_URL
      : process.env.INTERNAL_API_URL || 'http://backend:4000/api')
  : process.env.NEXT_PUBLIC_API_URL || '/api';

// JSON 요청에 공통으로 사용할 헤더
export const DEFAULT_JSON_HEADERS: HeadersInit = {
  'Content-Type': 'application/json',
};