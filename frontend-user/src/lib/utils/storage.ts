/**
 * localStorage 유틸리티 함수
 * 아이디 저장 및 자동 로그인 설정 관리
 */

const STORAGE_KEYS = {
  SAVED_ID: 'saved_user_id',
  AUTO_LOGIN: 'auto_login_enabled',
} as const;

/**
 * 저장된 아이디 불러오기
 */
export function getSavedId(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(STORAGE_KEYS.SAVED_ID);
  } catch (error) {
    console.error('Failed to get saved ID:', error);
    return null;
  }
}

/**
 * 아이디 저장
 */
export function saveId(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.SAVED_ID, id);
  } catch (error) {
    console.error('Failed to save ID:', error);
  }
}

/**
 * 저장된 아이디 삭제
 */
export function removeSavedId(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEYS.SAVED_ID);
  } catch (error) {
    console.error('Failed to remove saved ID:', error);
  }
}

/**
 * 자동 로그인 설정 확인
 */
export function isAutoLoginEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const value = localStorage.getItem(STORAGE_KEYS.AUTO_LOGIN);
    return value === 'true';
  } catch (error) {
    console.error('Failed to check auto login:', error);
    return false;
  }
}

/**
 * 자동 로그인 설정
 */
export function setAutoLogin(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.AUTO_LOGIN, String(enabled));
  } catch (error) {
    console.error('Failed to set auto login:', error);
  }
}

/**
 * 자동 로그인 설정 제거
 */
export function removeAutoLogin(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEYS.AUTO_LOGIN);
  } catch (error) {
    console.error('Failed to remove auto login:', error);
  }
}
