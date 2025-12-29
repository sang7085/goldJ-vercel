'use client';
// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import CoreValueSection from '@/components/sub/CoreValueSection/page';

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

// hands section data
const pencilTxt = [
  <>피부를 디자인하는 일은</>,
  <>단순히 주사나 장비를 다루는 것을 넘어섭니다.</>,
  <>환자 한 분 한 분의 개성과 가치를 읽어내고</>,
  <>모든 전문성을 헌신하여 가장 빛나는 순간을 설계합니다.</>,
];

// philsophy section data
const philImgs = [
  {
    img: '/images/sub/img-philsophy01.jpg',
    imgMob: '/images/sub/img-philsophy01-mob.jpg',
  },
  {
    img: '/images/sub/img-philsophy02.jpg',
    imgMob: '/images/sub/img-philsophy02-mob.jpg',
  },
  {
    img: '/images/sub/img-philsophy03.jpg',
    imgMob: '/images/sub/img-philsophy03-mob.jpg',
  },
  {
    img: '/images/sub/img-philsophy04.jpg',
    imgMob: '/images/sub/img-philsophy04-mob.jpg',
  },
];

const philTxt = [
  {
    num: '1',
    tit: 'Gold Hyun Joo',
    hideTxt: (
      <>
        골드제이는 빛나는 피부를 위해 이현주 원장님이
        <br className="only-pc" /> 직접 진단하고 노하우 기반의 맞춤 솔루션을 제공합니다.
      </>
    ),
  },
  {
    num: '2',
    tit: 'Give Joy',
    hideTxt: (
      <>
        골드제이는 피부 변화를 통해 고객이 스스로를 사랑하고, <br className="only-pc" />
        행복한 삶을 누릴 수 있도록 돕습니다.
      </>
    ),
  },
  {
    num: '3',
    tit: 'Gift Justly',
    hideTxt: (
      <>
        당신의 피부와 삶이 함께 빛나도록,
        <br className="only-pc" /> 골드제이는 아름다움의 진심을 선물합니다.
      </>
    ),
  },
  {
    num: '4',
    tit: 'Gold J Clinic',
    hideTxt: (
      <>
        프리미엄 감각이 담긴 프라이빗 공간에서
        <br className="only-pc" /> 편안하고 안심할 수 있는 치료 환경을 제공합니다.
      </>
    ),
  },
];

