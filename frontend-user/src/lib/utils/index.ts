// tailwind 관련 유틸
export { cn } from './cn';

// 로컬 스토리지 관련 유틸 (아이디 저장 및 자동 로그인 설정 관리)
export {
  getSavedId,
  saveId,
  removeSavedId,
  isAutoLoginEnabled,
  setAutoLogin,
  removeAutoLogin,
} from './storage';
