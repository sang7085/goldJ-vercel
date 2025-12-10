'use client';

// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import Image from 'next/image';
import Link from 'next/link';

// plugin
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { EffectFade, Pagination, Navigation } from 'swiper/modules';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

const tabs = [
  {
    button: '리프팅 (Lifting)',
    tit: "Lifting",
    images: [
      '/images/sub/img-interior1-01.jpg',
      '/images/sub/img-interior1-02.jpg',
      '/images/sub/img-interior1-03.jpg',
    ],
  },
  {
    button: '스킨케어 (Skincare)',
    tit: "Skincare",
    images: [
      '/images/sub/img-interior2-01.jpg',
      '/images/sub/img-interior2-02.jpg',
      '/images/sub/img-interior2-03.jpg',
    ],
  },
  {
    button: '색소 치료(Pigment Treatment)',
    tit: "Pigment Treatment",
    images: [
      '/images/sub/img-interior3-01.jpg',
      '/images/sub/img-interior3-02.jpg',
      '/images/sub/img-interior3-03.jpg',
      '/images/sub/img-interior3-04.jpg',
    ],
  },
];

export default function EquipmentPage() {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <>
      <div className="equipment-section con-1440">
        <div className="tit-wrap">
          <div className="tit">
            골드제이는 정확한 진단과 최적의 시술을 위한<br/>
            국내외 프리미엄 장비 시스템을 구축했습니다.
          </div>
          <div className="img-box">
            <Image src={'/images/sub/img-sub-logo.svg'} alt="" width={120} height={120} />
          </div>
        </div>

        <div className="content">
          <div className="tab-btn-wrap">
            {tabs.map((tab, i) => (
              <button
                key={i}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {tab.button}
              </button>
            ))}
          </div>

          <div className="tab-panel">
            {tabs.map((tab, i) => (
              <div key={i} className={`tab-list ${activeTab === i ? 'active' : ''}`}>
                <div className="con">
                  <Swiper
                    className="equipment-swiper"
                    modules={[Navigation]}
                    navigation={{
                      prevEl: '.prev',
                      nextEl: '.next',
                    }}
                  >
                    {tab.images.map((src, idx) => (
                      <SwiperSlide key={idx}>
                        <div className="img-box">
                          <Image src={src} alt="" width={1440} height={800} />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                  <div className="swiper-btn">
                    <button className="btn prev"></button>
                    <button className="btn next"></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