// history section data
// const historyData = [
//   // 달마다 느는 구조
//   {
//     year: 2022,
//     // month: '03',
//     items: [
//       {
//         txt: ['골드제이의원 개원'],
//         img: '',
//       },
//     ],
//   },
//   {
//     year: 2023,
//     // month: '01',
//     items: [
//       {
//         txt: ['휴젤 프로토콜 개발센터 파트너 선정 & 바이리즌 심포지엄 SPEAKER'],
//         img: '',
//       },
//       {
//         txt: ['갈더마 GAIN KOREA 레스틸렌 필러 LMT SPEAKER'],
//         img: '/images/sub/img-history01.jpg',
//       },
//       {
//         txt: ['가로확장입술필러 커스텀 입술필러 프로그램 개발'],
//         img: '',
//       },
//       {
//         txt: ['필러 시술 월 500cc 돌파'],
//         img: '',
//       },
//     ],
//   },
//   {
//     year: 2024,
//     // month: '08',
//     items: [
//       {
//         txt: ['Atlas Aesthetics 저널 입술필러 집필'],
//         img: '',
//       },
//       {
//         txt: ['갈더마 레스틸렌입술 & 눈밑 Case Sharing 필러 대표 강연'],
//         img: '/images/sub/img-history02.jpg',
//       },
//       {
//         txt: ['갈더마 레스틸렌 아이라이트 런칭 심포지엄 런칭 멤버 아이라이트 SPEAKER'],
//         img: '/images/sub/img-history03.jpg',
//       },
//       {
//         txt: ['골드제이의원 이현주 대표원장, ‘탑어워즈 한국인물대상’ 수상'],
//         img: '',
//       },
//       {
//         txt: ['탑어워즈(Top Awards) 의료계·필러실리프팅부문 대상'],
//         img: '/images/sub/img-history04.jpg',
//       },
//       {
//         txt: ['브라이트아이즈 커스텀 눈밑시술 프로그램 개발'],
//         img: '',
//       },
//       {
//         txt: ['필러 시술 월 800cc 돌파'],
//         img: '',
//       },
//       {
//         txt: ['MBC 오늘N 입술노화편 자문 출연'],
//         img: '/images/sub/img-history05.jpg',
//       },
//       {
//         txt: ['콜라겐 센터 설립. 티베룩, 튠베룩 콜라겐 프로그램 개발 및 특허 상표권 등록'],
//         img: '',
//       },
//     ],
//   },
//   {
//     year: 2025,
//     // month: '08',
//     items: [
//       {
//         txt: ['필러 시술 월 1000cc 돌파'],
//         img: '',
//       },
//       {
//         txt: ['골드제이의원 확장개원'],
//         img: '/images/sub/img-history06.jpg',
//       },
//       {
//         txt: ['멀츠 벨로테로 BEC 선정 필러 가이드라인 시술법 공동 집필'],
//         img: '',
//       },
//       {
//         txt: ['멀츠 레디어스 트레이닝 센터 지정 및 MEX 라이브 세미나 진행'],
//         img: '/images/sub/img-history07.jpg',
//       },
//       {
//         txt: ['갈더마 "SKIN GALLERY“ 성수팝업 입술필러 대표 강연'],
//         img: '/images/sub/img-history08.jpg',
//       },
//       {
//         txt: ['갈더마 스킨부스터 런칭 멤버 참여 journey of glow SPEAKER'],
//         img: '/images/sub/img-history09.jpg',
//       },
//       {
//         txt: ['갈더마 스킨부스터 런칭 멤버 참여 journey of glow SPEAKER'],
//         img: '/images/sub/img-history09.jpg',
//       },
//       {
//         txt: ['커스텀 리프팅 프로그램 개발 (스캔 울쎄라 / 웜업 써마지)'],
//         img: '',
//       },
//       {
//         txt: ['바임 글로벌 쥬베룩 주피터 심포지엄 쥬베룩 강연'],
//         img: '/images/sub/img-history10.jpg',
//       },
//       {
//         txt: ['가로확장입술필러 터치업키스 특허 상표권 등록'],
//         img: '',
//       },
//       {
//         txt: ['갈더마 HERO NIGHT 입술필러 대표 강연'],
//         img: '/images/sub/img-history11.jpg',
//       },
//       {
//         txt: ['Atlas Aesthetics 저널 레스틸렌 스킨부스터 비탈라이트 스페셜 에디터'],
//         img: '/images/sub/img-history12.jpg',
//       },
//       {
//         txt: ['브라이트아이즈 특허 상표권 등록'],
//         img: '',
//       },
//       {
//         txt: ['멀츠 벨로테로 엑스퍼트 심포지엄 필러 대표 강연'],
//         img: '/images/sub/img-history13.jpg',
//       },
//     ],
//   },
// ];

