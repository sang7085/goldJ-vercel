'use client';

// component
import SubCardSection from '@/components/sub/SubCardSection/page';
import SubAccordionSection from '@/components/sub/SubAccordionSection/page';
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

// card section data
const cards = [
  {
    title: '도트 + 리니어 듀얼 조사 방식',
    txt: (
      <>
        한 장비에서 두 가지 에너지 방식을 모두 활용할 수 있어<br/>
        부위별로 맞춤 리프팅 설계가 가능합니다.<br/>
        (예: 팔자·턱선은 도트 방식, 볼·목은 리니어 방식 적용)
      </>
    ),
    img: '/images/sub/img-linearz-card01.jpg',
  },
  {
    title: '통증 부담은 줄이고, 효과는 높인 리프팅',
    txt: (
      <>
        리니어 모드는 열이 고르게 퍼져 자극이 적고,<br/>
        민감한 피부도 부담 없이 시술 가능합니다.
      </>
    ), 
    img: '/images/sub/img-linearz-card02.jpg',
  },
  {
    title: '빠른 시술, 균일한 리프팅 효과',
    txt: (
      <>
        넓은 면적을 균일하게 조사할 수 있어<br/>
        시술 속도가 빠르고, 결과가 자연스럽습니다.
      </>
    ),
    img: '/images/sub/img-linearz-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '이마',
    subTit: 'Forehead',
    txt: <>이마 주름과 피부결을 개선해 부드럽고 밝은 인상을 만듭니다.</>,
    img: '/images/sub/img-mask-forehead.png',
    pos: {
      pc: { top: '11.8rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '4.8rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '2',
    tit: '눈가',
    subTit: 'Eye area',
    txt: <>얇은 피부의 잔주름을 완화하고, 탄력을 강화해 또렷한 눈매를 회복합니다.</>,
    img: '/images/sub/img-mask-eyearea.png',
    pos: {
      pc: { top: '20.7rem', right: '11.3rem' },
      tablet: { top: '10.8rem', right: '5.7rem' },
    },
  },
  {
    id: '3',
    tit: '볼',
    subTit: 'Cheek',
    txt: <>리니어 모드로 중안면부를 부드럽게 당겨 탄력과 볼륨을 동시에 개선합니다.</>,
    img: '/images/sub/img-mask-cheek.png',
    pos: {
      pc: { top: '26.6rem', right: '13.1rem' },
      tablet: { top: '13.6rem', right: '6.1rem' },
    },
  },
  {
    id: '4',
    tit: '턱선',
    subTit: 'Jawline',
    txt: <>도트 모드로 SMAS층을 자극해 처진 턱선을 또렷하게 정리합니다.</>,
    img: '/images/sub/img-mask-jawline.png',
    pos: {
      pc: { bottom: '22.3rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '11.1rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '5',
    tit: '목',
    subTit: 'Neck',
    txt: <>리니어 모드로 세로 주름과 처짐을 완화해 매끈하고 탄력 있는 목선을 만들어줍니다.</>,
    img: '/images/sub/img-mask-neck.png',
    pos: {
      pc: { bottom: '16.8rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '8.4rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    txt: (
      <>
        피부 두께, 탄력, 윤곽 상태를 분석하여 부위별로 도트·리니어 방식을 구분해 설계합니다.
      </>
    ),
    tab: '피부 상태 진단',
  },
  {
    num: '2',
    txt: (
      <>
        도트(Dot) 모드: SMAS층 깊숙이 에너지를 전달해 즉각적인 리프팅 효과 유도<br className="only-pc" />
        리니어(Linear) 모드: 진피층을 따라 균일한 열 자극으로 피부결과 타이트닝 강화
      </>
    ),
    tab: '도트 & 리니어 시술',
  },
  {
    num: '3',
    txt: (
      <>
        열 자극으로 콜라겐 생성이 촉진되며 시간이 지날수록 피부가 단단하고 탄력 있게 변합니다.
      </>
    ),
    tab: '콜라겐 재생 및 탄력 개선',
  },
  {
    num: '4',
    txt: (
      <>
        시술 직후부터 당김이 느껴지며, 1~2개월 내 자연스럽고 부드러운 리프팅 결과가 완성됩니다.
      </>
    ),
    tab: '콜라겐 재생 및 탄력 개선',
  },
];

// accordion section data
const accordionData = {
  title: 'LINEARZ',
  image: '/images/sub/img-acco-linearz01.png',
  items: [
    {
      num: '1.',
      title: '도트 + 리니어 듀얼 HIFU 시스템',
      txt: (
        <>
          부위별로 에너지 형태를 전환할 수 있어 정밀한 리프팅 디자인이 가능합니다.
        </>
      ),
    },
    {
      num: '2.',
      title: '정밀 온도 제어 기능',
      txt: (
        <>
          리니어 모드는 열이 일정하게 퍼져 자극 없이 균일한 리프팅 효과를 제공합니다.
        </>
      ),
    },
    {
      num: '3.',
      title: '윤곽 + 탄력 + 피부결 3중 개선',
      txt: (
        <>
          피부층별 맞춤 시술이 가능하여 표피·진피·SMAS층을 단계별로 자극할 수 있습니다.
        </>
      ),
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-linearz01.jpg',
    tit: '듀얼 모드 커스텀 설계 리프팅',
    txt: (
      <>
        도트와 리니어 모드를 병행해 환자별 고민 부위에 최적화된 리프팅을 제공합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-linearz02.jpg',
    tit: '리프팅과 타이트닝의 동시 실현',
    txt: (
      <>
        SMAS층은 도트로, 진피층은 리니어로 자극하여 탄력과 피부결이 동시에 개선됩니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-linearz03.jpg',
    tit: '통증 부담 없는 균일한 리프팅',
    txt: (
      <>
        리니어 모드의 일정한 열 분포로 민감한 피부도 안심하고 시술받을 수 있습니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-linearz04.jpg',
    tit: '자연스럽고 균형 잡힌 윤곽선 완성',
    txt: (
      <>
        리니어지의 듀얼 조사 방식으로 부드럽고 자연스러운 리프팅 결과를 기대할 수 있습니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '기존 HIFU 시술의 통증이 부담스러웠던 분',
    txt: <>리니어 모드로 자극은 줄이고, 넓은 부위를 균일하게 당기고 싶은 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '강한 리프팅과 부드러운 타이트닝을 동시에 원하는 분',
    txt: <>도트와 리니어 두 가지 방식을 병행해 탄력층과 피부결을 함께 개선하고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '얼굴 전반의 윤곽과 탄력을 복합적으로 개선하고 싶은 분',
    txt: <>SMAS층은 도트로, 진피층은 리니어로 자극해 입체적인 리프팅을 원하는 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '빠른 시술과 회복이 필요한 분',
    txt: <>시술 시간이 짧고 일상 복귀가 빠른 비침습 리프팅을 찾는 분께 적합합니다.</>,
  },
];

// synergey section data
const synergyData = [
  {
    url: "/ko/lifting/standard/inmode",
    img: '/images/sub/img-synergy-ulthera01.jpg',
    tit: '디자인 인모드',
    txt: <>불필요한 지방을 제거하고 콜라겐을 리모델링하여 동안 피부를 만들어주는 고주파 시술</>,
  },
  {
    url: "/ko/skin/standard/custom-skinbooster",
    img: '/images/sub/img-synergy-ulthera02.jpg',
    tit: '커스텀 스킨 부스터',
    txt: <>개인별 피부 고민을 맞춰 디테일하고 안전하게 피부 볼륨을 만들어주는 시술</>,
  },
  {
    url: "/ko/age-reset/signature/balance-lifting",
    img: '/images/sub/img-synergy-ulthera03.jpg',
    tit: '밸런스 리프팅',
    txt: <>개인의 노화 진행 단계와 얼굴 구조에 따른 고민을 복합적으로 개선하는 시술</>,
  },
  {
    url: "/ko/gold-cut/premium",
    img: '/images/sub/img-synergy-ulthera04.jpg',
    tit: '골드컷 지방분해솔루션',
    txt: <>NO 스테로이드, NO PCC로 우수한 안정성을 갖춘 반영구적인 지방세포 파괴효과 시술</>,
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
        골드제이는 감(感)에 의존하지 않습니다. 초음파를 비롯한 전문 진단 장비를 활용하여 피부 속 상태를 정확하게 측정합니다.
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
        진단과 디자인이 아무리 좋아도 시술이 섬세하지 못하면 부자연스럽습니다. 골드제이 원장님은 정밀 진단 데이터를 바탕으로 오차 없는 정교한 테크닉을 적용합니다.
      </>
    ),
  },
];

export default function TitaniumPage() {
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
      {/* sub hero section start */}
      <div className={`tit-sec sub-hero-section`}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">About LINEARZ</div>
          <div className="tit">리니어지란?</div>
          <p className="txt">
            리니어지는 고강도 선타입 초음파 기술을 이용한 비침습 듀얼 리프팅 장비로 도트(Dot)와 리니어(Linear) 두 방식을 모두 적용할 수 있습니다.<br/>
            도트 방식은 깊은 탄력층(SMAS)을 당겨 강한 리프팅 효과를, 리니어 방식은 선 형태로 에너지를 전달해 통증이 적고 넓은 부위 타이트닝에 효과적입니다.<br/>
            이를 통해 리니어지는 강력한 리프팅력과 자연스러운 탄력 개선을 동시에 실현합니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image className="only-pc" src={'/images/sub/img-linearz-01.png'} alt="" width={1440} height={550} />
          <Image className="only-mob" src={'/images/sub/img-linearz-01-mob.png'} alt="" width={335} height={126} />
        </div>
      </div>
      {/* tab text section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Titanium Lifting</div>
          <div className="tit">티타늄 리프팅의 장점</div>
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
          <div className="sub-tit">LINEARZ Treatment</div>
          <div className="tit">리니어지 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Gold J LINEARZ Gold J LINEARZ</div>
            <div className="item">Gold J LINEARZ Gold J LINEARZ</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">LINEARZ Treatment Process</div>
          <div className="tit">리니어지 시술 과정</div>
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
                <Image src={'/images/sub/img-sub-process09.jpg'} alt="" width={1440} height={520} />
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
                  src={'/images/sub/img-sub-process-mob09.jpg'}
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
          <div className="sub-tit">Gold J LINEARZ Speciality</div>
          <div className="tit">
            골드제이 <br />
            리니어지의 특별함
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
            <div className="sub-tit">Gold J LINEARZ</div>
            <div className="tit">리니어지 이런 분들께 권장합니다.</div>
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
          <Image src={'/images/sub/img-sub-recommend03.jpg'} alt="" width={488} height={620} />
        </div>
      </div>
      {/* recommend section end */}
      {/* snergy section start */}
      <div className="tit-sec synergy-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Gold J Signature Synergy</div>
          <div className="tit">
            골드제이 리니어지와 <br /> 함께하면 좋은 시술
          </div>
        </div>
        <div className="content" data-aos="fade-up">
          <SynergySwiper data={synergyData} />
        </div>
      </div>
      {/* snergy section end */}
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
              nextEl: ".btn-next",
              prevEl: ".btn-prev",
            }}
          >
            {coreValueData.map((item, i) => (
              <SwiperSlide className="coreval-list" key={i}>
                <div className="left-box box-area">
                  <div className="img-box">
                    <Image
                      src={`${isDevice === "pc" ? item.img : item.imgMob }`}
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
          <Link href={"/ko/review"} className="primary-btn big center">
            <span>비포 & 애프터 전체보기</span>
          </Link>
        </div>
      </div>
      {/* review section end */}
    </>
  );
}
