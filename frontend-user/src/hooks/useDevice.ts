'use client';

import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { deviceAtom } from '@/stores/uiAtoms';
import { getDeviceType } from '@/lib/utils/deviceDetector';

export function useDeviceSetup() {
  const [device, setDevice] = useAtom(deviceAtom);

  useEffect(() => {
    let resizeTimeout: NodeJS.Timeout | undefined;

    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const newDevice = getDeviceType();
        if (newDevice !== device) {
          setDevice(newDevice);
          console.log(`📱 디바이스 전환: ${newDevice}`);
        }
      }, 300);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
    };
  }, [device, setDevice]);
}

export function useDevice() {
  const [device] = useAtom(deviceAtom);
  return device;
}
