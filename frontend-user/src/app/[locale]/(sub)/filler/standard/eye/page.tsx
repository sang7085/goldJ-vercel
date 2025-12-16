'use client';

// component
import SubCardSection from '@/components/sub/SubCardSection/page';
import SubAccordionSection from '@/components/sub/SubAccordionSection/page';
import DragImage from '@/components/sub/DragImage/page';
import HandsSwiper from '@/components/sub/HandsSwiper/page';
import SubMaskSection from '@/components/sub/SubMaskSection/page';
import SynergySwiper from '@/components/sub/SynergySwiper/page';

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

// drag section data
const dragData = [
  {
    afterImg: "/images/sub/img-drag-after-eye.jpg",
    beforeImg: "/images/sub/img-drag-before-eye.jpg",
  }
]

// card section data
const cards = [
  {
    title: '피로한 인상 개선 및 다크서클 완화',
    txt: (
      <>
        꺼진 부위를 자연스럽게 채워 눈 밑 그림자와 다크서클이 <br/>
        완화되어 생기 있는 인상으로 변화합니다.
      </>
    ),
    img: '/images/sub/img-eye-card01.jpg',
  },
  {
    title: '자연스럽고 매끄러운 볼륨 회복',
    txt: (
      <>
        레스틸렌 특유의 부드럽고 유연한 젤 입자가<br/>
        피부 조직과 자연스럽게 결합되어 표면이 매끄럽습니다.
      </>
    ),
    img: '/images/sub/img-eye-card02.jpg',
  },
  {
    title: '통증과 부기 최소화',
    txt: (
      <>
        국소마취 성분이 포함되어 있으며,<br/>
        미세 캐뉼라를 사용해 멍과 부기 발생을 줄입니다.
      </>
    ),
    img: '/images/sub/img-eye-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '눈밑 함몰 부위',
    subTit: 'Tear Trough',
    txt: <>피부와 근막 사이의 꺼진 부위를 자연스럽게 채워 그림자 개선과 탄력 복원을 동시에 실현합니다.</>,
    img: '/images/sub/img-mask-tear-trough.png',
    pos: {
      pc: { top: '22.3rem', right: '14rem',},
      tablet: { top: '11.5rem', right: '7rem',},
    },
  },
  {
    id: '2',
    tit: '입광대 하부',
    subTit: 'Infraorbital Area',
    txt: <>눈 밑과 볼의 경계선을 매끄럽게 연결해 피로감이 덜하고 부드러운 인상을 만듭니다.</>,
    img: '/images/sub/img-mask-infraorbital-area.png',
    pos: {
      pc: { top: '25.2rem', left: '14.5rem' },
      tablet: { top: '12.6rem', left: '7rem' },
    },
  }
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    tab: '초음파 진단 및 디자인 설계',
    txt: (
      <>눈 밑 지방 패드, 근육층, 혈관 분포를 확인하고 필러 주입 깊이와 위치를 1:1 맞춤 설계합니다.</>
    ),
  },
  {
    num: '2',
    tab: '마취 및 캐뉼라 주입',
    txt: (
      <>리도카인이 포함된 레스틸렌 필러를 사용하며, 미세 캐뉼라로 눈 밑 부위에 정밀하게 주입합니다.</>
    ),
  },
  {
    num: '3',
    tab: '볼륨 및 라인 조정',
    txt: (
      <>꺼진 부위를 자연스럽게 채운 후 눈 밑–광대 라인의 이음새를 부드럽게 정리합니다.</>
    ),
  },
  {
    num: '4',
    tab: '쿨링 및 진정 관리',
    txt: (
      <>시술 후 열감이나 붓기를 최소화하여 빠르게 안정된 결과를 유지할 수 있습니다.</>
    ),
  },
];

