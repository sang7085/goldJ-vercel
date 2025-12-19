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
    title: '균일한 고주파 열 전달로 피부결 개선',
    txt: (
      <>
        튠페이스는 진피층 전체를 고르게 가열하여, <br/>
        피부결이 매끄러워지고 모공이 조여지며 전반적인 <br/>
        결탄력이 향상됩니다.
      </>
    ),
    img: '/images/sub/img-tuneface-card01.jpg',
  },
  {
    title: '다양한 핸드피스로 맞춤 시술',
    txt: (
      <>
        개개인의 피부의 처점,노화상태, 피부 두께에 맞춘 <br/>
        복합적 고민 맞춤 시술을 진행합니다.
      </>
    ), 
    img: '/images/sub/img-tuneface-card02.jpg',
  },
  {
    title: '통증 부담이 적은 편안한 리프팅',
    txt: (
      <>
        열 자극이 일정하게 분산되어, <br/>
        시술 중 통증이 적고 피부 자극이 최소화됩니다. <br/>
        민감성 피부도 부담 없이 받을 수 있습니다.
      </>
    ),
    img: '/images/sub/img-tuneface-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '이마',
    subTit: 'Forehead',
    txt: <>이마 주름과 탄력 저하를 완화하고, 피부결을 매끄럽게 정돈합니다.</>,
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
    txt: <>얇은 피부층의 잔주름을 개선하고, 눈가 탄력을 높여 또렷한 인상을 만듭니다.</>,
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
    txt: <>진피층 콜라겐을 자극해 피부 결탄력과 밀도를 높이고, 매끄럽고 탄탄한 볼선을 형성합니다.</>,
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
    txt: <>피부 속 깊은 탄력섬유를 당겨 턱선이 자연스럽고 또렷하게 정리됩니다.</>,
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
    txt: <>세로 주름과 탄력 저하를 완화하고, 매끈하고 탄력 있는 목선을 회복합니다.</>,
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
        피부 두께와 탄력 정도를 분석하여, 부위별 맞춤 강도와 에너지 전달 깊이를 설정합니다.
      </>
    ),
    tab: '피부 상태 진단',
  },
  {
    num: '2',
    txt: (
      <>
        진피층에 고주파(RF) 에너지를 균일하게 전달하여 콜라겐 섬유를 수축시키고, <br className="only-pc" />
        피부 속에서 탄력 리모델링이 일어나도록 자극합니다.
      </>
    ),
    tab: '고주파 에너지 전달',
  },
  {
    num: '3',
    txt: (
      <>
        시술 중 냉각 기능이 작동해 열 자극을 완화하고, 시술 후 피부를 안정화시켜 자극 없이 관리됩니다.
      </>
    ),
    tab: '쿨링 시스템 및 진정 관리',
  },
  {
    num: '4',
    txt: (
      <>
        시술 후 2~4주 동안 콜라겐 재생이 촉진되며, 피부결이 촘촘하고 탄탄하게 변화합니다.
      </>
    ),
    tab: '콜라겐 재생 및 탄력 개선',
  },
];

