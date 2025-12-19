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
    afterImg: "/images/sub/img-drag-after-ear.jpg",
    beforeImg: "/images/sub/img-drag-before-ear.jpg",
  }
]

// card section data
const cards = [
  {
    title: '작고 입체적인 얼굴 윤곽 효과',
    txt: (
      <>
        귀 상단의 라인을 높여주면 측면 윤곽이 매끄럽게 정리되어<br/>
        얼굴이 더 작고 입체적으로 보이는 시각적 효과가 있습니다.
      </>
    ),
    img: '/images/sub/img-ear-card01.jpg',
  },
  {
    title: '절개 없는 간편한 비수술 시술',
    txt: (
      <>
        히알루론산 필러를 주입하는 방식으로 진행되어<br/>
        흉터나 출혈, 긴 회복 기간의 부담이 없습니다.
      </>
    ),
    img: '/images/sub/img-ear-card02.jpg',
  },
  {
    title: '맞춤형 귀 라인 디자인',
    txt: (
      <>
        얼굴형, 귓불 크기, 좌우 비대칭 등을 분석하여<br/>
        각 개인의 균형에 맞춘 1:1 디자인으로 시술이 가능합니다.
      </>
    ),
    img: '/images/sub/img-ear-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '귀 상단 라인',
    subTit: 'Helix Line',
    txt: <>피부와 근막 사이의 꺼진 부위를 자연스럽게 채워 그림자 개선과 탄력 복원을 동시에 실현합니다.</>,
    img: '/images/sub/img-mask-face.png',
    pos: {
      pc: { top: '22.3rem', right: '14rem',},
      tablet: { top: '11.5rem', right: '7rem',},
    },
  },
  {
    id: '2',
    tit: '귀 끝 부분',
    subTit: 'Upper Tip',
    txt: <>귀 끝을 살짝 세워 얼굴형이 더 작고 또렷해 보이도록 디자인합니다.</>,
    img: '/images/sub/img-mask-forehead.png',
    pos: {
      pc: { top: '28.2rem', left: '21.5rem' },
      tablet: { top: '14.1rem', left: '10.8rem' },
    },
  },
  {
    id: '3',
    tit: '귀 앞 연결부',
    subTit: 'Scapha or Root',
    txt: <>얼굴 방향으로 이어지는 라인을 보완해 자연스럽고 부드러운 귀의 흐름을 완성합니다.</>,
    img: '/images/sub/img-mask-forehead.png',
    pos: {
      pc: { top: '24.2rem', left: '19.5rem' },
      tablet: { top: '12.1rem', left: '9.7rem' },
    },
  },
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    tab: '디자인 및 귀 라인 측정',
    txt: (
      <>귀의 높이, 좌우 균형, 얼굴 비율을 고려해 필러 주입 위치와 각도를 설계합니다.</>
    ),
  },
  {
    num: '2',
    tab: '국소마취 후 필러 주입',
    txt: (
      <>리도카인이 함유된 히알루론산 필러를 사용해 통증을 최소화하고 캐뉼라를 이용해 정밀하게 주입합니다.</>
    ),
  },
  {
    num: '3',
    tab: '형태 정리 및 안정화',
    txt: (
      <>필러가 귀 윤곽을 따라 자연스럽게 자리 잡도록 정돈 후 쿨링으로 붓기와 열감을 완화합니다.</>
    ),
  },
  {
    num: '4',
    tab: '회복 및 관리',
    txt: (
      <>시술 직후에도 귀 모양의 변화를 바로 확인할 수 있으며, 부기나 멍은 2~3일 내 자연스럽게 완화됩니다.</>
    ),
  },
];

