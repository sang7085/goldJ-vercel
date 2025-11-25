'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useSetAtom } from 'jotai';
import { closeAllUiAtoms } from '@/stores/uiAtoms';

export default function RouteChangeHandler() {
  const pathname = usePathname();
  const closeAllUI = useSetAtom(closeAllUiAtoms);

  useEffect(() => {
    closeAllUI();
  }, [pathname, closeAllUI]);

  return null;
}