// accordion section data
const accordionData = {
  title: 'TuneFace Lifting',
  image: '/images/sub/img-acco-tuneface01.png',
  items: [
    {
      num: '1.',
      title: '고주파 에너지의 균일한 분포',
      txt: (
        <>
          튠페이스는 RF 에너지를 일정한 깊이로 전달해, 피부 전반의 탄력층을 고르게 자극합니다. 피부결 개선과 모공 축소에 탁월한 효과를 보입니다.
        </>
      ),
    },
    {
      num: '2.',
      title: '다중 주파수 조절 시스템',
      txt: (
        <>
          다양한 튠 핸드피스로 피부 상태에 따라 고·저주파를 세밀히 조절할 수 있어, 부위별 맞춤 리프팅이 가능합니다.
        </>
      ),
    },
    {
      num: '3.',
      title: '통증 완화를 위한 쿨링 & 진동 기능',
      txt: (
        <>
          피부 표면을 동시에 냉각하면서 진동을 주어 열감과 통증을 줄여줍니다.
        </>
      ),
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-tuneface01.jpg',
    tit: '진피층 전체를 균일하게 가열하는 정밀 리프팅',
    txt: (
      <>
        피부 속 깊은 탄력층을 균일하게 자극해, 피부결과 탄력을 동시에 개선합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-tuneface02.jpg',
    tit: '맞춤형 에너지 세팅으로 자극 최소화',
    txt: (
      <>
        피부 두께와 민감도를 고려해 열 강도를 조절하여, 효과는 극대화하면서 자극은 최소화합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-tuneface03.jpg',
    tit: '피부결, 모공, 윤기 개선의 3중 효과',
    txt: (
      <>
        리프팅 효과뿐 아니라 피부결이 매끄러워지고, 피부 속 밀도가 높아져 촉촉하고 윤기 있는 피부로 회복됩니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-tuneface04.jpg',
    tit: '반복 시술을 통한 탄력 유지 관리에 적합',
    txt: (
      <>
        피부에 부담이 적어 주기적인 관리 시 장기적인 탄력 유지가 가능합니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '피부 탄력 저하와 결 손실이 동시에 고민인 분',
    txt: <>리프팅과 피부결 개선을 함께 원하는 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '통증이나 회복 부담이 적은 리프팅을 찾는 분',
    txt: <>고주파 에너지로 부드럽고 편안한 리프팅을 경험하고 싶은 분께 추천됩니다.</>,
  },
  {
    num: '3',
    tit: '리프팅과 피부결 · 모공 개선을 함께 원하는 분',
    txt: <>피부 속부터 탄력 · 결 · 윤기를 동시에 관리하고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '4',
    tit: '정기적인 탄력 관리가 필요한 분',
    txt: <>다운타임이 거의 없어 꾸준히 관리받기 좋은 시술을 원하는 분께 적합합니다.</>,
  },
];

// synergey section data
const synergyData = [
  {
    url: "/ko/lifting/signature/scan-ulthera",
    img: "/images/sub/img-synergy-thermage01.jpg",
    tit: "스캔울쎄라",
    txt: <>불필요한 지방을 제거하고 콜라겐을 리모델링하여 동안 피부를 만들어주는 고주파 시술</>
  },
  {
    url: "/ko/skin/standard/custom-skinbooster",
    img: "/images/sub/img-synergy-thermage02.jpg",
    tit: "커스텀 스킨 부스터",
    txt: <>개인별 피부 고민을 맞춰 디테일하고 안전하게 피부 볼륨을 만들어주는 시술</>
  },
  {
    url: "/ko/age-reset/signature/balance-lifting",
    img: "/images/sub/img-synergy-thermage03.jpg",
    tit: "밸런스 리프팅",
    txt: <>개인의 노화 진행 단계와 얼굴 구조에 따른 고민을 복합적으로 개선하는 시술</>
  },
  {
    url: "/ko/gold-cut/premium",
    img: "/images/sub/img-synergy-thermage04.jpg",
    tit: "골드컷 지방분해솔루션",
    txt: <>NO 스테로이드, NO PCC로 우수한 안정성을 갖춘 반영구적인 지방세포 파괴효과 시술</>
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
          <div className="sub-tit">About TuneFace Lifting</div>
          <div className="tit">튠페이스 리프팅이란?</div>
          <p className="txt">
            튠페이스 리프팅은 고주파 에너지를 이용해 피부 속 진피층을 균일하게 가열하여 콜라겐 재생과 탄력 강화를 유도하는 리프팅 시술입니다.<br/>
            열이 피부 깊은 곳까지 전달되면서 콜라겐 섬유를 수축시키고 시간이 지나면서 새로운 콜라겐이 생성되어 피부가 점차 탄탄해집니다.<br/>
            즉, 피부 속을 따뜻하게 자극해 탄력과 윤기를 되찾아주는 프리미엄 고주파 리프팅입니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image className="only-pc" src={'/images/sub/img-tuneface01.png'} alt="" width={1200} height={400} />
          <Image className="only-mob" src={'/images/sub/img-tuneface-01-mob.png'} alt="" width={335} height={110} />
        </div>
      </div>
      {/* tab text section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of TuneFace Lifting</div>
          <div className="tit">튠페이스 리프팅의 장점</div>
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
          <div className="sub-tit">TuneFace Lifting Treatment</div>
          <div className="tit">튠페이스 리프팅 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">TuneFace Lifting TuneFace Lifting</div>
            <div className="item">TuneFace Lifting TuneFace Lifting</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">TuneFace Lifting Treatment Process</div>
          <div className="tit">튠페이스 리프팅 시술 과정</div>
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
                <Image src={'/images/sub/img-sub-process06.jpg'} alt="" width={1440} height={520} />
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
                  src={'/images/sub/img-tab-demo-mob-bg.jpg'}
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
          <div className="sub-tit">Gold J TuneFace Lifting Speciality</div>
          <div className="tit">
            골드제이 <br />튠페이스 리프팅의<br /> 특별함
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
            <div className="sub-tit">Gold J TuneFace Lifting</div>
            <div className="tit">튠페이스 리프팅 이런 분들께 권장합니다.</div>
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
            골드제이 튠페이스 리프팅과 <br /> 함께하면 좋은 시술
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
