'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import "./page.scss"

interface CoreValueItem {
  iconImg: string;
  img: string;
  imgMob: string;
  tit: string;
  txt: React.ReactNode;
}

// core-value section data
const coreValueData: CoreValueItem[] = [
  {
    iconImg: '/images/sub/icon-core-value01.svg',
    img: '/images/sub/img-core-value01.jpg',
    imgMob: '/images/sub/img-core-value01-mob.jpg',
    tit: '1. 황금비율을 향한 원장님의 진심 어린 1:1 디자인',
    txt: (
      <>
        골드제이 원장님은 고객님의 이야기를 경청하고, 얼굴 윤곽, 표정 습관, 노화 패턴 등을 손수
        파악하여 황금비율에 가까운 맞춤 디자인을 직접 설계합니다.
      </>
    ),
  },
  {
    iconImg: '/images/sub/icon-core-value02.svg',
    img: '/images/sub/img-core-value02.jpg',
    imgMob: '/images/sub/img-core-value02-mob.jpg',
    tit: '2. 눈에 보이는 과학적 정밀 시스템',
    txt: (
      <>
        골드제이는 감(感)에 의존하지 않습니다. 초음파를 비롯한 전문 진단 장비를 활용하여 피부 속
        상태를 정확하게 측정합니다.
      </>
    ),
  },
  {
    iconImg: '/images/sub/icon-core-value03.svg',
    img: '/images/sub/img-core-value03.jpg',
    imgMob: '/images/sub/img-core-value03-mob.jpg',
    tit: '3. 안전하고 섬세한 시술로 완성하는 자연스러운 결과',
    txt: (
      <>
        진단과 디자인이 아무리 좋아도 시술이 섬세하지 못하면 부자연스럽습니다. 골드제이 원장님은
        정밀 진단 데이터를 바탕으로 오차 없는 정교한 테크닉을 적용합니다.
      </>
    ),
  },
];

export default function CoreValueSection() {
  return (
    <Swiper
    modules={[EffectFade, Navigation, Autoplay]}
    className="coreval-swiper"
    effect="fade"
    fadeEffect={{ crossFade: true }}
    slidesPerView={1}
    // loop={true}
    // loopAdditionalSlides={1}
    // onReachEnd={(swiper) => {
    //   swiper.slideTo(0, 0);
    // }}
    autoplay={{
      delay: 3000,
    }}
    navigation={{
      nextEl: '.btn-next',
      prevEl: '.btn-prev',
    }}
  >
      {coreValueData.map((item, i) => (
        <SwiperSlide className="coreval-list" key={i}>
          <div className="left-box box-area">
            <div className="img-box">
              <Image className="only-pc" src={item.img} alt="" width={832} height={539} quality={90} />
              <Image className="only-mob" src={item.imgMob} alt="" width={332} height={356} quality={90} />
            </div>
          </div>
          <div className="right-box box-area">
            <div className="tit-wrap only-pc">
              <div className="sub-tit">Core Values of Gold J Clinic</div>
              <div className="tit">골드제이의원의 핵심가치</div>
            </div>
            {/* <div className="img-box">
              <Image src={item.iconImg} alt="" fill quality={90} />
            </div> */}
            <div className="txt-box">
              <div className="tit">{item.tit}</div>
              <p className="txt">{item.txt}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
      <div className="btn-wrap">
        <button className="btn-prev"></button>
        <button className="btn-next"></button>
      </div>
    </Swiper>
  );
}
