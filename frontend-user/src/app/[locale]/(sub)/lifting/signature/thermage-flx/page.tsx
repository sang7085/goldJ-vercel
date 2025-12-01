'use client';

import styles from './page.module.scss';
import { useDevice } from '@/hooks/useDevice';
import SubCardSection from '@/components/sub/SubCardSection/page';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation ,EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const cards = [
  {
    title: "진피층 깊은 곳까지 자극하는 고주파 리프팅",
    txt: <>고주파 에너지가 피부 속 진피층을 직접 가열하여 콜라겐을 수축시키고, 새로운 콜라겐 생성을 촉진합니다.
시간이 지날수록 피부가 점점 탄탄하고 매끄럽게 변합니다.</>,
    img: "/images/sub/img-thermage-card01.jpg",
  },
  {
    title: "균일한 열 전달로 자극 최소화",
    txt: <>정교한 팁 구조와 쿨링 시스템으로 피부 표면은 보호하고, 필요한 부위에만 에너지를 균일하게 전달합니다.
불필요한 자극 없이 편안하고 안정적인 시술이 가능합니다.</>,
    img: "/images/sub/img-thermage-card02.jpg",
  },
  {
    title: "모공축소와 피부결 개선 ",
    txt: <>리프팅 효과뿐 아니라 모공 축소와 피부 결 개선 효과도 있어 전반적인 피부 톤과 질감 개선에 도움을 줍니다.</>,
    img: "/images/sub/img-thermage-card03.jpg",
  },
]

const maskData = [
  {
    id: "1",
    tit: "이마",
    subTit: "Forehead",
    txt: <>이마 주름과 탄력 저하를 개선하여 매끈하고 밝은 인상을 만들어줍니다.</>,
    img: "/images/sub/img-mask-forehead.png",
    pos: {
      pc: { top: "11.8rem", left: "50%", transform: "translateX(-50%)" },
      tablet: { top: "4.8rem", left: "50%", transform: "translateX(-50%)" },
    },
  },
  {
    id: "2",
    tit: "턱선",
    subTit: "Jawline",
    txt: <>늘어진 턱선과 이중턱을 강력하게 정리해 또렷하고 날렵한 V라인을 만들어줍니다.</>,
    img: "/images/sub/img-mask-jawline.png",
    pos: {
      pc: { bottom: "22.3rem", left: "50%", transform: "translateX(-50%)" },
      tablet: { bottom: "11.1rem", left: "50%", transform: "translateX(-50%)" },
    },
  },
  {
    id: "3",
    tit: "볼",
    subTit: "Cheek",
    txt: <>깊게 처진 볼을 탄탄하게 당겨 볼륨과 생기를 회복시켜줍니다.</>,
    img: "/images/sub/img-mask-cheek.png",
    pos: {
      pc: { top: "26.6rem", right: "13.1rem" },
      tablet: { top: "13.6rem", right: "6.1rem" },
    },
  },
  {
    id: "4",
    tit: "눈가",
    subTit: "Eye area",
    txt: <>눈가의 처짐과 잔주름을 완화하여 또렷하고 생기 넘치는 눈매를 되찾아줍니다.</>,
    img: "/images/sub/img-mask-eyearea.png",
    pos: {
      pc: { top: "20.7rem", right: "11.3rem"},
      tablet: { top: "10.8rem", right: "5.7rem" },
    },
  },
  {
    id: "5",
    tit: "입가",
    subTit: "Mouth area",
    txt: <>팔자주름과 입가 처짐을 개선하여 밝고 젊은 인상을 되찾아줍니다.</>,
    img: "/images/sub/img-mask-moutharea.png",
    pos: {
      pc: { top: "32.1rem", left: "14rem"},
      tablet: { top: "16rem", left: "7rem" },
    },
  },
  {
    id: "6",
    tit: "목",
    subTit: "Neck",
    txt: <>세로 주름과 탄력 저하를 개선하여 매끈하고 정돈된 목선을 완성합니다.</>,
    img: "/images/sub/img-mask-neck.png",
    pos: {
      pc: { bottom: "16.8rem", left: "50%", transform: "translateX(-50%)" },
      tablet: { bottom: "8.4rem", left: "50%", transform: "translateX(-50%)" },
    },
  },
]

export default function ThermageFlxPage() {
  const isDevice = useDevice();
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <>
      <div className={`tit-sec sub-hero-section`}>
        <div className="tit-wrap">
          <div className="sub-tit">About warm-up Thermage FLX</div>
          <div className="tit">웜엄 써마지 FLX란?</div>
          <p className="txt">
            웜업 써마지 FLX는 강력한 써마지 리프팅 효과는 그대로 유지하면서 시술 전 서서히 열을 가하는 '웜업 단계'를 통해 통증에 대한 부담을 획기적으로 낮춘 혁신적인 솔루션입니다. 이 새로운 방식을 통해 피부 자극은 줄이고 콜라겐 생성을 더욱 서서히 유도하여, 편안하게 만족도 높은 탄력 개선 효과를 경험할 수 있습니다.
          </p>
        </div>
        <div className="img-box">
          <Image className="only-pc" src={'/images/sub/img-thermage-flx01.png'} alt="" width={1440} height={600} />
          <Image className="only-mob" src={'/images/sub/img-thermage-flx01-mob.png'} alt="" width={332} height={138} />
        </div>
      </div>
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap">
          <div className="sub-tit">Advantages of Thermage FLX</div>
          <div className="tit">웜업 써마지 FLX의 장점</div>
        </div>
        <div className={`card-wrap col-${cards.length}`}>
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
      <div className="tit-sec sub-mask-section">
        <div className="tit-wrap">
          <div className="sub-tit">Thermage Treatment</div>
          <div className="tit">웜업 써마지 FLX 시술 가능 부위</div>
        </div>
        <div className="content">
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.activeIndex);
            }}
            className="mask-swiper"
            modules={[Pagination, EffectFade, Navigation]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            navigation={{
              nextEl: ".btn-next",
              prevEl: ".btn-prev",
            }}
          >
            {maskData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="img-box only-mob">
                  <img src={item.img} alt="" />
                </div>
                <div className="info-box">
                  <div className="tit">{item.tit}</div>
                  <div className="sub-tit">{item.subTit}</div>
                  <p className="txt">{item.txt}</p>
                  <button className="btn-prev only-mob"></button>
                  <button className="btn-next only-mob"></button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="tab-menu">
            {maskData.map((item, i) => {
              const pos =
                isDevice === "pc"
                  ? item.pos.pc
                  : isDevice === "tablet"
                  ? item.pos.tablet
                  : {};

              return (
                <button
                  key={item.id}
                  className={`tab-btn ${activeIndex === i ? "active" : ""}`}
                  onClick={() => {
                    swiperRef.current?.slideTo(i);
                    setActiveIndex(i);
                  }}
                  style={pos}
                >
                  <span></span>  
                </button>
              );
            })}
          </div>
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Gold J Thermage FLX Gold J Thermage FLX</div>
            <div className="item">Gold J Thermage FLX Gold J Thermage FLX</div>
          </div>
        </div>
      </div>
    </>
  );
}
