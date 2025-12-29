'use client';
import './clinicMap.scss';
import { use, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';
import Image from 'next/image';
import { useDevice } from '@/hooks/useDevice';

export default function ClinicMap({}) {
  const sectionRef = useRef();
  const pathRefs = useRef([]);
  const paginationRef = useRef([]);
  const swiperRef = useRef([]);
  const swiperPrevRef = useRef([]);
  const swiperNextRef = useRef([]);
  const [isBlur, setIsBlur] = useState(false);
  const [isActive, setIsActive] = useState(0);
  const [isBgStatus, setIsBgStatus] = useState(false);
  const isDevice = useDevice();

  const slideDelay = 2500; // 클리닉 맵 스와이퍼 다음 슬라이드로 넘어가는 모션 안보이게
  const tabRefs = useRef([]); // 모바일 탭 Ref
  const tabWrapRef = useRef(null);   // 가로 스크롤 컨테이너

  const pathTxtData = [
    {
      img: '/images/icons/icon-diamond-num1.svg',
      bgImg: '/images/common/img-clinic-bg-tablet.png',
      tit: 'Gold Hyun Joo',
      txt: (
        <>
          골드제이는 빛나는 피부를 위해 이현주 원장님이 <br className="pc-only" />
          직접 진단하고 노하우 기반의 맞춤 솔루션을 제공합니다.
        </>
      ),
    },
    {
      img: '/images/icons/icon-diamond-num2.svg',
      bgImg: '/images/common/img-clinic-bg.png',
      tit: 'Give Joy',
      txt: (
        <>
          골드제이는 피부 변화를 통해 고객이 스스로를 사랑하고, <br className="pc-only" />
          행복한 삶을 누릴 수 있도록 돕습니다.
        </>
      ),
    },

    {
      img: '/images/icons/icon-diamond-num3.svg',
      bgImg: '/images/common/img-clinic-bg-reverse.png',
      tit: 'Gift Justly',
      txt: (
        <>
          당신의 피부와 삶이 함께 빛나도록, <br className="pc-only" />
          골드제이는 아름다움의 진심을 선물합니다.
        </>
      ),
    },
    {
      img: '/images/icons/icon-diamond-num4.svg',
      bgImg: '/images/common/img-clinic-bg-reverse.png',
      tit: 'Gold J Clinic',
      txt: (
        <>
          프리미엄 감각이 담긴 프라이빗 공간에서
          <br className="pc-only" />
          편안하고 안심할 수 있는 치료 환경을 제공합니다.
        </>
      ),
    },
  ];

  const mapData = [
    {
      id: '1',
      tabTit: 'Lobby',
      items: [
        {
          img: '/images/common/img-clinic-map1-01.webp',
          mobImg: '/images/common/img-clinic-map-mob1-01.webp',
        },
        {
          img: '/images/common/img-clinic-map1-02.webp',
          mobImg: '/images/common/img-clinic-map-mob1-02.webp',
        },
        {
          img: '/images/common/img-clinic-map1-03.webp',
          mobImg: '/images/common/img-clinic-map-mob1-03.webp',
        },
        {
          img: '/images/common/img-clinic-map1-04.webp',
          mobImg: '/images/common/img-clinic-map-mob1-04.webp',
        },
      ],
    },
    {
      id: '2',
      tabTit: 'Private Lounge',
      items: [
        {
          img: '/images/common/img-clinic-map2-01.webp',
          mobImg: '/images/common/img-clinic-map-mob2-01.webp',
        },
        {
          img: '/images/common/img-clinic-map2-02.webp',
          mobImg: '/images/common/img-clinic-map-mob2-02.webp',
        },
        {
          img: '/images/common/img-clinic-map2-03.webp',
          mobImg: '/images/common/img-clinic-map-mob2-03.webp',
        },
      ],
    },
    {
      id: '3',
      tabTit: 'Photo Room',
      items: [
        {
          img: '/images/common/img-clinic-map3-01.webp',
          mobImg: '/images/common/img-clinic-map-mob3-01.webp',
        },
      ],
    },
    {
      id: '4',
      tabTit: 'VIP Room',
      items: [
        {
          img: '/images/common/img-clinic-map4-01.webp',
          mobImg: '/images/common/img-clinic-map-mob4-01.webp',
        },
        {
          img: '/images/common/img-clinic-map4-02.webp',
          mobImg: '/images/common/img-clinic-map-mob4-02.webp',
        },
      ],
    },
    {
      id: '5',
      tabTit: 'Treatment Room',
      items: [
        {
          img: '/images/common/img-clinic-map5-01.webp',
          mobImg: '/images/common/img-clinic-map-mob5-01.webp',
        },
        {
          img: '/images/common/img-clinic-map5-02.webp',
          mobImg: '/images/common/img-clinic-map-mob5-02.webp',
        },
      ],
    },
  ];

  // clinic map 진입 시 로직
  useEffect(() => {
    gsap.to(pathRefs.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate(self) {
          if (self.progress >= 0.3) {
            setIsBlur(true);
            setIsBgStatus(true);

            const first = swiperRef.current[0];
            first?.slideTo(0, 0);
            first?.autoplay?.start();
          } else {
            setIsBlur(false);
            setIsBgStatus(false);

            swiperRef.current.forEach((swiper) => swiper?.autoplay?.stop());
          }
        },
      },
    });
  }, []);

  // slide 1개짜리 예외 처리 로직
  useEffect(() => {
    const swiper = swiperRef.current[isActive];
    if (!swiper) return;
  
    const slideCount = swiper.slides?.length || 0;
  
    if (slideCount === 1) {
      const timer = setTimeout(() => {
        const nextIndex =
          isActive === mapData.length - 1 ? 0 : isActive + 1;
  
        setIsActive(nextIndex);
      }, slideDelay);
  
      return () => clearTimeout(timer);
    }
  }, [isActive]);
  
  // swiper 제어 로직
  useEffect(() => {
    swiperRef.current.forEach((swiper, idx) => {
      if (!swiper) return;
  
      if (idx === isActive) {
        swiper.slideTo(0, 0);
        swiper.autoplay?.start();
      } else {
        swiper.autoplay?.stop();
      }
    });
  }, [isActive]);
  
  // 탭 누를 때 active 요소 중앙에 오도록 거리계산
  useEffect(() => {
    const container = tabWrapRef.current;
    const activeTab = tabRefs.current[isActive];
    if (!container || !activeTab) return;
  
    const containerRect = container.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
  
    const offset =
      tabRect.left -
      containerRect.left -
      (containerRect.width / 2 - tabRect.width / 2);
  
    container.scrollTo({
      left: container.scrollLeft + offset,
      behavior: 'smooth',
    });
  }, [isActive]);

  return (
    <>
      <section className="clinic-sec" ref={sectionRef}>
        <div className="clinic-wrap">
          <div className={`bg-wrap ${isBgStatus ? 'active' : ''}`}>
            {pathTxtData.map((item, i) => (
              <div
                className={`bg-list ${isBlur ? 'active' : ''}`}
                key={i}
                ref={(el) => {
                  pathRefs.current[i] = el;
                }}
              >
                <div className="img-box">
                  <Image src={item.img} alt="" fill quality={90} />
                </div>
                <div className="tit">{item.tit}</div>
                <p className="txt">{item.txt}</p>
              </div>
            ))}
          </div>
          <div className={`clinic-view-con ${isBlur ? 'active' : ''}`}>
            <div className="clinic-view-wrap">
              <ul className="view-tabs">
                <div className="tab-wrap" ref={tabWrapRef}>
                  {mapData.map((tabs, i) => (
                    <li className={`tab-list ${isActive === i ? 'active' : ''}`} key={i} ref={(el) => (tabRefs.current[i] = el)}>
                      <button className="tab-pc" onClick={() => setIsActive(i)}>
                        {tabs.id}
                      </button>
                      <button className="tab-mob" onClick={() => setIsActive(i)}>
                        {tabs.tabTit}
                      </button>
                    </li>
                  ))}
                </div>
              </ul>
              <div className={`view-tit only-pc`}>
                {mapData.map((tits, i) => (
                  <div className={`tit ${isActive === i ? 'active' : ''}`} key={i}>
                    {tits.tabTit}
                  </div>
                ))}
              </div>
              <div className="view-con">
                {mapData.map((maps, i) => (
                  <div className={`view-list ${isActive === i ? 'active' : ''}`} key={i}>
                    <Swiper
                      key={i}
                      modules={[Autoplay, Pagination]}
                      slidesPerView="auto"
                      allowTouchMove={true}
                      loop={false}
                      autoplay={false}
                      pagination={
                        isDevice === 'pc'
                          ? { el: paginationRef.current[i], clickable: true }
                          : false
                      }
                      onSwiper={(swiper) => {
                        swiperRef.current[i] = swiper;
                        swiper.autoplay?.stop();
                      
                        if (isDevice !== 'pc') return;
                      
                        requestAnimationFrame(() => {
                          // swiper 자체 방어
                          if (!swiper || swiper.destroyed) return;
                        
                          // params 방어
                          if (!swiper.params) return;
                        
                          const pag = paginationRef.current[i];
                          if (!pag) return;
                        
                          // pagination 객체 보장
                          if (!swiper.params.pagination) {
                            swiper.params.pagination = {};
                          }
                        
                          swiper.params.pagination.el = pag;
                          swiper.params.pagination.clickable = true;
                        
                          // pagination 모듈이 존재할 때만
                          if (swiper.pagination) {
                            swiper.pagination.destroy();
                            swiper.pagination.init();
                            swiper.pagination.render();
                            swiper.pagination.update();
                          }
                        });
                      }}

                      onSlideChange={(swiper) => {
                        if (i !== isActive) return;
                        if (!swiper.isEnd) return;
                      
                        setTimeout(() => {
                          const nextIndex =
                            isActive === mapData.length - 1 ? 0 : isActive + 1;
                      
                          setIsActive(nextIndex);
                        }, slideDelay);
                      }}
                    >
                      {maps.items.map((items, i) => (
                        <SwiperSlide key={i}>
                          {/* {items.mobImg} */}
                          <Image className="only-pc" src={items.img} alt="" fill quality={90} />
                          <Image className="only-mob" src={items.mobImg} alt="" fill quality={90} />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                    {/* <button className="clinic-prev" aria-label="이전 슬라이드" ref={(el) => (swiperPrevRef.current[i] = el)}></button>
                        <button className="clinic-next" aria-label="다음 슬라이드" ref={(el) => (swiperNextRef.current[i] = el)}></button> */}
                    <div
                      className="custom-pagination"
                      ref={(el) => (paginationRef.current[i] = el)}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
