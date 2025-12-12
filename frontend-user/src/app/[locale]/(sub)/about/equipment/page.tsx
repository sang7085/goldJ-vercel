'use client';

// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import Image from 'next/image';
import Link from 'next/link';
import { useLenis } from '@/provider/lenisProvider';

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
        tags: ['HIFU', '근막층리프팅'],
        desc: '고강도 집속 초음파(HIFU)를 이용해 근막층(SMAS)에 에너지를 전달하는 기존 리프팅 장비입니다.',
      },
      {
        img: '/images/sub/img-equipment1-02.png',
        title: '울쎄라 프라임 (Ultherapy Prime)',
        tags: ['HIFU', '정밀리프팅', '정확성향상'],
        desc: '울쎄라의 업그레이드 버전으로, 초음파 영상 기술 및 깊이(최대 8mm)가 향상되어 정확도와 시술 효율이 개선된 장비입니다.',
      },
      {
        img: '/images/sub/img-equipment1-03.png',
        title: '써마지 FLX (Thermage FLX)',
        tags: ['고주파(RF)', '콜라겐 재생', '타이트닝'],
        desc: '고주파(RF) 에너지를 이용해 콜라겐 생성을 촉진시키고 피부 탄력과 주름을 개선하는 리프팅 장비입니다.',
      },
      {
        img: '/images/sub/img-equipment1-04.png',
        title: '악센트 프라임 (Accent Prime)',
        tags: ['고주파(RF)', '초음파', '윤곽개선'],
        desc: '고주파(RF)와 초음파 에너지를 복합적으로 사용하여 톤페이스 리프팅 등 얼굴 윤곽과 탄력을 개선합니다.',
      },
      {
        img: '/images/sub/img-equipment1-05.png',
        title: '올리지오 (Oligio)',
        tags: ['고주파(RF)', '콜라겐 부스터'],
        desc: '한국인 피부에 최적화된 고주파(RF) 장비로, 진피층에 열을 가해 콜라겐 수축 및 생성을 유도하여 탄력을 높입니다.',
      },
      {
        img: '/images/sub/img-equipment1-06.png',
        title: '인모드 (InMode)',
        tags: ['고주파(RF)', '지방 파괴', '타이트닝'],
        desc: '고주파(RF)를 이용해 지방 세포 사멸 및 피부 타이트닝을 유도하며, 다양한 핸드피스로 시술 부위를 맞춤 관리합니다.',
      },
      {
        img: '/images/sub/img-equipment1-07.png',
        title: '리니어Z (LinearZ)',
        tags: ['HIFU', '집적 리프팅'],
        desc: '선형 및 집적 타입의 HIFU를 사용하여 빠르고 통증을 줄여 여러 깊이의 층을 정밀하게 리프팅합니다.',
      },
      {
        img: '/images/sub/img-equipment1-08.png',
        title: '레비나스 (REVINAS)',
        tags: ['체외충격파', '심부 자극'],
        desc: '체외충격파(ESWT) 등을 이용하여 피부 심부 근막층을 자극하고 리프팅 및 통증 완화에 사용됩니다.',
      },
    ],
  },
  {
    button: '스킨케어 (Skincare)',
    tit: 'Skincare',
    slides: [
      {
        img: '/images/sub/img-equipment2-01.png',
        title: '포텐자 (Potenza)',
        tags: ['마이크로니들 RF', '약물 흡수'],
        desc: '마이크로니들 고주파(RF)를 이용해 진피층에 열을 전달하며, 펩팅 등으로 약물 흡수까지 도와 흉터, 모공 치료에 효과적입니다.',
      },
      {
        img: '/images/sub/img-equipment2-02.png',
        title: 'LDM',
        tags: ['고밀도초음파', '재생', '진정'],
        desc: '고밀도 초음파를 이용하여 피부 속 수분 균형을 개선하고 세포를 활성화하여 재생 및 진정 효과를 줍니다.',
      },
      {
        img: '/images/sub/img-equipment2-03.png',
        title: '하이드라페이셜 (HydraFacial) 시스템',
        tags: ['약물 기술', '딥 클렌징'],
        desc: '독보적인 약물 기술을 사용해 피부 노폐물 및 각질을 제거하고 항산화제를 주입하는 딥 클렌징 관리입니다.',
      },
      {
        img: '/images/sub/img-equipment2-04.png',
        title: '제네오엑스 (Geneo X)',
        tags: ['복합 기술', '산소 공급', '재생'],
        desc: '복합 기술(RF, Ultrasound, OxyGeneo)을 결합하여 산소 공급 및 약물 침투를 촉진하고 피부 재생을 돕습니다.',
      },
      {
        img: '/images/sub/img-equipment2-05.png',
        title: '아스트로돔 페이셜',
        tags: ['LED', '산소음이온', '재생'],
        desc: 'LED 빛, 산소, 음이온을 활용한 돔 형태의 마스크 장비로, 시술 후 진정 및 재생 관리에 사용됩니다.',
      },
      {
        img: '/images/sub/img-equipment2-06.png',
        title: '더메이스 울트라 (Derma-S Ultra)',
        tags: ['복원 관리', '진정', '흡수'],
        desc: '초음파, 이온토, 크라이오 등 다양한 기능을 통합한 장비로, 레이저 후 피부 진정 및 솔루션 흡수에 사용됩니다.',
      },
    ],
  },
  {
    button: '색소 치료(Pigment Treatment)',
    tit: 'Pigment Treatment',
    slides: [
      {
        img: '/images/sub/img-equipment3-01.png',
        title: '클라리티 투 (Clarity II)',
        tags: ['듀얼레이저', '토닝', '제모'],
        desc: '알렉산드라이트/엔디야그 레이저를 이용하며, 듀얼 파장으로 색소, 제모, 혈관 등 토탈 케어가 가능합니다.',
      },
      {
        img: '/images/sub/img-equipment3-02.png',
        title: 'VRM IV (스펙트라 VRM IV)',
        tags: ['엔디야그', '레이저토닝'],
        desc: 'Q-스위치 엔디야그 레이저를 사용하여 멜라닌 색소만을 선택적으로 파괴하며 기미 등 색소 치료에 주로 쓰입니다.',
      },
      {
        img: '/images/sub/img-equipment3-03.png',
        title: '소프라노 티타늄 (Soprano Titanium)',
        tags: ['다이오드레이저', '제모', '색소'],
        desc: '3가지 파장의 다이오드 레이저를 동시에 조사하여 제모뿐 아니라 색소와 타이트닝에 적용됩니다.',
      },
      {
        img: '/images/sub/img-equipment3-04.png',
        title: 'CO2 레이저',
        tags: ['탄산가스', '흑피/점제거/치료'],
        desc: '탄산가스 레이저(10,600nm)로 피부 표면의 수분에 반응하여 점, 검버섯, 흑피 등을 정교하게 제거합니다.',
      },
    ],
  },
  {
    button: '진단장비 (Diagnosis Equipment)',
    tit: 'Diagnosis Equipment',
    slides: [
      {
        img: '/images/sub/img-equipment4-01.png',
        title: '마크뷰 (Mark- Vu)',
        tags: ['카메라', '특수광원', '피부정밀진단'],
        desc: '특수 광원 및 정밀 카메라를 사용하여 피부 표면과 깊은 층의 색소, 모공, 유분, 주름 등을 입체적으로 분석합니다.',
      },
    ],
  },
];

export default function EquipmentPage() {
  const [activeTab, setActiveTab] = useState(0);
  const lenis = useLenis();

  const scrollToTab = (index: number) => {
    const el = document.getElementById(`tab-${index}`);
    if (!el || !lenis) return;

    lenis.scrollTo(el, {
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
  };

  return (
    <>
      <div className="equipment-section con-1440">
        <div className="tit-wrap">
          <div className="tit">
            골드제이는 정확한 진단과 최적의 시술을 위한
            <br className="only-pc" />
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
                onClick={() => {
                  setActiveTab(i);
                  scrollToTab(i);
                }}
              >
                {tab.button}
              </button>
            ))}
          </div>

          <div className="tab-panel">
            {tabs.map((tab, i) => (
              <div
                key={i}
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
