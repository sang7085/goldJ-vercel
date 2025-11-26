'use client';
import "./clinicMap.scss"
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
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
      ],
    },
    {
      id: '2',
      tabTit: 'Lobby2',
      items: [
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
      ],
    },
    {
      id: '3',
      tabTit: 'Lobby3',
      items: [
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
      ],
    },
    {
      id: '4',
      tabTit: 'Lobby4',
      items: [
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
      ],
    },
    {
      id: '5',
      tabTit: 'Lobby5',
      items: [
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
      ],
    },
    {
      id: '6',
      tabTit: 'Lobby6',
      items: [
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/videos/sketch-video.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
        {
          img: '/images/common/img-clinic-map1-01.jpg',
          mobImg: '/images/common/img-clinic-map-mob1-01.jpg',
        },
      ],
    },
  ];

  useEffect(() => {
    gsap.to(pathRefs.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        // markers: true,
        onUpdate(self) {
          if (self.progress >= 0.3) {
            setIsBlur(true);
            setIsBgStatus(true);
            swiperRef.current.forEach((swiper) => swiper?.autoplay?.start());
          } else {
            setIsBlur(false);
            setIsBgStatus(false);
            swiperRef.current.forEach((swiper) => swiper?.autoplay?.stop());
          }
        },
      },
    });
  }, []);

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
                  <Image src={item.img} alt="" fill />
                </div>
                <div className="tit">{item.tit}</div>
                <p className="txt">{item.txt}</p>
              </div>
            ))}
          </div>
          <div className={`clinic-view-con ${isBlur ? 'active' : ''}`}>
            <div className="clinic-view-wrap">
              <ul className="view-tabs">
                <div className="tab-wrap">
                  {mapData.map((tabs, i) => (
                    <li className={`tab-list ${isActive === i ? 'active' : ''}`} key={i}>
                      <button onClick={() => setIsActive(i)}>
                        {isDevice === 'mobile' ? tabs.tabTit : tabs.id}
                      </button>
                    </li>
                  ))}
                </div>
              </ul>
              <div className={`view-tit`}>
                {isDevice === 'pc'
                  ? mapData.map((tits, i) => (
                      <div className={`tit only-pc ${isActive === i ? 'active' : ''}`} key={i}>
                        {tits.tabTit}
                      </div>
                    ))
                  : null}
              </div>
              <div className="view-con">
                {mapData.map((maps, i) => (
                  <div className={`view-list ${isActive === i ? 'active' : ''}`} key={i}>
                    <Swiper
                      // ref={swiperRef.current}
                      key={i}
                      modules={[Navigation, Autoplay, Pagination]}
                      slidesPerView="auto"
                      allowTouchMove={true}
                      pagination={{ el: paginationRef.current[i], clickable: true }}
                      autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                      }}
                      loop={true}
                      onSwiper={(swiper) => {
                        swiperRef.current[i] = swiper;
                      
                        requestAnimationFrame(() => {
                          if (isDevice !== 'pc') return;
                          if (!swiper) return;
                          if (!swiper.params) return;
                          if (!swiper.params.pagination) return;
                      
                          const pag = paginationRef.current[i];
                          if (!pag) return;
                          swiper.params.pagination.el = pag;
                          swiper.pagination.destroy();
                          swiper.pagination.init();
                          swiper.pagination.render();
                          swiper.pagination.update();
                        });
                      }}
                      // navigation={{
                      //   prevEl: swiperPrevRef.current[i],
                      //   nextEl: swiperNextRef.current[i],
                      // }}
                    >
                      {maps.items.map((items, i) => (
                        <SwiperSlide key={i}>
                          {/* {items.mobImg} */}
                          <Image
                            src={isDevice === 'mobile' ? items.mobImg : items.img}
                            alt=""
                            fill
                          />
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
