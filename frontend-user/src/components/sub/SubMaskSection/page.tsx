'use client';

// css
import './page.scss';

// hooks
import { useRef, useState } from 'react';

// plugin
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, EffectFade } from 'swiper/modules';
import { useDevice } from '@/hooks/useDevice';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

type MaskItem = {
  id: string;
  tit: string;
  subTit: string;
  txt: React.ReactNode;
  img: string;
  pos: {
    pc: React.CSSProperties;
    tablet: React.CSSProperties;
  };
};

interface MaskContentProps {
  data: MaskItem[];
}

export default function SubMaskSection({ data }: MaskContentProps) {
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isDevice = useDevice();

  return (
    <>
      <div className="content">
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          className="mask-swiper"
          modules={[Pagination, EffectFade, Navigation]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          navigation={{
            nextEl: '.btn-next',
            prevEl: '.btn-prev',
          }}
        >
          {data.map((item) => (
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
          {data.map((item, i) => {
            const pos =
              isDevice === 'pc'
                ? item.pos.pc
                : isDevice === 'tablet'
                ? item.pos.tablet
                : {};

            return (
              <button
                key={item.id}
                className={`tab-btn ${activeIndex === i ? 'active' : ''}`}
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
    </>
  );
}
