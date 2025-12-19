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
    title: '고주파 열 에너지로 피부결과 탄력 동시 개선',
    txt: (
      <>
        진피층 전체를 균일하게 가열해 피부 속 콜라겐 <br />
        리모델링을 유도합니다. 리프팅뿐 아니라 모공, 잔주름, <br />
        피부결 개선 효과도 기대할 수 있습니다.
      </>
    ),
    img: '/images/sub/img-oligio-card01.jpg',
  },
  {
    title: '열 손실 없는 빠른 리프팅 효과',
    txt: (
      <>
        에너지 손실을 최소화하여 시술 직후부터 당김과 탄력을 <br/>
        느낄 수 있으며, 시간이 지날수록 콜라겐 재생으로<br/>
        자연스러운 리프팅 효과가 이어집니다.
      </>
    ), 
    img: '/images/sub/img-oligio-card02.jpg',
  },
  {
    title: '각각의 피부 타입에 맞춘 안전한 시술',
    txt: (
      <>
        에너지 강도와 깊이를 세밀하게 조절할 수 있어,<br/>
        모든 피부 타입에 맞춘 안전하고 정밀한 리프팅이 <br/>
        가능합니다.
      </>
    ),
    img: '/images/sub/img-oligio-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '이마',
    subTit: 'Forehead',
    txt: <>주름과 탄력 저하를 완화해 매끈하고 밝은 인상을 만듭니다.</>,
    img: '/images/sub/img-mask-forehead.png',
    pos: {
      pc: { top: '11.8rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '4.8rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '2',
    tit: '턱선',
    subTit: 'Jawline',
    txt: <>늘어진 턱선과 볼살을 조여 또렷한 윤곽을 완성합니다.</>,
    img: '/images/sub/img-mask-jawline.png',
    pos: {
      pc: { bottom: '22.3rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '11.1rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '3',
    tit: '눈가',
    subTit: 'Eye area',
    txt: <>얇은 피부층의 잔주름을 개선하고, 눈가 탄력을 강화해 또렷한 눈매를 회복합니다.</>,
    img: '/images/sub/img-mask-eyearea.png',
    pos: {
      pc: { top: '20.7rem', right: '11.3rem' },
      tablet: { top: '10.8rem', right: '5.7rem' },
    },
  },
  {
    id: '4',
    tit: '볼',
    subTit: 'Cheek',
    txt: <>진피층의 콜라겐을 자극해 피부결을 부드럽게 정돈하고 탄력을 높입니다.</>,
    img: '/images/sub/img-mask-cheek.png',
    pos: {
      pc: { top: '26.6rem', right: '13.1rem' },
      tablet: { top: '13.6rem', right: '6.1rem' },
    },
  },
 
  {
    id: '5',
    tit: '목',
    subTit: 'Neck',
    txt: <>피부 속 콜라겐을 재생시켜 세로 주름과 늘어진 피부를 탄력 있게 개선합니다.</>,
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
        피부 두께와 탄력 정도를 진단하여 부위별 맞춤 에너지 강도와 깊이를 설정합니다.
      </>
    ),
    tab: '피부 상태 진단',
  },
  {
    num: '2',
    txt: (
      <>
        진피층 깊숙이 RF 에너지를 전달하여 콜라겐 섬유를 수축시키고, 피부 속 탄력 구조를 재정비합니다.
      </>
    ),
    tab: '쿨링 시스템 및 진정 관리',
  },
  {
    num: '3',
    txt: (
      <>
        시술 중 냉각 시스템이 작동해 표피 온도를 일정하게 유지하며, 열 자극과 통증을 완화합니다.
      </>
    ),
    tab: '콜라겐 재생 및 탄력 개선',
  },
  {
    num: '4',
    txt: (
      <>
        시술 후 2~4주간 콜라겐 재생이 활성화되면서 피부결이 탄탄하고 매끄럽게 변화합니다.
      </>
    ),
    tab: '콜라겐 재생 및 탄력 개선',
  },
];

// accordion section data
const accordionData = {
  title: 'Oligio Lifting',
  image: '/images/sub/img-acco-oligio01.png',
  items: [
    {
      num: '1.',
      title: '정밀 온도 제어 시스템',
      txt: (
        <>
          피부 내부 온도를 65~75℃로 일정하게 유지해 <br /> 효과는 극대화하고 통증은 최소화합니다.
        </>
      ),
    },
    {
      num: '2.',
      title: '쿨링 & 이중센싱 안전 장치',
      txt: (
        <>
          피부 표면을 실시간으로 감지해 열 손상을 방지하고, 시술 내내 안전하고 쾌적한 상태를 유지합니다.
        </>
      ),
    },
    {
      num: '3.',
      title: '즉각적 리프팅 + 장기적 콜라겐 재생',
      txt: (
        <>
          시술 직후 당김이 느껴지고, 시간이 지나면서 피부 속 콜라겐이 새로 생성되어 탄력이 지속됩니다.
        </>
      ),
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-oligio01.jpg',
    tit: '통증 부담 없는 프리미엄 고주파 리프팅',
    txt: (
      <>
        리미티드 딥히팅 기술과 냉각 시스템으로 자극은 줄이고, 부드럽고 편안한 리프팅을 제공합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-oligio02.jpg',
    tit: '피부결 중심의 정밀 타이트닝 시술',
    txt: (
      <>
        피부 속 결 구조를 정리해 결탄력, 모공, 윤기까지 전반적으로 개선됩니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-demo.jpg',
    tit: '맞춤 에너지 설계로 모든 피부에 안전',
    txt: (
      <>
        개인별 피부 상태에 따라 에너지 강도, 조사 횟수, 깊이를 세밀히 조절합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-oligio04.jpg',
    tit: '반복 관리로 탄력 유지에 탁월',
    txt: (
      <>
        피부에 부담이 적어 주기적인 관리 시 장기적으로 탄력과 피부결을 안정적으로 유지할 수 있습니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '피부 탄력 저하와 주름이 동시에 고민인 분',
    txt: <>고주파 열로 피부 속 콜라겐을 자극해 탄력과 주름 개선을 동시에 원하는 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '피부결과 모공을 함께 개선하고 싶은 분',
    txt: <>리프팅과 함께 피부결 정돈, 모공 축소 효과를 기대하는 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '통증이 적고 부담 없는 리프팅을 원하는 분',
    txt: <>편안한 시술로 자연스러운 탄력 변화를 원하시는 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '정기적인 탄력 관리용 리프팅을 찾는 분',
    txt: <>다운타임이 짧고 자극이 적어 꾸준한 관리 시 탁월한 유지력을 보입니다.</>,
  },
];

// synergey section data
const synergyData = [
  {
    url: "/ko/lifting/signature/scan-ulthera",
    img: "/images/sub/img-synergy-thermage01.jpg",
    tit: "스캔울쎄라",
    txt: <>처진 지방은 태우고, 콜라겐은 생성하여 무너진 얼굴라인을 개선</>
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
]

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
          <div className="sub-tit">About Oligio Lifting</div>
          <div className="tit">올리지오 리프팅이란?</div>
          <p className="txt">
            올리지오 리프팅은 고주파(RF) 에너지로 피부 진피층을 가열해 탄력 개선, 주름 완화, 모공 축소를 동시에 유도하는 비수술 리프팅 시술입니다.<br/>
            열 에너지가 콜라겐과 엘라스틴을 수축·재생시켜 시간이 지날수록 매끄럽고 탄탄한 피부로 변화시킵니다.<br/>
            또한 리미티드 딥히팅 기술로 열을 균일하게 전달하면서 통증과 자극을 최소화하여 즉각적인 탄력 개선과 피부결 복원을 실현합니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image className="only-pc" src={'/images/sub/img-oligio-01.png'} alt="" width={856} height={380} />
          <Image className="only-mob" src={'/images/sub/img-oligio-01-mob.png'} alt="" width={335} height={147} />
        </div>
      </div>
      {/* tab text section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Oligio Lifting</div>
          <div className="tit">올리지오 리프팅의 장점</div>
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
          <div className="sub-tit">Oligio Lifting Treatment</div>
          <div className="tit">올리지오 리프팅의 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Gold J Oligio Gold J Oligio</div>
            <div className="item">Gold J Oligio Gold J Oligio</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Oligio Lifting Treatment Process</div>
          <div className="tit">올리지오 리프팅 시술 과정</div>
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
          <div className="sub-tit">Gold J Scan Oligio Lifting Speciality</div>
          <div className="tit">
            골드제이 <br />올리지오 리프팅의<br /> 특별함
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
            <div className="sub-tit">Gold J Oligio Lifting</div>
            <div className="tit">올리지오 리프팅 이런 분들께 권장합니다.</div>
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
            골드제이 올리지오 리프팅과 <br /> 함께하면 좋은 시술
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
