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
    title: '콜라겐 재생과 피부결 개선 동시 실현',
    txt: (
      <>
        RF 에너지가 진피층을 가열하여 <br/>
        콜라겐과 엘라스틴 생성을 촉진하고,<br/>
        피부결이 매끄럽고 탄탄하게 정돈됩니다.
      </>
    ),
    img: '/images/sub/img-inmode-card01.jpg',
  },
  {
    title: '지방층 타깃으로 윤곽선 정리 효과',
    txt: (
      <>
        피하 지방층에 에너지를 집중시켜<br/>
        볼살 · 이중턱 등 처진 부위의 지방을 수축시켜 <br/>
        윤곽을 개선합니다.
      </>
    ), 
    img: '/images/sub/img-inmode-card02.jpg',
  },
  {
    title: '복합 핸드피스로 부위별 맞춤 시술 가능',
    txt: (
      <>
        피부 타입과 부위에 따라 <br/>
        Forma(탄력), MiniFX(윤곽), Fractora(결 개선) 등<br/>
        핸드피스를 달리 적용하여 효과를 극대화할 수 있습니다.
      </>
    ),
    img: '/images/sub/img-inmode-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '이마',
    subTit: 'Forehead',
    txt: <>잔주름과 피부결을 개선해, 매끈하고 밝은 인상을 만듭니다.</>,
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
    txt: <>얇은 피부층의 주름을 완화하고, 눈가 탄력을 높여 또렷한 인상을 회복합니다.</>,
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
    txt: <>진피층의 콜라겐을 자극해 탄력을 높이고, 늘어진 볼살을 정돈합니다.</>,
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
    txt: <>피부 속 지방층을 수축시켜 이중턱과 처진 턱선을 개선합니다.</>,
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
    txt: <>피부 속 탄력섬유를 자극해 주름과 늘어짐을 완화하고 매끄러운 목선을 만듭니다.</>,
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
        탄력·지방 분포·피부결 상태를 진단하고, 핸드피스 종류(Forma, MiniFX) 에너지 강도를 설정합니다.
      </>
    ),
    tab: '피부 상태 진단',
  },
  {
    num: '2',
    txt: (
      <>
        핸드피스를 통해 피부층별로 적정 온도를 유지하며 RF 에너지를 전달하여 <br className="only-pc" />
        피부 속 탄력층과 지방층을 자극합니다.
      </>
    ),
    tab: 'RF 에너지 전달',
  },
  {
    num: '3',
    txt: (
      <>
        시술 중 냉각 시스템으로 피부 표면 온도를 일정하게 유지하고,
        시술 후 진정 관리로 피부를 안정화시킵니다.
      </>
    ),
    tab: '쿨링 및 진정 관리',
  },
  {
    num: '4',
    txt: (
      <>
        시술 후 수 주에 걸쳐 콜라겐 재생이 활발해지고, <br className="only-pc" />
        윤곽선이 매끄럽게 정돈되며 피부결이 탄탄해집니다.
      </>
    ),
    tab: '콜라겐 재생 및 탄력 개선',
  },
];

// accordion section data
const accordionData = {
  title: 'INMODE',
  image: '/images/sub/img-acco-inmode01.png',
  items: [
    {
      num: '1.',
      title: '멀티 RF 시스템',
      txt: (
        <>
          피부층 깊이에 따라 서로 다른 주파수와 핸드피스를 사용해 진피 · 피하지방층을 동시에 자극할 수 있습니다.
        </>
      ),
    },
    {
      num: '2.',
      title: '정밀 온도 제어 기능',
      txt: (
        <>
          피부 속 온도를 실시간으로 측정하며 최적의 열 자극을 유지해 안전성과 효과를 극대화합니다.
        </>
      ),
    },
    {
      num: '3.',
      title: '윤곽 + 탄력 + 피부결 3중 개선',
      txt: (
        <>
          RF 에너지가 지방층을 수축시키고, 진피층의 콜라겐을 자극하여 윤곽선과 피부결이 함께 개선됩니다.
        </>
      ),
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-inmode01.jpg',
    tit: '부위별 맞춤 핸드피스 시술',
    txt: (
      <>
        골드제이의원은 Forma / MiniFX  핸드피스를 조합해 피부결 · 탄력 · 윤곽을 각각의 목적에 맞게 설계합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-inmode02.jpg',
    tit: '안전한 온도 제어 및 균일한 에너지 분포',
    txt: (
      <>
        정밀한 온도 센서가 피부 깊이에 맞게 에너지를 균일하게 전달하여 자극은 최소화하고 효과는 극대화합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-inmode03.jpg',
    tit: '리프팅 + 윤곽 + 모공·피부결 개선의 복합 효과',
    txt: (
      <>
        단일 리프팅 장비와 달리, 탄력 ·  피부결 · 윤곽선을 동시에 개선할 수 있습니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-inmode04.jpg',
    tit: '반복 관리 시 탄력 유지력 강화',
    txt: (
      <>
        피부 자극이 적어 정기적인 리프팅 관리에도 적합하며, 시술마다 탄력 유지력이 점진적으로 강화됩니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '피부 전반의 탄력 저하와 윤곽 처짐이 고민인 분',
    txt: <>RF 에너지로 피부 속 탄력층을 자극해 얼굴선을 또렷하게 정리하고 싶은 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '볼살 · 이중턱 등 지방으로 인한 처짐이 있는 분',
    txt: <>지방층 수축 효과를 통해 윤곽선과 턱선을 정돈하고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '피부결 개선과 모공 축소를 함께 원하는 분',
    txt: <>진피층의 열 자극으로 모공이 조여지고 피부결이 매끄러워지길 원하는 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '통증이 적고 회복이 빠른 리프팅을 원하는 분',
    txt: <>열 자극이 일정하고 표피 손상이 없어 일상 복귀가 빠른 시술을 원하는 분께 적합합니다.</>,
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
          <div className="sub-tit">About INMODE</div>
          <div className="tit">인모드란?</div>
          <p className="txt">
            인모드 리프팅은 고주파 기술을 기반으로 한 비침습 리프팅 & 윤곽 개선 시술입니다.<br />
            피부 표면부터 진피층, 피하지방층까지 다중 주파수 에너지를 전달하여 콜라겐 재생, 피부 타이트닝, 지방 축소를 동시에 유도합니다.<br />
            피부결 개선부터 탄력 강화, 윤곽 리프팅까지 한 번에 관리할 수 있습니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image className="only-pc" src={'/images/sub/img-inmode01.png'} alt="" width={1200} height={400} />
          <Image className="only-mob" src={'/images/sub/img-inmode01-mob.png'} alt="" width={335} height={110} />
        </div>
      </div>
      {/* tab text section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of INMODE</div>
          <div className="tit">인모드의 장점</div>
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
          <div className="sub-tit">INMODE Treatment</div>
          <div className="tit">인모드 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Gold J INMODE Gold J INMODE</div>
            <div className="item">Gold J INMODE Gold J INMODE</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">INMODE Treatment Process</div>
          <div className="tit">인모드 시술 과정</div>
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
          <div className="sub-tit">Gold J INMODE Speciality</div>
          <div className="tit">
            골드제이 <br />인모드의 특별함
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
            <div className="sub-tit">Gold J INMODE</div>
            <div className="tit">인모드 이런 분들께 권장합니다.</div>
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
            골드제이 인모드와  <br /> 함께하면 좋은 시술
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
