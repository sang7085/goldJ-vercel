'use client';
// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

interface AcademicItem {
  id: string;
  images: string[];
  tag: string;
  tagClass: string;
  tit: string;
  date?: string;
  txt?: React.ReactNode;
}

interface AcademicYear {
  year: number;
  items: AcademicItem[];
}

// academicsData.ts
const academicsByYear: AcademicYear[] = [
  {
    year: 25,
    items: [
      {
        id: '25-1',
        images: ['/images/sub/img-academics-2025-01.jpg', '/images/sub/img-academics-2025-02.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '11. 2025 갈더마 GAIN - Next by Galderma',
        // date: '2025.01.15',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-2',
        images: ['/images/sub/img-academics-2025-03.jpg', '/images/sub/img-academics-2025-04.jpg', '/images/sub/img-academics-2025-05.jpg', '/images/sub/img-academics-2025-06.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 멀츠 벨로테로 레디어스 MEX 라이브 세미나',
        // date: '2025.05.09',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-3',
        images: [
          '/images/sub/img-academics-2025-07.jpg',
          '/images/sub/img-academics-2025-08.jpg',
          '/images/sub/img-academics-2025-09.jpg',
        ],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 멀츠 벨로테로 필러 가이드라인',
        // date: '2025.08.30',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-4',
        images: ['/images/sub/img-academics-2025-10.jpg', '/images/sub/img-academics-2025-11.jpg', '/images/sub/img-academics-2025-12.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 갈더마 성수팝업 “SKIN GALLERY”',
        // date: '2025.11.10',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-5',
        images: ['/images/sub/img-academics-2025-13.jpg', '/images/sub/img-academics-2025-14.jpg', '/images/sub/img-academics-2025-15.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 갈더마 Journey of Glow',
        // date: '2025.11.10',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-6',
        images: ['/images/sub/img-academics-2025-16.jpg', '/images/sub/img-academics-2025-17.jpg', '/images/sub/img-academics-2025-18.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 바임글로벌 쥬베룩 JUPITER IN GYEONGJU SPEAKER',
        // date: '2025.11.10',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-7',
        images: ['/images/sub/img-academics-2025-19.jpg', '/images/sub/img-academics-2025-20.jpg', '/images/sub/img-academics-2025-21.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025년 한국피부비만성형학회 PDLLA로 모공부터 리프팅까지',
        // date: '2025.11.10',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-8',
        images: ['/images/sub/img-academics-2025-22.jpg', '/images/sub/img-academics-2025-23.jpg', '/images/sub/img-academics-2025-24.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 갈더마 HERO NIGHT The Power of Eyelight & Kysse',
        // date: '2025.11.10',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-9',
        images: ['/images/sub/img-academics-2025-25.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 대미래 CaHA and HA + Glycerol',
        // date: '2025.11.10',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-10',
        images: ['/images/sub/img-academics-2025-26.jpg', '/images/sub/img-academics-2025-27.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: 'ATLAS AESTHETICS 저널 발간',
        // date: '2025.11.10',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-12',
        images: ['/images/sub/img-academics-2025-28.jpg', '/images/sub/img-academics-2025-29.jpg', '/images/sub/img-academics-2025-30.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 멀츠 BELOTERO® Expert Symposium Wrinkle Treatment',
        // date: '2025.11.10',
        // txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-13',
        images: ['/images/sub/img-academics-2025-31.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '벨로테로 가이드북 제작',
        // date: '2025.11.10',
        txt: <>[Advanced techniques of HA filler]발간 - BEC(Belotero Expert Committee) 필러 가이드라인 제작 편집위원</>,
      },
      {
        id: '25-14',
        images: ['/images/sub/img-academics-2025-32.jpg', '/images/sub/img-academics-2025-33.jpg',  '/images/sub/img-academics-2025-34.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '비탈라이트 그랜드 런칭',
        // date: '2025.11.10',
        txt: <>갈더마(Galderma) Restylane Skinboosters Vital Light Grand Launching Symposium - Fine Wrinkle 강의 SPEAKER</>,
      },
      {
        id: '25-16',
        images: ['/images/sub/img-academics-2025-35.jpg', '/images/sub/img-academics-2025-36.jpg',  '/images/sub/img-academics-2025-37.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '멀츠 GRA 벨로테로 수상',
        // date: '2025.11.10',
        txt: <>2025 MERZ Golden Record Award 멀츠 ‘벨로테로’ 필러 부문- Accelerated Growth 수상</>,
      },
      {
        id: '25-17',
        images: ['/images/sub/img-academics-2025-38.jpg', '/images/sub/img-academics-2025-39.jpg',  '/images/sub/img-academics-2025-40.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '멀츠 맥스 세미나-레디어스, 리바이브',
        // date: '2025.11.10',
        txt: <>2025 MERZ MEX Seminar- MAI Hub Injection Techniques with Belotero, Radiesse & Revive SPEAKER</>,
      },
      {
        id: '25-18',
        images: ['/images/sub/img-academics-2025-41.jpg', '/images/sub/img-academics-2025-42.jpg',  '/images/sub/img-academics-2025-43.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '멀츠 맥스 세미나-레디어스, 리바이브',
        // date: '2025.11.10',
        txt: <>갈더마 레스틸렌 키스 Lip Influencer - My Kysse Solution: 터치업키스 솔루션 SPEAKER</>,
      },
      {
        id: '25-19',
        images: ['/images/sub/img-academics-2025-44.jpg', '/images/sub/img-academics-2025-45.jpg',  '/images/sub/img-academics-2025-46.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '휴젤 바이리즌 abm',
        // date: '2025.11.10',
        txt: <>휴젤(HUGEL) 바이리즌 ABM 활동 (Advisory Board Meeting)</>,
      },
      {
        id: '25-20',
        images: ['/images/sub/img-academics-2025-47.jpg', '/images/sub/img-academics-2025-48.jpg',  '/images/sub/img-academics-2025-49.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '누트라코스 소비자 대상강의',
        // date: '2025.11.10',
        txt: <>2025 누트라코스(NUTRAKOS BEYOND TIME) Slow Aging을 위한 작은 시작 : Dermatology & Inner Beauty Expert - SPEAKER</>,
      },
      {
        id: '25-21',
        images: ['/images/sub/img-academics-2025-50.jpg'],
        tag: "언론보도",
        tagClass: "press",
        tit: '럭셔리 25년 1월호 레스틸렌 아이라이트',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '25-22',
        images: ['/images/sub/img-academics-2025-51.jpg'],
        tag: "언론보도",
        tagClass: "press",
        tit: '럭셔리 25년 2월호 레스틸렌 키스',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '25-23',
        images: ['/images/sub/img-academics-2025-52.jpg'],
        tag: "언론보도",
        tagClass: "press",
        tit: '스타일러 제네오엑스',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '25-24',
        images: ['/images/sub/img-academics-2025-53.jpg'],
        tag: "언론보도",
        tagClass: "press",
        tit: '얼루어 25년 5월호 골든터치',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '25-25',
        images: ['/images/sub/img-academics-2025-54.jpg'],
        tag: "언론보도",
        tagClass: "press",
        tit: '위클리피플',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '25-26',
        images: ['/images/sub/img-academics-2025-55.jpg'],
        tag: "언론보도",
        tagClass: "press",
        tit: '럭셔리 25년 1월호 레스틸렌 아이라이트',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '25-27',
        images: ['/images/sub/img-academics-2025-56.jpg'],
        tag: "언론보도",
        tagClass: "press",
        tit: 'MBC 오늘N 입술도 늙는다? 동안 입술의 비밀 자문',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '25-28',
        images: ['/images/sub/img-academics-2025-57.jpg'],
        tag: "언론보도",
        tagClass: "press",
        tit: '한국갈더마 레스틸렌 히어로 컨센서스 미팅',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '25-29',
        images: ['/images/sub/img-academics-2025-58.jpg'],
        tag: "언론보도",
        tagClass: "press",
        tit: '아시아경제 - 인크레더블버즈, 누트라코스 행사서 골드제이의원 이현주 대표원장 초청 강연',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
    ],  
  },
  {
    year: 24,
    items: [
      {
        id: '24-1',
        images: ['/images/sub/img-academics-2024-01.jpg', '/images/sub/img-academics-2024-02.jpg', '/images/sub/img-academics-2024-03.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2024년 갈더마 Bright Eyes HIT™',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '24-2',
        images: ['/images/sub/img-academics-2024-04.jpg', '/images/sub/img-academics-2024-05.jpg', '/images/sub/img-academics-2024-06.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2024년 갈더마 GAIN INSPIRE',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '24-3',
        images: ['/images/sub/img-academics-2024-07.jpg', '/images/sub/img-academics-2024-08.jpg', '/images/sub/img-academics-2024-09.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2024 갈더마 레스틸렌 아이라이트 라이브 세미나',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '24-4',
        images: ['/images/sub/img-academics-2024-10.jpg', '/images/sub/img-academics-2024-11.jpg', '/images/sub/img-academics-2024-12.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '엘러간 SPARK women’s Social Media leader with SKINVIVE',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
      {
        id: '24-5',
        images: ['/images/sub/img-academics-2024-13.jpg', '/images/sub/img-academics-2024-14.jpg', '/images/sub/img-academics-2024-15.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2024 갈더마 레스틸렌 아이라이트 리더스 포럼',
        // date: '2025.11.10',
        // txt: <>럭셔리 25년 1월호 레스틸렌 아이라이트</>,
      },
    ],
  },
  {
    year: 23,
    items: [
      {
        id: '23-1',
        images: ['/images/sub/img-academics-2023-01.jpg', '/images/sub/img-academics-2023-02.jpg', '/images/sub/img-academics-2023-03.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2023 갈더마 GAIN KOREA KISS & SMILE HIT CASE',
        // date: '2023.02.10',
        // txt: '2023년 학술 활동 본문 내용입니다.',
      },
      {
        id: '23-2',
        images: ['/images/sub/img-academics-2023-04.jpg', '/images/sub/img-academics-2023-05.jpg', '/images/sub/img-academics-2023-06.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2023 휴젤 바이리즌 심포지엄',
        // date: '2023.02.10',
        // txt: '2023년 학술 활동 본문 내용입니다.',
      },
      {
        id: '23-3',
        images: ['/images/sub/img-academics-2023-07.jpg', '/images/sub/img-academics-2023-08.jpg', '/images/sub/img-academics-2023-09.jpg', '/images/sub/img-academics-2023-10.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '갈더마 레스틸렌 입술필러 라이브 세미나',
        // date: '2023.02.10',
        // txt: '2023년 학술 활동 본문 내용입니다.',
      },
      {
        id: '23-4',
        images: ['/images/sub/img-academics-2023-11.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '콜라보레이션 라이브 세미나',
        // date: '2023.02.10',
        // txt: '2023년 학술 활동 본문 내용입니다.',
      },
      {
        id: '23-5',
        images: ['/images/sub/img-academics-2023-12.jpg', '/images/sub/img-academics-2023-13.jpg', '/images/sub/img-academics-2023-14.jpg', '/images/sub/img-academics-2023-15.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2023년 대한리프팅연구회',
        // date: '2023.02.10',
        // txt: '2023년 학술 활동 본문 내용입니다.',
      },
      {
        id: '23-6',
        images: ['/images/sub/img-academics-2023-16.jpg'],
        tag: "언론보도",
        tagClass: "press",
        tit: '럭셔리 - 24년 7월호 리스틸렌 키스',
        // date: '2023.02.10',
        // txt: '2023년 학술 활동 본문 내용입니다.',
      },
    ],
  },
];

export default function AcademicPressPage() {
  const lenis = useLenis();
  const isDevice = useDevice();

  const sectionRef = useRef<HTMLDivElement | null>(null);

  const pinST = useRef<ScrollTrigger | null>(null);

  // 년도 롤링 버튼
  const years = academicsByYear.map((d) => d.year);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // pin
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  
    ScrollTrigger.matchMedia({
      '(min-width: 1024px)': () => {
        const rightBox = document.querySelector<HTMLElement>('.right-box');
  
        pinST.current = ScrollTrigger.create({
          trigger: '.academic-press-section',
          start: 'top top',
          end: () => `+=${rightBox?.offsetHeight || 0}`,
          pin: '.left-box',
          pinSpacing: true,
          invalidateOnRefresh: true,
        });
  
        return () => {
          pinST.current?.kill();
          pinST.current = null;
        };
      },
  
      '(max-width: 1023px)': () => {
        pinST.current?.kill();
        pinST.current = null;
      },
    });
  
    return () => {
      pinST.current?.kill();
      pinST.current = null;
    };
  }, []);

  //index 변경될 때 end 값 변경
  useEffect(() => {
    if (isDevice !== 'pc' || !pinST.current) return;
  
    const y = window.scrollY;
  
    pinST.current.refresh();
  
    window.scrollTo({
      top: y,
      behavior: 'auto',
    });
  }, [currentIndex, isDevice]);

  return (
    <>
      <div className="academic-press-section con-1440 tit-sec" ref={sectionRef}>
        <div className="tit-wrap">
          <div className="sub-tit">Academic Activities & Press</div>
          <div className="tit small-tit">
            골드제이는 끊임없는 학술 활동으로 전문성의 가치를 넓혀갑니다.
          </div>
        </div>
        <div className="content">
          <div className="left-box">
            <div className="btn-date">
              <div className="year">
                <p>20</p>
                <div
                  className="rolling-wrap"
                  style={{
                    transform: `translateY(-${currentIndex * 100}%)`,
                  }}
                >
                  {years.map((year, index) => (
                    <span key={index}>{year}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="remote-btn-wrap">
              <button
                className="remote-btn prev"
                onClick={() => {
                  setCurrentIndex((i) => Math.min(academicsByYear.length - 1, i - 1));
                  // scrollToSection();
                }}
              ></button>

              <button
                className="remote-btn next"
                onClick={() => {
                  setCurrentIndex((i) => Math.max(0, i + 1));
                  // scrollToSection();
                }}
              ></button>
            </div>
          </div>
          <div className="right-box">
            {academicsByYear.map((yearData, yearIdx) => (
              <div
                key={yearData.year}
                className={`year-item-list ${currentIndex === yearIdx ? 'active' : ''}`}
              >
                {yearData.items.map((item, itemIdx) => (
                  <div className="list" key={item.id}>
                    <div className="line" />

                    <div className="item-wrap">
                      {/* 이미지 영역 */}
                      <div className="swiper-box">
                        <Swiper
                          slidesPerView={1}
                          navigation={{
                            prevEl: `.slide-prev-${yearIdx}-${itemIdx}`,
                            nextEl: `.slide-next-${yearIdx}-${itemIdx}`,
                          }}
                          modules={[Navigation]}
                        >
                          {item.images.map((src, imgIdx) => (
                            <SwiperSlide key={imgIdx}>
                              <div className="img-box">
                                <Image src={src} alt="" width={640} height={400} quality={90} />
                              </div>
                            </SwiperSlide>
                          ))}
                        </Swiper>

                        <div className="slide-btn-wrap">
                          <button className={`slide-btn prev slide-prev-${yearIdx}-${itemIdx}`} />
                          <button className={`slide-btn next slide-next-${yearIdx}-${itemIdx}`} />
                        </div>
                      </div>

                      {/* 텍스트 영역 */}
                      <div className="info-box">
                        <span className={`tag ${item.tagClass}`}>{item.tag}</span>
                        <div className="tit">{item.tit}</div>
                        {item.date && <div className="date">{item.date}</div>}
                        {item.txt && <p className="txt">{item.txt}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
