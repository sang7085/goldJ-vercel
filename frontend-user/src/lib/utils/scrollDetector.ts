/**
 * 스크롤 방향 감지 핸들러
 * @param currentScroll 현재 스크롤 위치
 * @param lastScroll 이전 스크롤 위치 (ref)
 * @param callbacks 콜백 함수들
 */
export function detectScrollDirection(
  currentScroll: number,
  lastScroll: React.MutableRefObject<number>,
  callbacks: {
    onScrollDown: () => void;
    onScrollUp: () => void;
    onScrollTop: () => void;
  }
) {
  if (currentScroll > lastScroll.current) {
    // 스크롤 다운
    callbacks.onScrollDown();
  } else if (currentScroll < lastScroll.current) {
    // 스크롤 업
    callbacks.onScrollUp();
  }

  if (currentScroll === 0) {
    // 최상단
    callbacks.onScrollTop();
  }

  lastScroll.current = currentScroll;
}
