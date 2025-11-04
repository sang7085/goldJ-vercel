'use client';
import { use, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';

export default function ClinicMap({ isDevice }) {
  const sectionRef = useRef();
  const pathRefs = useRef([]);
  const paginationRef = useRef([]);
  const swiperPrevRef = useRef([]);
  const swiperNextRef = useRef([]);
  const [isBlur, setIsBlur] = useState(false);
  const [isActive, setIsActive] = useState(0);
  const [isBgStatus, setIsBgStatus] = useState(false);

  // const pathTxtData = [
  //   {
  //     img: '/images/icons/icon-diamond-num1.svg',
  //     bgImg: "/images/common/img-clinic-bg-tablet.png",
  //     tit: 'Gold Hyun Joo',
  //     txt: (
  //       <>
  //         골드제이는 반짝이고 광채가 나는 피부를 위해 <br /> 금손 닥터 이현주 원장님이 직접
  //         진단하고 <br /> 원장님의 노하우로 최적의 피부 솔루션을 제공합니다.
  //       </>
  //     ),
  //   },
  //   {
  //     img: '/images/icons/icon-diamond-num2.svg',
  //     bgImg: "/images/common/img-clinic-bg.png",
  //     tit: 'Give Joy',
  //     txt: (
  //       <>
  //         골드제이는 고객의 피부관리를 통해 <br />
  //         사회적으로 성공적인 삶을 <br />살 수 있도록 도움을 드리고자 합니다.
  //       </>
  //     ),
  //   },

  //   {
  //     img: '/images/icons/icon-diamond-num3.svg',
  //     bgImg: "/images/common/img-clinic-bg-reverse.png",
  //     tit: 'Gift Justly',
  //     txt: (
  //       <>
  //         골드제이는 피부 뿐만이 아닌
  //         <br />
  //         마음도 삶도 예뻐지는 가치를 제공합니다.
  //       </>
  //     ),
  //   },
  //   {
  //     img: '/images/icons/icon-diamond-num4.svg',
  //     bgImg: "/images/common/img-clinic-bg-reverse.png",
  //     tit: 'Gold J Clinic',
  //     txt: (
  //       <>
  //         프리미엄 감각이 담긴 프라이빗 공간에서
  //         <br />
  //         편안하고 안심할 수 있는 치료 환경을 제공합니다.
  //       </>
  //     ),
  //   },
  // ];

  // const mapData = [
  //   {
  //     id : "1",
  //     tabTit: "Lobby",
  //     items: [
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //     ],
  //   },
  //   {
  //     id : "2",
  //     tabTit: "Lobby",
  //     items: [
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //     ],
  //   },
  //   {
  //     id : "3",
  //     tabTit: "Lobby",
  //     items: [
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //     ],
  //   },
  //   {
  //     id : "4",
  //     tabTit: "Lobby",
  //     items: [
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //     ],
  //   },
  //   {
  //     id : "5",
  //     tabTit: "Lobby",
  //     items: [
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //     ],
  //   },
  //   {
  //     id : "6",
  //     tabTit: "Lobby",
  //     items: [
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //       {
  //         img: "/images/common/img-clinic-map1-01.jpg",
  //         mobImg: "/images/common/img-clinic-map-mob1-01.jpg"
  //       },
  //     ],
  //   },
  // ];
  
  // useEffect(() => {
  //   gsap.to(pathRefs.current, {
  //     scrollTrigger: {
  //       trigger: sectionRef.current,
  //       start: 'top top',
  //       end: 'bottom bottom',
  //       scrub: 1,
  //       markers: true,
  //       onUpdate(self) {
  //         if (self.progress >= 0.3) {
  //           setIsBlur(true);
  //           setIsBgStatus(true);
  //         } else {
  //           setIsBlur(false);
  //           setIsBgStatus(false);
  //         }
  //       },
  //     },
  //   });
  // }, [isDevice]);

  return (
    <>
      <section className="clinic-sec" ref={sectionRef}>
        {/* <div className="clinic-wrap">
          <div className={`bg-wrap ${isBgStatus ? "active" : ""}`}>
            {pathTxtData.map((item, i) => (
              <div
                className={`bg-list ${isBlur ? 'active' : ''}`}
                key={i}
                ref={(el) => {
                  pathRefs.current[i] = el;
                }}
              >
                <div className="img-box">
                  <img src={item.img} alt="" />
                </div>
                <h3 className="tit">{item.tit}</h3>
                <p className="txt">{item.txt}</p>
              </div>
            ))}
          </div>
          <div className={`clinic-view-con ${isBlur ? 'active' : ''}`}>
            <div className="clinic-view-wrap">
              <ul className="view-tabs">
                <div className="tab-wrap">
                  {mapData.map((tabs, i) => (
                    <li className={`tab-list ${isActive === i ? "active" : ""}`} key={i}><button onClick={() => setIsActive(i)}>{isDevice === "mobile" ? tabs.tabTit : tabs.id}</button></li>
                  ))}
                </div>
              </ul>
              <div className="view-con">
                  {mapData.map((maps, i) => (
                    <div className={`view-list ${isActive === i ? "active" : ""}`} key={i}>
                        <Swiper
                          key={i}
                          modules={[Navigation, Autoplay, Pagination]}
                          slidesPerView="auto"
                          allowTouchMove={true}
                          pagination={isDevice === "mobile" ? false : {el: paginationRef.current[i], clickable: true}}
                          autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                          }}
                          loop={true}
                          onSwiper={(swiper) => {
                            swiper.params.pagination.el = paginationRef.current[i];
                            swiper.params.navigation.prevEl = swiperPrevRef.current[i];
                            swiper.params.navigation.nextEl = swiperNextRef.current[i];
                            swiper.navigation.init();
                            swiper.navigation.update();
                            swiper.pagination.init();
                            swiper.pagination.update();
                          }}
                          // navigation={{
                          //   prevEl: swiperPrevRef.current[i],
                          //   nextEl: swiperNextRef.current[i],
                          // }}
                        >
                          {maps.items.map((items, i) => (
                            <SwiperSlide key={i}>
                              <img src={isDevice === "mobile" ? items.mobImg : items.img} alt="" />
                            </SwiperSlide>
                          ))}
                        </Swiper>
                        <div className="custom-pagination" ref={(el) => (paginationRef.current[i] = el)}></div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div> */}
      </section>
    </>
  );
}
