'use client';

import './page.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import { useDevice } from '@/hooks/useDevice';

type HandsItem = {
  img: string;
  tit: string;
  txt: React.ReactNode;
};

interface HandsSwiperProps {
  data: HandsItem[];
  infoTitClassName?: string;
}

export default function HandsSwiper({
  data,
  infoTitClassName = '',
}: HandsSwiperProps) {
  const isDevice = useDevice();
  return (
    <div className="hands-swiper-wrap">
      {isDevice === 'pc' && (
        <Swiper
          className="hands-swiper"
          slidesPerView={'auto'}
          spaceBetween={20}
          modules={[FreeMode]}
          freeMode={true}
        >
          {data.map((item, i) => (
            <SwiperSlide className="hands-list" key={i}>
              <div className="img-box">
                <Image src={item.img} alt="" width={466} height={500} quality={90} />
              </div>
              <div className="info-box">
                <div className={`tit ${infoTitClassName}`}>{item.tit}</div>
                <p className="txt">{item.txt}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
      {isDevice !== 'pc' && (
        <div className="hands-list-wrap">
          {data.map((item, i) => (
            <div className="hands-list" key={i}>
              <div className="img-box">
                <Image src={item.img} alt="" width={466} height={500} quality={90} />
              </div>
              <div className="info-box">
                <div className={`tit ${infoTitClassName}`}>{item.tit}</div>
                <p className="txt">{item.txt}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
