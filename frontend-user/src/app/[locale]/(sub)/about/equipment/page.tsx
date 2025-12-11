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
    tit: 'Lifting',
    slides: [
      {
        img: '/images/sub/img-equipment1-01.png',
        title: '울쎄라 (Ulthera)',
        tags: ['HIFO', 'FDA 인증', '리프팅'],
        desc: '여기에 설명 들어갈 수도 있음',
      },
      {
        img: '/images/sub/img-equipment1-02.png',
        title: '울쎄라 프라임 (Ultherapy Prime)',
        tags: ['HIFO'],
      },
      {
        img: '/images/sub/img-equipment1-03.png',
        title: '써마지 FLX (Thermage FLX)',
        tags: ['RF', '고주파'],
      },
      {
        img: '/images/sub/img-equipment1-04.png',
        title: '울쎄라 (Ulthera)',
        tags: [],
      },
      {
        img: '/images/sub/img-equipment1-04.png',
        title: '울쎄라 (Ulthera)',
        tags: [],
      },
      {
        img: '/images/sub/img-equipment1-04.png',
        title: '울쎄라 (Ulthera)',
        tags: [],
      },
      {
        img: '/images/sub/img-equipment1-04.png',
        title: '울쎄라 (Ulthera)',
        tags: [],
      },
    ],
  },
  {
    button: '리프팅 (Lifting)',
    tit: 'Lifting',
    slides: [
      {
        img: '/images/sub/img-equipment1-01.png',
        title: '울쎄라 (Ulthera)',
        tags: ['HIFO', 'FDA 인증', '리프팅'],
        desc: '여기에 설명 들어갈 수도 있음',
      },
      {
        img: '/images/sub/img-equipment1-02.png',
        title: '울쎄라 프라임 (Ultherapy Prime)',
        tags: ['HIFO'],
      },
      {
        img: '/images/sub/img-equipment1-03.png',
        title: '써마지 FLX (Thermage FLX)',
        tags: ['RF', '고주파'],
      },
      {
        img: '/images/sub/img-equipment1-04.png',
        title: '울쎄라 (Ulthera)',
        tags: [],
      },
    ],
  },
  {
    button: '리프팅 (Lifting)',
    tit: 'Lifting',
    slides: [
      {
        img: '/images/sub/img-equipment1-01.png',
        title: '울쎄라 (Ulthera)',
        tags: ['HIFO', 'FDA 인증', '리프팅'],
        desc: '여기에 설명 들어갈 수도 있음',
      },
      {
        img: '/images/sub/img-equipment1-02.png',
        title: '울쎄라 프라임 (Ultherapy Prime)',
        tags: ['HIFO'],
      },
      {
        img: '/images/sub/img-equipment1-03.png',
        title: '써마지 FLX (Thermage FLX)',
        tags: ['RF', '고주파'],
      },
      {
        img: '/images/sub/img-equipment1-04.png',
        title: '울쎄라 (Ulthera)',
        tags: [],
      },
    ],
  },
  {
    button: '리프팅 (Lifting)',
    tit: 'Lifting',
    slides: [
      {
        img: '/images/sub/img-equipment1-01.png',
        title: '울쎄라 (Ulthera)',
        tags: ['HIFO', 'FDA 인증', '리프팅'],
        desc: '여기에 설명 들어갈 수도 있음',
      },
      {
        img: '/images/sub/img-equipment1-02.png',
        title: '울쎄라 프라임 (Ultherapy Prime)',
        tags: ['HIFO'],
      },
      {
        img: '/images/sub/img-equipment1-03.png',
        title: '써마지 FLX (Thermage FLX)',
        tags: ['RF', '고주파'],
      },
      {
        img: '/images/sub/img-equipment1-04.png',
        title: '울쎄라 (Ulthera)',
        tags: [],
      },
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
            골드제이는 정확한 진단과 최적의 시술을 위한
            <br />
            국내외 프리미엄 장비 시스템을 구축했습니다.
          </div>
          <div className="img-box">
            <Image src={'/images/sub/img-sub-logo.svg'} alt="" width={120} height={120} />
          </div>
        </div>

        <div className="content">
          <div className="tab-btn-wrap">
            {tabs.map((tab, i) => (
              <Link
                href={`#tab-${i}`}
                key={i}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {tab.button}
              </Link>
            ))}
          </div>

          <div className="tab-panel">
            {tabs.map((tab, i) => (
              <div
                key={i}
                id={`tab-${i}`}
                className={`tab-list ${activeTab === i ? 'active' : ''}`}
              >
                <div className="tit">{tab.tit}</div>
                <div className="con">
                  <Swiper
                    className="equipment-swiper"
                    slidesPerView={'auto'}
                    modules={[Pagination]}
                    pagination={{ clickable: true }}
                  >
                    {tab.slides?.map((slide, idx) => (
                      <SwiperSlide key={idx}>
                        <div className="img-box">
                          <Image src={slide.img} alt="" width={320} height={360} />
                        </div>

                        <div className="info-box">
                          <div className="tit">{slide.title}</div>

                          <div className="tag-wrap">
                            {slide.tags?.map((t, j) => (
                              <div className="tag" key={j}>
                                {t}
                              </div>
                            ))}
                          </div>

                          {slide.desc && <p className="txt">{slide.desc}</p>}
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
