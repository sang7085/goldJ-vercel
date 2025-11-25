'use client';

import { useDeviceSetup } from '@/hooks/useDevice';

/**
 * 디바이스 감지 초기화 전용 클라이언트 컴포넌트
 */
export function DeviceInitializer() {
  useDeviceSetup();
  return null; // 아무것도 렌더링하지 않음
}
