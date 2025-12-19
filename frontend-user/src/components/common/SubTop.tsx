'use client';

import './SubTop.scss';
import { usePathname } from 'next/navigation';
import { getSubTopData } from '@/lib/utils/getSubTopData';
import { getSubTopButton, type SubTopItem } from '@/lib/utils/getSubTopButton';
import { useDevice } from '@/hooks/useDevice';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import Link from 'next/link';

export default function SubTop() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations('common');

  const data = getSubTopData(pathname);
  const list: SubTopItem[] = getSubTopButton(pathname);
  // const isDevice = useDevice();

  // const bgImage = isDevice === 'mobile' ? data?.imgMob : data?.img;

  // locale 제거
  const cleanPath = pathname.replace(/^\/[a-z]{2}\//, '/');

  // active item 찾기
  const activeItem = list.find((item) => {
    const cleanItemUrl = item.url.startsWith('/') ? item.url : `/${item.url}`;
    return cleanItemUrl === cleanPath;
  });

  const toggleBtn = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className={`sub-top ${data?.size} bg-${data?.bgKey}`}>
      <div className={`content ${data?.center ? 'center' : ''}`}>
        {/* title */}
        <div className={`tit-wrap ${data?.white ? 'white' : ''}`}>
          <div className="tit">{data?.title}</div>
          <div className="sub-tit">{data?.subTitle}</div>

          <div className="txt">
            {data?.desc?.split('\n').map((line: string, i: number) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>

        <div className="btn-wrap">
          {/* Active Button */}
          <button
            className={`active-list ${isOpen ? 'active' : ''}`}
            onClick={toggleBtn}
          >
            {activeItem ? (
              activeItem.id === activeItem.menuId
                // ✅ column / promotion
                ? t(`Header.menu.${activeItem.menuId}.title`)
                : activeItem.depth2Id
                  // ✅ depth3
                  ? t(
                      `Header.menu.${activeItem.menuId}.${activeItem.depth2Id}.${activeItem.id}`
                    )
                  // ✅ depth2
                  : t(
                      `Header.menu.${activeItem.menuId}.${activeItem.id}`
                    )
            ) : (
              // ✅ 🔥 최후의 보루 (menu 자체가 없는 페이지)
              data?.subTitle ?? data?.title ?? ''
            )}
          </button>

          {/* Dropdown */}
          <div className={`list-wrap ${isOpen ? 'active' : ''}`}>
            {list.map((item) => (
              <Link
                key={item.url}
                href={item.url}
                className="btn-item"
                onClick={() => setIsOpen(false)}
              >
                {item.id === item.menuId
                  // ✅ column / promotion
                  ? t(`Header.menu.${item.menuId}.title`)
                  : item.depth2Id
                    // ✅ depth3
                    ? t(
                        `Header.menu.${item.menuId}.${item.depth2Id}.${item.id}`
                      )
                    // ✅ depth2
                    : t(
                        `Header.menu.${item.menuId}.${item.id}`
                      )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
