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
    title: '티타늄 헤드로 강화된 정밀도와 안전성',
    txt: (
      <>
        울티타늄 소재는 열전도율이 우수하고 변형이 적어,<br/>
        에너지가 일정하게 조사되어 피부층을 균일하게 <br/>
        자극합니다. 이에 따라 불필요한 통증 없이 안정적이고 <br/>
        정확한 리프팅이 가능합니다.
      </>
    ),
    img: '/images/sub/img-titanium-card01.jpg',
  },
  {
    title: '빠르고 간편한 시술',
    txt: (
      <>
        절개나 주입 없이 초음파 에너지로만 진행되기 때문에<br/>
        붓기나 멍이 거의 없어 시술 직후에도 일상생활이 <br/>
        가능합니다.
      </>
    ), 
    img: '/images/sub/img-titanium-card02.jpg',
  },
  {
    title: '통증 부담은 줄이고, 즉각적인 탄력 개선',
    txt: (
      <>
        티타늄 카트리지를 통한 일정한 열 분포로 자극이 <br/>
        최소화되어, 통증이 적고 시술 직후에도 눈에 띄는 당김과 탄력을 느낄 수 있습니다.
      </>
    ),
    img: '/images/sub/img-titanium-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '이마',
    subTit: 'Forehead',
    txt: <>이마의 잔주름과 탄력 저하를 개선해 부드럽고 매끈한 피부결을 되찾아줍니다.</>,
    img: '/images/sub/img-mask-forehead.png',
    pos: {
      pc: { top: '11.8rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '4.8rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '2',
    tit: '볼',
    subTit: 'Cheek',
    txt: <>중안면부의 탄력을 강화하고 처진 볼살을 당겨 자연스러운 리프팅 효과를 줍니다.</>,
    img: '/images/sub/img-mask-cheek.png',
    pos: {
      pc: { top: '26.6rem', right: '13.1rem' },
      tablet: { top: '13.6rem', right: '6.1rem' },
    },
  },
  {
    id: '3',
    tit: '턱선',
    subTit: 'Jawline',
    txt: <>늘어진 턱선을 정리하고, 이중턱 부위를 당겨 또렷한 V라인을 완성합니다.</>,
    img: '/images/sub/img-mask-jawline.png',
    pos: {
      pc: { bottom: '22.3rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '11.1rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '4',
    tit: '입가',
    subTit: 'Mouth area',
    txt: <>팔자주름이나 입가 처짐 부위를 개선해 밝고 탄력 있는 인상을 만들어줍니다.</>,
    img: '/images/sub/img-mask-moutharea.png',
    pos: {
      pc: { top: '32.1rem', left: '14rem' },
      tablet: { top: '16rem', left: '7rem' },
    },
  },
  {
    id: '5',
    tit: '목',
    subTit: 'Neck',
    txt: <>피부 속 SMAS층을 자극하여 탄력 저하와 세로 주름을 개선하고, 매끄러운 목선을 만듭니다.</>,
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
        피부 탄력, 두께, 처짐 부위를 진단하고, 부위별로 알맞은 깊이와 에너지 강도를 설정합니다.
      </>
    ),
    tab: '피부 상태 진단',
  },
  {
    num: '2',
    txt: (
      <>
        티타늄 카트리지를 이용해 1.5mm~4.5mm 깊이의 피부층에 초음파를 조사합니다. <br className="only-pc"/>
        특히 SMAS층(근막층)을 정밀하게 타깃팅하여 탄력 구조를 당겨줍니다.
      </>
    ),
    tab: '초음파 에너지 전달',
  },
  {
    num: '3',
    txt: (
      <>
        시술 직후 당김이 느껴지고, 이후 2~3개월간 콜라겐 재생이 활성화되어 점진적으로 피부가 탄탄해지고 윤곽이 또렷해집니다.
      </>
    ),
    tab: '콜라겐 재생 및 탄력 개선',
  },
];

// accordion section data
const accordionData = {
  title: 'Titanium Lifting',
  image: '/images/sub/img-acco-titanium01.png',
  items: [
    {
      num: '1.',
      title: '티타늄 헤드의 정밀한 열전달 기술',
      txt: (
        <>
          세계 최초로 세가지 파장(755+810+1064mm)이 동시에 조사되는 다이오드 레이저를 통해 통해 과열이나 에너지 손실 없이 안정적인 시술이 가능합니다.
        </>
      ),
    },
    {
      num: '2.',
      title: '피부 고민별 맞춤 시술로 효율적인 프로세스',
      txt: (
        <>
          피부 두께, 탄력 정도, 민감도에 따라 에너지 강도를 조절하여 모든 피부 타입에 안전하게 적용할 수 있습니다.
        </>
      ),
    },
    {
      num: '3.',
      title: '빠른 일상생활 복귀',
      txt: (
        <>
          시술 시간이 짧고 통증이 적어 다운타임 없이 일상생활 복귀가 가능합니다.
        </>
      ),
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-titanium01.jpg',
    tit: '티타늄 헤드 프리미엄 초음파 리프팅',
    txt: (
      <>
        열 안정성이 높은 티타늄 헤드를 사용해, 피부 손상 없이 정확한 층 리프팅을 구현합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-titanium02.jpg',
    tit: '근본적인 탄력 개선과 즉각적인 당김',
    txt: (
      <>
        표면이 아닌 깊은 SMAS층을 직접 자극하여 즉각적인 리프팅과 장기적인 탄력 유지 효과를 동시에 제공합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-titanium03.jpg',
    tit: '부위별 맞춤 리프팅 설계',
    txt: (
      <>
        피부 두께 · 탄력도에 따라 깊이와 조사 강도를 세밀하게 조절하여, 자연스럽고 균형 잡힌 결과를 만듭니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-titanium04.jpg',
    tit: '절개 없이, 회복 부담 없는 비수술 리프팅',
    txt: (
      <>
        절개나 주사 없이 진행되어 시술 후 붓기나 멍이 거의 없으며, 바로 일상생활 복귀가 가능합니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '매끄러운 라인 완성과 빠른 변화를 보고 싶으신 분',
    txt: <>시술 직후 바로 탄력 변화를 체감하고 싶은 분께 추천됩니다.</>,
  },
  {
    num: '2',
    tit: '턱선이 처지고 얼굴 윤곽이 무너진 분',
    txt: <>V라인 복원과 얼굴선 개선을 동시에 원하는 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '피부 탄력이 전반적으로 저하된 분',
    txt: <>SMAS층을 직접 당겨 탄력을 되살리고 싶은 분께 적합합니다.</>,
  },
  {
    num: '4',
    tit: '통증이나 회복 부담이 적은 리프팅을 찾는 분',
    txt: <>절개 없이 안전하고 편안한 리프팅을 원하시는 분께 적합합니다.</>,
  },
];

// synergey section data
const synergyData = [
  {
    url: "/ko/lifting/signature/scan-ulthera",
    img: '/images/sub/img-synergy-ulthera.jpg',
    tit: '스켄울쎄라',
    txt: <>처진 지방은 태우고, 콜라겐은 생성하여 무너진 얼굴라인을 개선</>,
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
          <div className="sub-tit">About Titanium Lifting</div>
          <div className="tit">티타늄 리프팅이란?</div>
          <p className="txt">
            티타늄리프팅은 고강도 집속 초음파를 이용해 피부 속 깊은 SMAS(근막)층까지 초음파 에너지를 전달하는 비수술 리프팅 시술입니다.<br/>
            기존 리프팅 장비와 달리, 티타늄 헤드(Titanium Cartridge) 를 통해 열전도율을 높이고, 조사 범위를 정밀하게 제어하여<br/>
            피부 자극은 줄이면서 리프팅 효과는 극대화할 수 있습니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image className="only-pc" src={'/images/sub/img-titanium01.png'} alt="" width={1200} height={400} />
          <Image className="only-mob" src={'/images/sub/img-titanium01-mob.png'} alt="" width={335} height={110} />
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
          <div className="sub-tit">Titanium Lifting Treatment</div>
          <div className="tit">티타늄 리프팅 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Titanium Lifting Titanium Lifting</div>
            <div className="item">Titanium Lifting Titanium Lifting</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Titanium Lifting Treatment</div>
          <div className="tit">티타늄 리프팅 시술 가능 부위</div>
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
                <Image src={'/images/sub/img-sub-process05.jpg'} alt="" width={1440} height={520} />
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
          <div className="sub-tit">Gold J Titanium Lifting Speciality</div>
          <div className="tit">
            골드제이 <br />티타늄 리프팅의<br /> 특별함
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
            <div className="sub-tit">Gold J Titanium Lifting</div>
            <div className="tit">티타늄 리프팅 이런 분들께 권장합니다.</div>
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
          골드제이 티타늄 리프팅과 <br /> 함께하면 좋은 시술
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
