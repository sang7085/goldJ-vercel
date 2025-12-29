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

// academicsData.ts
const academicsByYear = [
  {
    year: 25,
    items: [
      {
        id: '25-1',
        images: ['/images/sub/img-academics-demo01.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 학술 활동 타이틀 1',
        date: '2025.01.15',
        txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-2',
        images: ['/images/sub/img-academics-demo01.jpg', '/images/sub/img-academics-demo01.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 학술 활동 타이틀 2',
        date: '2025.05.09',
        txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-3',
        images: [
          '/images/sub/img-academics-demo01.jpg',
          '/images/sub/img-academics-demo01.jpg',
          '/images/sub/img-academics-demo01.jpg',
        ],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 학술 활동 타이틀 3',
        date: '2025.08.30',
        txt: '2025년 학술 활동 본문 내용입니다.',
      },
      {
        id: '25-4',
        images: ['/images/sub/img-academics-demo01.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2025 학술 활동 타이틀 4',
        date: '2025.11.10',
        txt: '2025년 학술 활동 본문 내용입니다.',
      },
    ],
  },
  {
    year: 24,
    items: [
      {
        id: '24-1',
        images: ['/images/sub/img-academics-demo01.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2024 학술 활동 타이틀 1',
        date: '2024.03.12',
        txt: '2024년 학술 활동 본문 내용입니다.',
      },
      {
        id: '24-2',
        images: ['/images/sub/img-academics-demo01.jpg', '/images/sub/img-academics-demo01.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2024 학술 활동 타이틀 2',
        date: '2024.07.05',
        txt: '2024년 학술 활동 본문 내용입니다.',
      },
      {
        id: '24-3',
        images: ['/images/sub/img-academics-demo01.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2024 학술 활동 타이틀 3',
        date: '2024.10.21',
        txt: '2024년 학술 활동 본문 내용입니다.',
      },
    ],
  },
  {
    year: 23,
    items: [
      {
        id: '23-1',
        images: ['/images/sub/img-academics-demo01.jpg', '/images/sub/img-academics-demo01.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2023 학술 활동 타이틀 1',
        date: '2023.02.10',
        txt: '2023년 학술 활동 본문 내용입니다.',
      },
      {
        id: '23-2',
        images: ['/images/sub/img-academics-demo01.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2023 학술 활동 타이틀 2',
        date: '2023.04.18',
        txt: '2023년 학술 활동 본문 내용입니다.',
      },
      {
        id: '23-3',
        images: [
          '/images/sub/img-academics-demo01.jpg',
          '/images/sub/img-academics-demo01.jpg',
          '/images/sub/img-academics-demo01.jpg',
        ],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2023 학술 활동 타이틀 3',
        date: '2023.08.01',
        txt: '2023년 학술 활동 본문 내용입니다.',
      },
      {
        id: '23-4',
        images: ['/images/sub/img-academics-demo01.jpg'],
        tag: "학술활동",
        tagClass: "academic",
        tit: '2023 학술 활동 타이틀 4',
        date: '2023.11.20',
        txt: '2023년 학술 활동 본문 내용입니다.',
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
                  setCurrentIndex((i) => Math.min(academicsByYear.length - 1, i + 1));
                  // scrollToSection();
                }}
              ></button>

              <button
                className="remote-btn next"
                onClick={() => {
                  setCurrentIndex((i) => Math.max(0, i - 1));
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
                        <div className="date">{item.date}</div>
                        <p className="txt">{item.txt}</p>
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