const historyData = [
  {
    year: 25,
    pages: [
      [
        {
          year: 2025,
          img: '/images/sub/img-history25-01.jpg',
          txt: <>필러 시술 월 1000cc 돌파</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-02.jpg',
          txt: <>골드제이의원 확장개원</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-03.jpg',
          txt: <>멀츠 벨로테로 BEC 선정 필러 가이드라인 시술법 공동 집필</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-04.jpg',
          txt: <>멀츠 레디어스 트레이닝 센터 지정 및 MEX 라이브 세미나 진행</>,
        },
      ],
      [
        {
          year: 2025,
          img: '/images/sub/img-history25-05.jpg',
          txt: <>갈더마 "SKIN GALLERY“ 성수팝업 입술필러 대표 강연</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-06.jpg',
          txt: <>갈더마 스킨부스터 런칭 멤버 참여 journey of glow SPEAKER</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-07.jpg',
          txt: <>커스텀 리프팅 프로그램 개발 (스캔 울쎄라 / 웜업 써마지)</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-08.jpg',
          txt: <>바임 글로벌 쥬베룩 주피터 심포지엄 쥬베룩 강연</>,
        },
      ],
      [
        {
          year: 2025,
          img: '/images/sub/img-history25-09.jpg',
          txt: <>가로확장입술필러, 터치업키스 특허 상표권 등록</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-10.jpg',
          txt: <>갈더마 HERO NIGHT 입술필러 대표 강연</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-11.jpg',
          txt: <>Atlas Aesthetics 저널 레스틸렌 스킨부스터 비탈라이트 스페셜 에디터</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-12.jpg',
          txt: <>브라이트아이즈 특허 상표권 등록</>,
        },
      ],
      [
        {
          year: 2025,
          img: '/images/sub/img-history25-14.jpg',
          txt: <>멀츠 벨로테로 엑스퍼트 심포지엄 필러 대표 강연</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-15.jpg',
          txt: <>갈더마 레스틸렌 비탈라이트 그랜드런칭 심포지엄 강연</>,
        },
        {
          year: 2025,
          img: '/images/sub/img-history25-16.jpg',
          txt: <>2025 MERZ Golden Record Award <br /> 멀츠 ‘벨로테로’ 필러 부문-Accelerated Growth 수상</>,
        },
      ],
    ],
  },
  {
    year: 24,
    pages: [
      [
        {
          year: 2024,
          img: '/images/sub/img-history24-01.jpg',
          txt: <>Atlas Aesthetics 저널 입술필러 집필</>,
        },
        {
          year: 2024,
          img: '/images/sub/img-history24-02.jpg',
          txt: <>갈더마 레스틸렌 입술 & 눈밑 Case Sharing 필러 대표 강연</>,
        },
        {
          year: 2024,
          img: '/images/sub/img-history24-03.jpg',
          txt: <>골드제이의원 이현주 대표원장, ‘탑어워즈 한국인물대상’ 수상 | 탑어워즈(Top Awards) 의료계·필러실리프팅부문 대상</>,
        },
        {
          year: 2024,
          img: '/images/sub/img-history24-04.jpg',
          txt: <>갈더마 레스틸렌 아이라이트 런칭 심포지엄 런칭 멤버 아이라이트 SPEAKER</>,
        },
      ],
      [
        {
          year: 2024,
          img: '/images/sub/img-history24-05.jpg',
          txt: <>브라이트아이즈 커스텀 눈밑시술 프로그램 개발</>,
        },
        {
          year: 2024,
          img: '/images/sub/img-history24-06.jpg',
          txt: <>필러 시술 월 800cc 돌파</>,
        },
        {
          year: 2024,
          img: '/images/sub/img-history24-07.jpg',
          txt: <>MBC 오늘N 입술노화편 자문 출연</>,
        },
        {
          year: 2024,
          img: '/images/sub/img-history24-08.jpg',
          txt: <>콜라겐 센터 설립. 티베룩, 튠베룩 콜라겐 프로그램 개발 및 특허 상표권 등록</>,
        },
      ],
    ],
  },
  {
    year: 23,
    pages: [
      [
        {
          year: 2022,
          img: '/images/sub/img-history22-01.jpg',
          txt: <>골드제이의원 개원</>,
        },
        {
          year: 2023,
          img: '/images/sub/img-history23-01.jpg',
          txt: <>갈더마 GAIN KOREA 레스틸렌 필러 LMT SPEAKER</>,
        },
        {
          year: 2023,
          img: '/images/sub/img-history23-02.jpg',
          txt: <>휴젤 프로토콜 개발센터 파트너 선정 &  바이리즌 심포지엄 SPEAKER</>,
        },
        {
          year: 2023,
          img: '/images/sub/img-history23-03.jpg',
          txt: <>가로확장입술필러 커스텀 입술필러 프로그램 개발</>,
        },
      ],
      [
        {
          year: 2023,
          img: '/images/sub/img-history23-04.jpg',
          txt: <>필러 시술 월 500cc 돌파</>,
        },
      ]
    ],
  }
];

