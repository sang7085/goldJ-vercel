'use client';

// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';

// plugin
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { EffectFade, Pagination, Navigation, Autoplay } from 'swiper/modules';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

interface InteriorImagePair {
  pc: string;
  mob: string;
}

interface InteriorTab {
  button: string;
  text: React.ReactNode;
  images: InteriorImagePair[];
}
const tabs: InteriorTab[] = [
  {
    button: '당신의 아름다움이 시작되는 곳',
    text: (
      <>
        가장 편안한 순간부터, 아름다움이 시작됩니다. <br />
        따뜻한 베이지 톤과 은은한 조명으로 디자인된 로비는 당신을 위한 갤러리처럼 편안한 첫인상을
        선사합니다. <br />
        복잡한 일상에서 벗어나, 오롯이 당신 자신에게 집중하는 골드제이 여정을 시작하세요.
      </>
    ),
    images: [
      {
        pc: '/images/sub/img-interior1-01.jpg',
        mob: '/images/sub/img-interior1-01-mob.jpg',
      },
      {
        pc: '/images/sub/img-interior1-02.jpg',
        mob: '/images/sub/img-interior1-02-mob.jpg',
      },
      {
        pc: '/images/sub/img-interior1-03.jpg',
        mob: '/images/sub/img-interior1-03-mob.jpg',
      },
    ],
  },
  {
    button: '신뢰를 디자인하는 1:1 맞춤 플랜',
    text: (
      <>
        숙련된 전문의와 함께, 미세한 고민까지 나누다.
        <br />
        철저히 독립된 상담 공간에서 당신의 피부 상태와 니즈를 심층적으로 파악합니다.
        <br />
        Restylane, JUVÉLOOK 등 최고 수준의 시술 노하우를 바탕으로, 가장 정확하고 안전한 맞춤
        솔루션을 제시합니다.
      </>
    ),
    images: [
      {
        pc: '/images/sub/img-interior2-01.jpg',
        mob: '/images/sub/img-interior2-01-mob.jpg',
      },
      {
        pc: '/images/sub/img-interior2-02.jpg',
        mob: '/images/sub/img-interior2-02-mob.jpg',
      },
      {
        pc: '/images/sub/img-interior2-03.jpg',
        mob: '/images/sub/img-interior2-03-mob.jpg',
      },
    ],
  },
  {
    button: '완벽한 결과로 이끄는 프라이빗 케어',
    text: (
      <>
        오직 당신만을 위한, 고품격 휴식과 케어의 조화.
        <br />
        프라이버시가 완벽하게 보장되는 1인 관리실에서 집중적인 진료가 이루어집니다.
        <br />
        시술 전후에는 깔끔한 파우더룸을 이용하실 수 있습니다. 섬세한 조명과 안락한 베드 위에서
        최상의 결과를 향한 만족스러운 마무리를 경험하세요.
      </>
    ),
    images: [
      {
        pc: '/images/sub/img-interior3-01.jpg',
        mob: '/images/sub/img-interior3-01-mob.jpg',
      },
      {
        pc: '/images/sub/img-interior3-02.jpg',
        mob: '/images/sub/img-interior3-02-mob.jpg',
      },
      {
        pc: '/images/sub/img-interior3-03.jpg',
        mob: '/images/sub/img-interior3-03-mob.jpg',
      },
      {
        pc: '/images/sub/img-interior3-04.jpg',
        mob: '/images/sub/img-interior3-04-mob.jpg',
      },
    ],
  },
];

export default function InteriorPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <div className="interior-section con-1440">
        <div className="tit-wrap">
          <div className="tit">
            골드제이의원은 일상에서 벗어나, 당신의 아름다움만을 위한 여정에
            <br className="only-pc" />
            온전히 몰입할 수 있도록 설계된 프리미엄 프라이빗 공간입니다.
          </div>
          <div className="img-box">
            <Image
              src={'/images/sub/img-sub-logo.svg'}
              alt=""
              width={120}
              height={120}
              quality={90}
            />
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
                <p className="txt">{tab.text}</p>
                <div className="con">
                  <Swiper
                    className="interior-swiper"
                    modules={[Navigation, Autoplay]}
                    navigation={{
                      prevEl: '.prev',
                      nextEl: '.next',
                    }}
                    autoplay={{
                      delay: 3000,
                      disableOnInteraction: false,
                    }}
                    loop
                  >
                    {tab.images.map((img, idx) => (
                      <SwiperSlide key={idx}>
                        <div className="img-box">
                          <Image
                            className="only-pc"
                            src={img.pc}
                            alt=""
                            width={1440}
                            height={800}
                            quality={90}
                          />
                          <Image
                            className="only-mob"
                            src={img.mob}
                            alt=""
                            width={332}
                            height={400}
                            quality={90}
                          />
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
