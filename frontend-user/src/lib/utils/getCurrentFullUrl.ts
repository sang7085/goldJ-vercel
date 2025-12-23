/**
 * 현재 전체 URL을 가져오는 함수
 * 클라이언트 사이드에서만 사용 가능
 */
export function getCurrentFullUrl(): string {
  if (typeof window === 'undefined') {
    // 서버 사이드에서는 빈 문자열 반환
    return '';
  }

  // window.location을 사용하여 전체 URL 구성
  const location = window.location;
  
  // 프로토콜
  const protocol = location.protocol;
  
  // 호스트 (호스트명 + 포트)
  const host = location.host;
  
  // 경로 + 쿼리 스트링
  const pathname = location.pathname;
  const search = location.search;
  const hash = location.hash;
  
  // 전체 URL 조합
  const fullUrl = `${protocol}//${host}${pathname}${search}${hash}`;
  
  return fullUrl;
}

