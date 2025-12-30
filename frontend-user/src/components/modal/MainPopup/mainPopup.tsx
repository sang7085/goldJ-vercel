'use client';

import { useRef, useEffect, useState } from 'react';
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

import { getPopupList, PopupData } from '@/lib/api/popup';
import { BackendImage } from '@/lib/utils/BackendImage';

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

const POPUP_COOKIE_NAME = 'hideMainPopup';

export default function MainPopupSwiper() {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const [open] = useAtom(mainPopupVisibleAtom);
  const [popupData, setPopupData] = useState<MainPopupItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const setMainPopup = useSetAtom(mainPopupAtom);
  const closeAll = useSetAtom(closeAllUiAtoms);

  useEffect(() => {
    let isMounted = true;

    const fetchPopupData = async () => {
      setIsLoading(true);
      try {
        const response = await getPopupList({
          page: 1,
          itemsPerPage: 50, // 모든 활성 팝업 가져오기
          isAdmin: false, // 사용자용 - 활성화된 팝업만 조회 (날짜 체크 포함)
        });

        if (!isMounted) return;

        if (response.success && response.data?.items) {
          const now = new Date();
          
          // PopupData를 MainPopupItem 형태로 변환
          const mappedItems: MainPopupItem[] = response.data.items
            .filter((item: PopupData) => {
              // PC 이미지가 있는 것만 필터링
              if (!item.imgPc) return false;
              
              // 기간 체크: 진행 중인 팝업만 표시
              // startDate가 있으면 현재 시간보다 이전이거나 같아야 함
              if (item.startDate) {
                const startDate = new Date(item.startDate);
                if (startDate > now) return false;
              }
              
              // endDate가 있으면 현재 시간보다 이후이거나 같아야 함
              if (item.endDate) {
                const endDate = new Date(item.endDate);
                if (endDate < now) return false;
              }
              
              return true;
            })
            .map((item: PopupData) => ({
              id: `popup-${item.seq}`,
              ...(item.title && { title: item.title }),
              ...(item.url && { href: item.url }),
              img: item.imgPc || '/images/common/main-popup01.jpg', // 기본 이미지 fallback
              ...(item.imgMo && { imgMob: item.imgMo }),
              alt: item.title || '팝업',
            }));

          setPopupData(mappedItems);
        } else {
          console.error('팝업 데이터 조회 실패:', response.message);
          setPopupData([]);
        }
      } catch (error) {
        console.error('팝업 데이터 조회 오류:', error);
        if (isMounted) {
          setPopupData([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchPopupData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleHideToday = () => {
    const maxAge = 60 * 60 * 24; // 24시간
    document.cookie = `${POPUP_COOKIE_NAME}=true; max-age=${maxAge}; path=/`;
    setMainPopup(false);
  };

  if (!open || isLoading || popupData.length === 0) return null;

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
        {popupData.map((item) => {
          const content = (
            <div className="slide-inner">
              <BackendImage
                className="only-pc"
                src={item.img}
                alt={item.alt ?? ''}
                width={1440}
                height={600}
                priority
                quality={90}
              />
              {/* <Image
                className="only-mob"
                src={item.imgMob ?? item.img}
                alt={item.alt ?? ''}
                width={750}
                height={900}
                priority
                quality={90}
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