export default function ClinicPage() {
  const isDevice = useDevice();
  const swiperRef = useRef<any>(null);
  const hands = useRef<any>(null);

  // hands 관련
  const sectionRef = useRef<any>(null);
  const pin = useRef<any>(null);
  const liRefs = useRef<any>([]);
  const descRef = useRef<any>(null);

  // philsophy 관련
  const philsophySecRef = useRef<any>(null);
  const imgRefs = useRef<(HTMLElement | null)[]>([]);
  const infoRefs = useRef<(HTMLElement | null)[]>([]);

  // history 관련
  // const yearRef = useRef<any>(null);
  // const historyItemRefs = useRef<any[]>([]);

  // history type2
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = historyData.length;
  const currentYearData = historyData[currentIndex];

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // hands
  useEffect(() => {
    if (!sectionRef.current || !pin.current) return;

    const maskTween = gsap.to(pin.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          if (!pin.current) return;

          const progress = self.progress * 100;
          const current = 100 - progress;

          pin.current.style.maskPosition = `${current}% 0%`;
          pin.current.style.webkitMaskPosition = `${current}% 0%`;
        },
      },
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    liRefs.current.forEach((el: HTMLLIElement | null, i: number) => {
      if (!el) return;

      tl.to(
        el,
        {
          duration: 1,
          maskPositionX: '0',
        },
        i
      );
    });

    return () => {
      maskTween.scrollTrigger && maskTween.scrollTrigger.kill();
      maskTween.kill();
      tl.scrollTrigger && tl.scrollTrigger.kill();
      tl.kill();
    };
  }, []);

  // philsophy
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: philsophySecRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        // markers: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const total = imgRefs.current.length;
          const index = Math.floor(progress * total);

          infoRefs.current.forEach((el) => el?.classList.remove('active'));
          infoRefs.current[index]?.classList.add('active');
        },
      },
    });
    imgRefs.current.forEach((el, i) => {
      if (!el) return;
      tl.to(
        el,
        {
          duration: 1,
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        },
        i
      );
    });
  }, []);

  // history
  // useEffect(() => {
  //   if (!yearRef.current) return;

  //   const devicePointStart =
  //     isDevice === 'pc' ? 'top +=15%' : isDevice === 'tablet' ? 'top +=30%' : 'top +=30%';

  //   const devicePointEnd =
  //     isDevice === 'pc' ? 'bottom +=15%' : isDevice === 'tablet' ? 'bottom +=30%' : 'bottom +=30%';

  //   historyItemRefs.current.forEach((el: HTMLElement | null) => {
  //     if (!el) return;

  //     gsap.to(
  //       {},
  //       {
  //         scrollTrigger: {
  //           trigger: el,
  //           start: devicePointStart,
  //           end: devicePointEnd,
  //           onEnter: () => {
  //             const year = el.getAttribute('data-year');
  //             if (year && yearRef.current) {
  //               yearRef.current.textContent = year;
  //             }
  //           },
  //           onEnterBack: () => {
  //             const year = el.getAttribute('data-year');
  //             if (year && yearRef.current) {
  //               yearRef.current.textContent = year;
  //             }
  //           },
  //         },
  //       }
  //     );
  //   });
  // }, []);

  return (
    <>
      {/* sub intro section start */}
      <div className="tit-sec con-1440 sub-intro-section">
        <div className="content" data-aos="fade-up">
          <div className="left-box">
            <div className="tit-wrap">
              <div className="sub-tit">Gold J Clinic</div>
              <div className="tit">금손의 섬세한 디자인을 더하다.</div>
              <p className="txt">
                아름다운은 기술이 아닌 ‘금손닥터의 섬세한 노하우'로 완성됩니다.
                <br className="only-pc" />
                골드제이는 ‘금손의료진'의 정교한 디자인으로 당신의 아름다움을
                <br className="only-pc" />
                다시 설계합니다.
              </p>
            </div>
          </div>
          <div className="right-box">
            <div className="img-box">
              <Image
                src={'/images/sub/img-clinic01.jpg'}
                alt=""
                width={976}
                height={600}
                priority
                quality={90}
              />
            </div>
          </div>
        </div>
      </div>
      {/* sub intro section end */}
      {/* sub ability section start */}
      <div className="tit-sec con-1440 ability-section">
        <div className="content">
          <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="tit">
                Gold J, 기술을 [ <span>사용</span> ]하는 곳이 아닌
                <br />
                기술을 [ <span>만드는</span> ] 닥터가 시술하는 곳입니다.
              </div>
            </div>
            <div className="swiper-con">
              <Swiper
                className="ability-swiper"
                slidesPerView={'auto'}
                loop={true}
                loopAdditionalSlides={2}
                modules={[Navigation]}
                navigation={{
                  nextEl: '.next-btn',
                  prevEl: '.prev-btn',
                }}
              >
                <SwiperSlide>
                  <div className="img-box">
                    <Image
                      src={'/images/sub/img-ability01.jpg'}
                      alt=""
                      width={344}
                      height={340}
                      priority
                      quality={90}
                    />
                  </div>
                  <div className="info-box">
                    <div className="tit">레스틸렌 선정 공식 자문위원</div>
                    <p className="txt">
                      국내 최신 경향을 선도합니다. 가장 정확하고 <br />
                      효과적인 시술법을 가장 먼저, 가장 정확하게 <br />
                      적용하는 기술 리더십을 보유합니다.
                    </p>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="img-box">
                    <Image
                      src={'/images/sub/img-ability02.jpg'}
                      alt=""
                      width={344}
                      height={340}
                      priority
                      quality={90}
                    />
                  </div>
                  <div className="info-box">
                    <div className="tit">하이드라페이셜 공식 키닥터</div>
                    <p className="txt">
                      세계적인 필러 브랜드로부터 기술력과 안전성을 <br />
                      공식적으로 인정받았습니다.
                      <br />
                      최고 권위의 자문 경험은 곧 환자에게 적용되는 <br />
                      최고 수준의 안전 기준입니다.
                    </p>
                  </div>
                </SwiperSlide>
              </Swiper>
              <div className="swiper-btn">
                <button className="next-btn ability-btn"></button>
                <button className="prev-btn ability-btn"></button>
              </div>
            </div>
          </div>
          <div className="right-box" data-aos="fade-up">
            <div className="img-box">
              <Image
                src={'/images/sub/img-ability-doctor.png'}
                alt=""
                width={508}
                height={818}
                priority
                quality={90}
              />
            </div>
          </div>
        </div>
      </div>
      {/* sub ability section end */}
      {/* sub heritage section start */}
      <div className="tit-sec con-1440 heritage-section patb-300">
        <div className="left-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">The Heritage of Gold J Expertise</div>
            <div className="tit">Gold J 노하우의 원천</div>
            <p className="txt">
              전문성을 완성한 세 가지의 핵심 경력 <br />
              키닥터의 섬세함은 오랜 경험과 체계적인 <br />
              시스템 위에서 완성됩니다.
            </p>
          </div>
        </div>
        <div className="right-box" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-heritage.png'}
            alt=""
            width={954}
            height={344}
            priority
            quality={90}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-heritage-mob.png'}
            alt=""
            width={240}
            height={666}
            priority
            quality={90}
          />
        </div>
      </div>
      {/* sub heritage section end */}
      {/* sub letter section start */}
      <div className="letter-section" ref={sectionRef}>
        <div className="content">
          <div className="letter-img-box">
            <Image
              src={'/images/sub/img-letter-bg.png'}
              alt=""
              width={1090}
              height={739}
              priority
              quality={90}
            />
          </div>
          <div className="letter-wrap">
            <div className="img-box">
              <img src="/images/common/img-hands-on.png" alt="" className="path-out" ref={pin} />
              <img src="/images/common/img-hands-off.png" alt="" />
            </div>
            <div className="hr"></div>
            <ul className="path-txt">
              {pencilTxt.map((txt, i) => (
                <li key={i} ref={(el) => void (liRefs.current[i] = el)}>
                  {txt}
                </li>
              ))}
            </ul>
            <div className="desc" ref={descRef}>
              골드제이 의료진 일동
            </div>
          </div>
        </div>
      </div>
      {/* sub letter section end */}
      {/* sub Philsophy section start */}
      <div className="philsophy-section" ref={philsophySecRef}>
        <div className="content">
          <div className="left-box">
            <div className="img-scrub">
              {philImgs.map((item, i) => (
                <div className="img-box" key={i} ref={(el) => void (imgRefs.current[i] = el)}>
                  <Image
                    className="only-pc"
                    src={item.img}
                    alt=""
                    width={849}
                    height={944}
                    priority
                    quality={90}
                  />
                  <Image
                    className="only-mob"
                    src={item.imgMob}
                    alt=""
                    width={375}
                    height={678}
                    priority
                    quality={90}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="right-box">
            <div className="tit-wrap">
              <div className="sub-tit">Gold J’s Philsophy</div>
              <div className="tit">골드제이의 철학</div>
              <p className="txt">: 고객의 삶을 빛내는 네 가지 약속</p>
            </div>
            <ul className="info-wrap">
              {philTxt.map((item, i) => (
                <li
                  className={`info-list ${i === 0 ? 'active' : ''}`}
                  key={i}
                  ref={(el) => void (infoRefs.current[i] = el)}
                >
                  <div className="num-tit">
                    <div className="num">{item.num}</div>
                    <div className="tit">{item.tit}</div>
                  </div>
                  <div className="hide-txt">{item.hideTxt}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {/* sub Philsophy section end */}
      {/* sub Specialty section start */}
      <div className="tit-sec con-1440 specialty-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Gold J Specialty</div>
          <div className="tit">
            황금비율 디자인,
            <br className="only-mob" /> 정교함이 만든 자연스러움
          </div>
          <p className="txt">
            우리는 얼굴을 채우지 않습니다.
            <br className="only-mob" /> 흐름과 균형을 디자인합니다.
          </p>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="content-list">
            <div className="img-box">
              <Image
                className="only-pc"
                src={'/images/sub/img-specialty01.jpg'}
                alt=""
                width={200}
                height={400}
                priority
                quality={90}
              />
              <Image
                className="only-mob"
                src={'/images/sub/img-specialty01-mob.jpg'}
                alt=""
                width={335}
                height={130}
                priority
                quality={90}
              />
            </div>
            <div className="info-box">
              <div className="tit">필러, 보톡스, 리프팅</div>
              <p className="txt">숫자가 아닌 감각으로 황금비율을 완성합니다.</p>
            </div>
          </div>
          <div className="content-list">
            <div className="img-box">
              <Image
                className="only-pc"
                src={'/images/sub/img-specialty02.jpg'}
                alt=""
                width={200}
                height={400}
                priority
                quality={90}
              />
              <Image
                className="only-mob"
                src={'/images/sub/img-specialty02-mob.jpg'}
                alt=""
                width={335}
                height={130}
                priority
                quality={90}
              />
            </div>
            <div className="info-box">
              <div className="tit">
                자연스러운 볼륨, <br className="only-pc" />
                부드러운 인상
              </div>
              <p className="txt">그 속에 숨은 정교함이 Gold J의 기술입니다.</p>
            </div>
          </div>
          <div className="content-list">
            <div className="img-box">
              <Image
                className="only-pc"
                src={'/images/sub/img-specialty03.jpg'}
                alt=""
                width={200}
                height={400}
                priority
                quality={90}
              />
              <Image
                className="only-mob"
                src={'/images/sub/img-specialty03-mob.jpg'}
                alt=""
                width={335}
                height={130}
                priority
                quality={90}
              />
            </div>
            <div className="info-box">
              <div className="tit">정품, 정량, 정밀</div>
              <p className="txt">세 가지의 원칙으로 신뢰를 빚습니다.</p>
            </div>
          </div>
        </div>
      </div>
      {/* sub Specialty section end */}
      {/* sub History section start */}
      {/* <div className="history-section con-1440">
        <div className="content">
          <div className="year-wrap">
            <div className="tit-wrap">
              <div className="year">
                <span ref={yearRef}>2023</span>
              </div>
              <div className="sub-tit">The History of Gold J Clinic</div>
            </div>
            <div className="line"></div>
          </div>
          <div className="info">
            {historyData.map((item, i) => (
              <div
                className="item-list"
                data-year={item.year}
                ref={(el) => {
                  historyItemRefs.current[i] = el;
                }}
                key={i}
              >
                <div className="info-box">
                  {item.items.map((block, j) => (
                    <div className="info-list" key={j}>
                      {block.txt.map((txtItem, k) => (
                        <div className="txt" key={k}>
                          {txtItem}
                        </div>
                      ))}

                      {block.img && (
                        <div className="img-box">
                          <Image src={block.img} alt="" width={640} height={400} priority quality={90} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}
      {/* coreValue section start */}
      <div className="tit-sec con-1440 core-value-section" data-aos="fade-up">
        <div className="tit-wrap only-mob">
          <div className="sub-tit">Core Values of Gold J Clinic</div>
          <div className="tit">골드제이의원의 핵심가치</div>
        </div>
        <div className="content">
          <CoreValueSection />
        </div>
      </div>
      {/* coreValue section end */}
      <div className="history-section con-1440 tit-sec type2">
        <div className="tit-wrap">
          <div className="sub-tit">Gold J History</div>
          <div className="tit">
            골드제이는 멈추지 않는 연구로, <br />
            오늘도 새로운 기록을 이어갑니다.
          </div>
        </div>
        <div className="content">
          <div className="roll-con">
            <div className="btn-date">
              <div className="year">
                <p>20</p>
                <div
                  className="rolling-wrap"
                  style={{
                    transform: `translateY(-${currentIndex * 100}%)`,
                  }}
                >
                  {historyData.map((item, index) => (
                    <span key={index}>{item.year}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="remote-btn-wrap">
              <button
                className="remote-btn prev"
                onClick={() => {
                  setCurrentIndex((prev) => (prev - 1 + total) % total);
                }}
              ></button>

              <button
                className="remote-btn next"
                onClick={() => {
                  setCurrentIndex((prev) => (prev + 1) % total);
                }}
              ></button>
            </div>
          </div>
          <div className="history-con">
            <div className="history-box">
              {currentYearData?.pages.map((page, pageIndex) => (
                <div className="item-list" key={pageIndex}>
                  {page.map((item, i) => (
                    <div className="item" key={i}>
                      <div className="item-info">
                        <div className="tit">{item.year}</div>

                        <div className="img-box">
                          <Image src={item.img} alt="" width={280} height={170} quality={90} />
                        </div>

                        <p className="txt">{item.txt}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* sub History section end */}
      {/* Brand Message section start */}
      <div className="brand-message-section con-1440">
        <div className="tit-wrap">
          <div className="tit">
            당신의 가장 빛나는 순간,
            <br /> 지금 골드제이에서
          </div>
          <p className="txt">
            당신의 가장 빛나는 순간을 지금, Gold J에서 만나보세요. 한 사람의 얼굴을 넘어, 한 사람의
            자신감을 디자인합니다. 오늘의 선택이 내일의 황금빛 변화를 만듭니다. 지금 바로 1:1 맞춤
            상담을 예약하세요.
          </p>
        </div>
        <div className="img-box">
          <Image
            className="only-pc"
            src={'/images/sub/img-brand-message.jpg'}
            alt=""
            width={1440}
            height={532}
            quality={90}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-brand-message-mob.jpg'}
            alt=""
            width={332}
            height={356}
            quality={90}
          />
        </div>
      </div>
      {/* Brand Message section end */}
    </>
  );
}
