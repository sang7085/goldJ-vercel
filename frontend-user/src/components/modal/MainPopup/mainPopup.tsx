'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';

import { useAtom, useSetAtom } from 'jotai';
import {
  mainPopupAtom,
  mainPopupVisibleAtom,
  closeAllUiAtoms,
} from '@/stores/uiAtoms';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

type MainPopupItem = {
  id: string;
  title?: string;
  href?: string;
  img: string;
  imgMob?: string;
  alt?: string;
};

const mainPopupData: MainPopupItem[] = [
  {
    id: 'popup-1',
    title: '메인 팝업 1',
    href: '#',
    img: '/images/common/main-popup01.jpg',
    // imgMob: '/images/popup/main-popup-01-mob.jpg',
    alt: '메인 팝업 1',
  },
  {
    id: 'popup-2',
    title: '메인 팝업 2',
    href: '#',
    img: '/images/common/main-popup01.jpg',
    // imgMob: '/images/popup/main-popup-02-mob.jpg',
    alt: '메인 팝업 2',
  },
  {
    id: 'popup-3',
    title: '메인 팝업 3',
    href: '#',
    img: '/images/common/main-popup01.jpg',
    // imgMob: '/images/popup/main-popup-03-mob.jpg',
    alt: '메인 팝업 3',
  },
];

const POPUP_COOKIE_NAME = 'hideMainPopup';

export default function MainPopupSwiper() {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  // ⭐ open 판단은 쿠키 포함 atom
  const [open] = useAtom(mainPopupVisibleAtom);

  // ⭐ 닫기 / 상태 변경은 기존 atom 사용
  const setMainPopup = useSetAtom(mainPopupAtom);
  const closeAll = useSetAtom(closeAllUiAtoms);

  // ⭐ 오늘 하루 보지 않기 (쿠키 24시간)
  const handleHideToday = () => {
    const maxAge = 60 * 60 * 24; // 24시간
    document.cookie = `${POPUP_COOKIE_NAME}=true; max-age=${maxAge}; path=/`;
    setMainPopup(false);
  };

  if (!open) return null;

  return (
    <div className="main-popup">
      <Swiper
        className="main-popup-swiper"
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        slidesPerView={1}
        loop
        effect="fade"
        speed={600}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          el: '.main-popup .swiper-pagination',
          type: 'fraction',
        }}
        navigation={{
          prevEl: '.main-popup .swiper-btn.prev',
          nextEl: '.main-popup .swiper-btn.next',
        }}
      >
        {mainPopupData.map((item) => {
          const content = (
            <div className="slide-inner">
              <Image
                className="only-pc"
                src={item.img}
                alt={item.alt ?? ''}
                width={1440}
                height={600}
                priority
              />
              {/* <Image
                className="only-mob"
                src={item.imgMob ?? item.img}
                alt={item.alt ?? ''}
                width={750}
                height={900}
                priority
              /> */}
              {/* {item.title ? <div className="sr-only">{item.title}</div> : null} */}
            </div>
          );

          return (
            <SwiperSlide key={item.id} className="main-popup-slide">
              {item.href ? (
                <Link
                  href={item.href}
                  className="slide-link"
                  aria-label={item.title ?? 'main popup'}
                >
                  {content}
                </Link>
              ) : (
                content
              )}
            </SwiperSlide>
          );
        })}

        <div className="swiper-controls">
          <button ref={prevRef} type="button" className="swiper-btn prev" aria-label="prev" />
          <button ref={nextRef} type="button" className="swiper-btn next" aria-label="next" />
          <div className="swiper-pagination" />
        </div>

        <div className="remote-btn">
          <button
            type="button"
            className="day-close"
            onClick={handleHideToday}
          >
            오늘 하루 보지 않기
          </button>

          <button
            type="button"
            className="popup-close"
            onClick={closeAll}
          >
            닫기
          </button>
        </div>
      </Swiper>
    </div>
  );
}