// accordion section data
const accordionData = {
  title: 'Restylane',
  // 영문일때 subTitEn, 한글일 때 subTitKo
  subTitKo: '글로벌 스탠다드 필러, 레스틸렌의 안전성',
  image: '/images/sub/img-acco-restulane.png',
  items: [
    {
      num: '1.',
      title: '눈밑 전용 필러 중 유일한 미국 FDA 승인 ',
      txt: (
        <>
          글로벌 기준의 안전성과 품질을 인정받은 프리미엄 히알루론산 필러로, 
          오랜 임상 데이터를 통해 신뢰성을 확보했습니다.
        </>
      ),
    },
    {
      num: '2.',
      title: '부드러운 입자감으로 눈밑·입가 등 얇은 피부에 적합',
      txt: (
        <>
          입자 크기가 세밀하고 균일하여 얇은 피부층에도 자연스럽게 스며들며, 경계감 없이 매끄러운 결과를 제공합니다.
        </>
      ),
    },
    {
      num: '3.',
      title: '시술 후 부어오르는 현상 최소화',
      txt: (
        <>
          눈밑은 조직이 얇아 붓기와 뭉침에 취약합니다. 아이라이트는 물을 많이 끌어당기는 성질을 최소화하여 시술 후 띠처럼 부어오르는 현상이 매우 적습니다.
        </>
      ),
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-eye01.jpg',
    tit: '초음파 기반 1:1 맞춤 디자인 시술',
    txt: (
      <>
        눈 밑 지방, 근육, 혈관을 사전에 초음파로 확인해
        안전하게 주입하며, 불필요한 붓기나 멍을 최소화합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-eye02.jpg',
    tit: '숙련된 의료진의 미세 볼륨 조절 기술',
    txt: (
      <>
        눈 밑 피부는 얇고 예민하기 때문에
        단 0.01cc 단위로 조절하여 자연스러운 결과를 구현합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-eye03.jpg',
    tit: '경계 없는 자연스러운 연결감',
    txt: (
      <>
        눈 밑과 볼 경계가 매끄럽게 이어져
        메이크업 시에도 필러 자국이 드러나지 않습니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-eye04.jpg',
    tit: '안전성과 만족도가 높은 프리미엄 레스틸렌 사용',
    txt: (
      <>
        입자 크기, 점도, 유연성을 부위별로 세밀히 선택해
        장기적으로도 이물감 없는 안정적인 결과를 제공합니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '눈 밑이 꺼져 피로하고 나이 들어 보이는 분',
    txt: <>자연스러운 볼륨 보정으로 생기 있는 인상을 되찾고 싶은 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '다크서클로 인한 그늘진 인상을 완화하고 싶은 분',
    txt: <>눈 밑 함몰을 채워 눈가 주변이 밝아지길 원하는 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '수술 없이 간단히 눈 밑 라인을 개선하고 싶은 분',
    txt: <>절개 없이도 매끄럽고 자연스러운 결과를 원하시는 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '필러의 이물감이나 부작용이 걱정되는 분',
    txt: <>검증된 레스틸렌 제품으로 안전하게 시술받고 싶은 분께 적합합니다.</>,
  },
];

// core-value section data
const coreValueData = [
  {
    iconImg: '/images/sub/icon-core-value01.svg',
    img: '/images/sub/img-core-value01.jpg',
    imgMob: '/images/sub/img-core-value01-mob.jpg',
    tit: '1. 황금비율을 향한 원장님의 진심 어린 1:1 디자인',
    txt: (
      <>
        골드제이 원장님은 고객님의 이야기를 경청하고, 얼굴 윤곽, 표정 습관, 노화 패턴 등을 손수
        파악하여 황금비율에 가까운 맞춤 디자인을 직접 설계합니다.
      </>
    ),
  },
  {
    iconImg: '/images/sub/icon-core-value02.svg',
    img: '/images/sub/img-core-value02.jpg',
    imgMob: '/images/sub/img-core-value02-mob.jpg',
    tit: '2. 눈에 보이는 과학적 정밀 시스템',
    txt: (
      <>
        골드제이는 감(感)에 의존하지 않습니다. 초음파를 비롯한 전문 진단 장비를 활용하여 피부 속
        상태를 정확하게 측정합니다.
      </>
    ),
  },
  {
    iconImg: '/images/sub/icon-core-value03.svg',
    img: '/images/sub/img-core-value03.jpg',
    imgMob: '/images/sub/img-core-value03-mob.jpg',
    tit: '3. 안전하고 섬세한 시술로 완성하는 자연스러운 결과',
    txt: (
      <>
        진단과 디자인이 아무리 좋아도 시술이 섬세하지 못하면 부자연스럽습니다. 골드제이 원장님은
        정밀 진단 데이터를 바탕으로 오차 없는 정교한 테크닉을 적용합니다.
      </>
    ),
  },
];

export default function EyeFillerPage() {
  const isDevice = useDevice();
  const swiperRef = useRef<any>(null);
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tabActiveIndex, setTabActiveIndex] = useState(0);

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // hands section
  useEffect(() => {
    gsap.to(hands.current, {
      maskPosition: 0,
      scrollTrigger: {
        trigger: handsSec.current,
        start: 'top center',
      },
    });
  }, []);

  return (
    <>
      {/* drag section start */}
      <div className={`tit-sec drag-section`}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">About Eye filler</div>
          <div className="tit">커스텀 눈밑필러란?</div>
          <p className="txt">
            눈밑필러는 단순히 ‘꺼진 부위를 채우는 시술’이 아닙니다. 눈밑의 함몰, 다크서클, 잔주름, 피로해 보이는 인상을 개선하기 위해<br/>
            피부 두께 · 지방층 · 근육 구조를 정밀하게 고려한 입체적인 디자인 필러 시술입니다 골드제이의 커스텀 눈밑필러는<br/>
            개인의 눈 밑 구조, 피부 두께, 혈관 분포를 초음파로 분석한 뒤 필러의 종류 · 양 · 주입 깊이를 세밀하게 조정하는 1:1 맞춤 시술입니다.<br/>
            레스틸렌 필러의 부드럽고 유연한 젤 구조를 활용해 자연스러운 볼륨 회복 + 매끄러운 라인 보정 + 이물감 없는 결과를 완성합니다.
          </p>
        </div>
        <DragImage data={dragData} />
      </div>
      {/* drag section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Eye filler</div>
          <div className="tit">커스텀 눈밑필러의  장점</div>
        </div>
        <div className={`card-wrap col-${cards.length}`} data-aos="fade-up">
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
      {/* card section end */}
      {/* mask section start */}
      <div className="tit-sec sub-mask-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Eye filler Treatment</div>
          <div className="tit">커스텀 눈밑필러 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Eye Filler Eye Filler Eye Filler Eye Filler</div>
            <div className="item">Eye Filler Eye Filler Eye Filler Eye Filler</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Eye filler Treatment Process</div>
          <div className="tit">커스텀 눈밑필러 시술 과정</div>
        </div>
        {isDevice === 'pc' || isDevice === 'tablet' ? (
          <>
            {/* pc, tablet */}
            <div className="tab-con" data-aos="fade-up">
              <div className="tab-btn-wrap">
                {tabProcessData.map((item, i) => (
                  <div
                    className={`btn-list ${tabActiveIndex === i ? 'active' : ''}`}
                    key={i}
                    onClick={() => setTabActiveIndex(i)}
                  >
                    <div className="num">
                      <span>{item.num}</span>
                    </div>
                    <button className="tab-btn">{item.tab}</button>
                  </div>
                ))}
              </div>
              <div className="tab-content">
                {tabProcessData.map((item, i) => (
                  <p className={`txt ${tabActiveIndex === i ? 'active' : ''}`} key={i}>
                    {item.txt}
                  </p>
                ))}
              </div>
              <div className="img-box">
                <Image src={'/images/sub/img-sub-process01.jpg'} alt="" width={1440} height={520} />
              </div>
            </div>
          </>
        ) : (
          <>
            {/* mobile */}
            <div className="content" data-aos="fade-up">
              <div className="txt-box">
                {tabProcessData.map((item, i) => (
                  <div className="txt-list" key={i}>
                    <div className="num">{item.num}</div>
                    <div className="tit">{item.tab}</div>
                    <div className="txt">{item.txt}</div>
                  </div>
                ))}
              </div>
              <div className="img-box">
                <Image
                  src={'/images/sub/img-sub-process-mob01.jpg'}
                  alt=""
                  width={333}
                  height={220}
                />
              </div>
            </div>
          </>
        )}
      </div>
      {/* tab text section end */}
      {/* accordion section start */}
      <div className="tit-sec accordion-section">
        <div className="content" data-aos="fade-up">
          <SubAccordionSection data={accordionData} />
        </div>
      </div>
      {/* accordion section end */}
      {/* hands section start */}
      <div className="tit-sec hands-section" ref={handsSec}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Gold J Eye filler Speciality</div>
          <div className="tit">
            골드제이 <br />
            커스텀 눈밑필러의 <br />
            특별함
          </div>
          <div className="img-box">
            <img src="/images/common/img-hands-on.png" alt="" className="path-out" ref={hands} />
            <img src="/images/common/img-hands-off.png" alt="" />
          </div>
        </div>
        <div className="content" data-aos="fade-up">
          <HandsSwiper data={handsData} />
        </div>
      </div>
      {/* hands section start */}
      {/* recommend section start */}
      <div className="tit-sec recommend-section">
        <div className="content" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Gold J Eye filler</div>
            <div className="tit">커스텀 눈밑필러 이런 분들께 권장합니다.</div>
          </div>
          <div className="info-wrap">
            {recommendData.map((item, i) => (
              <div className="info-list" key={i}>
                <div className="num">
                  <span>{item.num}</span>
                </div>
                <div className="txt-wrap">
                  <div className="tit">{item.tit}</div>
                  <p className="txt">{item.txt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image src={'/images/sub/img-sub-recommend.jpg'} alt="" width={488} height={620} />
        </div>
      </div>
      {/* recommend section end */}
      {/* balance section start */}
      <div className="tit-sec balance-section">
        <div className="left-box" data-aos="fade-up">
          <div className="img-box">
            <Image src={'/images/sub/img-sub-balance01.jpg'} alt="" width={610} height={680} />
          </div>
        </div>
        <div className="right-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">More Balanced Beauty</div>
            <div className="tit">
              완성도를 더하는 시너지 조합
              <br /> GJ 밸런스 시술 추천
            </div>
          </div>
          <Swiper className="balance-swiper" slidesPerView={'auto'}>
            <SwiperSlide className="balance-list">
              <Link href="/ko/filler/standard/lip">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-lip.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">가로 확장 입술 필러</div>
                  <p className="txt">
                  눈밑 필러와 함께하면 얼굴 상·하부의 균형이 맞춰져 보다 또렷하고 자연스러운 동안 효과를 기대할 수 있습니다.
                  </p>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide className="balance-list">
              <Link href="/ko/filler/standard/ear">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-ear.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">엘프 귀필러</div>
                  <p className="txt">
                    눈밑 필러와 함께하면 정면·측면 모두에서 균형이 맞춰져 전체 인상이 더욱 부드럽고 입체적으로 보이는 효과를 기대할 수 있습니다. 
                  </p>
                </div>
              </Link>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
      {/* balance section end */}
      {/* coreValue section start */}
      <div className="tit-sec core-value-section" data-aos="fade-up">
        <div className="tit-wrap only-mob">
          <div className="sub-tit">Core Values of Gold J Clinic</div>
          <div className="tit">골드제이의원의 핵심가치</div>
        </div>
        <div className="content">
          <Swiper
            modules={[EffectFade, Pagination, Navigation]}
            className="coreval-swiper"
            effect="fade"
            fadeEffect={{ crossFade: true }}
            slidesPerView={1}
            navigation={{
              nextEl: '.btn-next',
              prevEl: '.btn-prev',
            }}
          >
            {coreValueData.map((item, i) => (
              <SwiperSlide className="coreval-list" key={i}>
                <div className="left-box box-area">
                  <div className="img-box">
                    <Image
                      src={`${isDevice === 'pc' ? item.img : item.imgMob}`}
                      alt=""
                      width={832}
                      height={539}
                    />
                  </div>
                </div>
                <div className="right-box box-area">
                  <div className="tit-wrap only-pc">
                    <div className="sub-tit">Core Values of Gold J Clinic</div>
                    <div className="tit">골드제이의원의 핵심가치</div>
                  </div>
                  <div className="img-box">
                    <Image src={item.iconImg} alt="" fill />
                  </div>
                  <div className="txt-box">
                    <div className="tit">{item.tit}</div>
                    <p className="txt">{item.txt}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
            <div className="btn-wrap">
              <button className="btn-prev"></button>
              <button className="btn-next"></button>
            </div>
          </Swiper>
        </div>
      </div>
      {/* coreValue section end */}
      {/* review section start */}
      <div className="tit-sec review-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Before & After</div>
        </div>
        <div className="content" data-aos="fade-up">
          <Swiper className="review-swiper" slidesPerView={'auto'}>
            <SwiperSlide className="review-list login">
              <button>
                <div className="img-box">
                  <div className="before">
                    <Image
                      src={'/images/sub/img-review-before-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image
                      src={'/images/sub/img-review-after-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                </div>
                <div className="info-box">
                  <div className="tit">시그니처 리프팅</div>
                </div>
              </button>
            </SwiperSlide>
            <SwiperSlide className="review-list">
              <button>
                <div className="img-box">
                  <div className="before">
                    <Image
                      src={'/images/sub/img-review-before-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image
                      src={'/images/sub/img-review-after-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                </div>
                <div className="info-box">
                  <div className="tit">시그니처 리프팅</div>
                </div>
              </button>
            </SwiperSlide>
            <SwiperSlide className="review-list">
              <button>
                <div className="img-box">
                  <div className="before">
                    <Image
                      src={'/images/sub/img-review-before-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image
                      src={'/images/sub/img-review-after-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                </div>
                <div className="info-box">
                  <div className="tit">시그니처 리프팅</div>
                </div>
              </button>
            </SwiperSlide>
          </Swiper>
          <button className="primary-btn big center"><span>비포 & 애프터 전체보기</span></button>
        </div>
      </div>
      {/* review section end */}
    </>
  );
}
