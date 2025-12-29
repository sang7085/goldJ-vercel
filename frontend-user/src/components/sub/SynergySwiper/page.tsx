'use client';

import './page.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import Image from 'next/image';
import Link from 'next/link';
import 'swiper/css';
import { useDevice } from '@/hooks/useDevice';

type SynergyItem = {
  img: string;
  tit: string;
  txt: React.ReactNode;
  url: string;
};

interface SynergySwiperProps {
  data: SynergyItem[];
}

export default function SynergySwiper({ data }: SynergySwiperProps) {
  const isDevice = useDevice();

  return (
    <Swiper className="synergy-swiper" slidesPerView={'auto'}  allowTouchMove={isDevice === "mobile" ? true : false}>
      {data.map((item, i) => (
        <SwiperSlide className="synergy-list" key={i}>
          <Link href={item.url}>
            <div className="img-box">
              <Image src={item.img} alt="" width={320} height={532} priority quality={90} />
            </div>
            <div className="info-box">
              <div className="tit">{item.tit}</div>
              <p className="txt">{item.txt}</p>
            </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