// accordion section data
const accordionData = {
  titleKo: '가로확장 입술 필러 종류',
  // 영문일때 subTitEn, 한글일 때 subTitKo
  subTitEn: 'Types of Lip Fillers',
  // tab 있을 때 start
  tabs: ['더 채움', '레스틸렌'],
  images: ['/images/sub/img-acco-chaeum.png', '/images/sub/img-acco-restulane.png'],
  // tab 있을 때 end
  tabList: [
    {
      items: [
        {
          num: '1.',
          title: '체내에서 자연스럽게 분해되는 히알루론산 성분',
          txt: (
            <>인체 친화적인 성분으로 구성되어 시간이 지나면 자연스럽게 흡수되며, 반복 시술에도 안전합니다.</>
          ),
        },
        {
          num: '2.',
          title: '한국 식품의약품안전처(MFDS)에서 입증받은 안전한 필러',
          txt: (
            <>국내 공식 인증을 받은 제품으로, 안정성과 품질이 검증되어 안심하고 시술할 수 있습니다.</>
          ),
        },
        {
          num: '3.',
          title: '짧은 시간동안 시술이 가능하고 붓기와 염증이 적은 필러',
          txt: (
            <>점탄성이 부드럽고 조직 적응력이 높아 시술 후 부기나 멍이 적고 빠른 회복이 가능합니다.</>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '미국 FDA 승인 및 국내 식약처 허가 완료',
          txt: (
            <>글로벌 기준의 안전성과 품질을 인정받은 프리미엄 히알루론산 필러로, 오랜 임상 데이터를 통해 신뢰성을 확보했습니다.</>
          ),
        },
        {
          num: '2.',
          title: '부드러운 입자감으로 눈밑·입가 등 얇은 피부에 적합',
          txt: (
            <>입자 크기가 세밀하고 균일하여 얇은 피부층에도 자연스럽게 스며들며, 경계감 없이 매끄러운 결과를 제공합니다.</>
          ),
        },
        {
          num: '3.',
          title: '리도카인(국소마취제) 함유로 통증을 줄이고 시술 중 불편감 최소화',
          txt: (
            <>시술 시 통증과 자극을 최소화해 민감한 부위에서도 편안하게 시술받을 수 있습니다.</>
          ),
        },
      ],
    }
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-ear01.jpg',
    tit: '1:1 맞춤 귀 디자인 시술',
    txt: (
      <>
        귀의 형태, 길이, 각도를 세밀하게 분석해
        얼굴형과 자연스럽게 어우러지는 라인을 완성합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-demo.jpg',
    tit: '세밀한 주입 기술',
    txt: (
      <>
        귀는 혈관과 신경이 얇고 민감한 부위로,
        숙련된 의료진이 정확한 깊이와 각도를 유지하며 시술합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-ear03.jpg',
    tit: '자연스러운 유지력과 부드러운 결과',
    txt: (
      <>
        히알루론산 필러의 유연성을 활용해 6~12개월 동안 
        안정적이고 자연스러운 라인을 유지합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-ear04.jpg',
    tit: '안전하고 부담 없는 시술',
    txt: (
      <>
        절개나 봉합 없이 주사로 진행되며,
        시술 직후에도 자연스러운 변화를 바로 확인할 수 있습니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '귀가 작거나 평평해 얼굴형이 밋밋해 보이는 분',
    txt: <>귀의 상단 라인을 세워 입체감을 더하고 얼굴 윤곽을 정돈하고 싶은 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '얼굴 옆선을 정리해 작고 입체적인 인상을 원하는 분',
    txt: <>측면에서 보이는 윤곽선을 부드럽고 세련되게 바꾸고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '절개 없이 간단한 윤곽 보정을 원하는 분',
    txt: <>비수술 방식으로 부담 없이 인상 변화를 원하는 분께 알맞습니다.</>,
  },
  {
    num: '4',
    tit: '과하지 않은 자연스러운 변화와 유지력을 원하는 분',
    txt: <>히알루론산 필러의 부드러운 질감으로 자연스러운 결과를 기대하는 분께 적합합니다.</>,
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

export default function EarFillerPage() {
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
          <div className="sub-tit">About Ear filler</div>
          <div className="tit">엘프 귀 필러란?</div>
          <p className="txt">
            골드제이 엘프 귀 필러는 <br/>
            히알루론산 필러를 귀 상단(헬릭스, Helix) 라인에 주입하여 귀의 곡선을 자연스럽게 세우고, 부드럽게 뻗은 엘프형 윤곽을 완성합니다.<br/>
            얼굴 옆선이 정돈되어 보이고, 측면 윤곽이 세련되게 바뀌는 효과로 관심이 높은 트렌디 리프팅 포인트 시술입니다.
          </p>
        </div>
        <DragImage data={dragData} />
      </div>
      {/* drag section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Ear filler</div>
          <div className="tit">엘프 귀 필러의 장점</div>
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
          <div className="sub-tit">Ear filler Treatment</div>
          <div className="tit">엘프 귀 필러 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          {/* 측면일 때 클래스 부여 */}
          <SubMaskSection data={maskData} tabMenuClass="side-face" />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Ear Filler Ear Filler Ear Filler Ear Filler</div>
            <div className="item">Ear Filler Ear Filler Ear Filler Ear Filler</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Ear filler Treatment Process</div>
          <div className="tit">엘프 귀 필러 시술 과정</div>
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
            엘프 귀 필러의 <br />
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
            <div className="sub-tit">Gold J Ear filler</div>
            <div className="tit">엘프 귀 필러 이런 분들께 권장합니다.</div>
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
                  엘프 귀 필러와 함께하면 측면·정면 라인이 자연스럽게 연결되며 전체 인상이 한층 더 균형 있고 세련되게 완성됩니다.
                  </p>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide className="balance-list">
              <Link href="/ko/filler/standard/eye">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-eye.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">커스텀 눈 밑 필러</div>
                  <p className="txt">
                    엘프귀필러와 함께하면 측면 라인이 정리되고 커스텀 눈 밑 필러로 얼굴 중심이 밝아져 전체 인상이 더욱 입체적으로 완성됩니다.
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
