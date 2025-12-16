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
    title: '체외충격파로 근막층까지 깊은 자극 전달',
    txt: (
      <>
        열에너지 없이 충격파로 근막층을 직접 자극해 <br/>
        피부 탄력 회복과 근막 이완 효과를 동시에 <br/>
        얻을 수 있습니다.
      </>
    ),
    img: '/images/sub/img-revinas-card01.jpg',
  },
  {
    title: '콜라겐 재생 및 피부결 복원',
    txt: (
      <>
        충격파에 의해 미세 손상이 유도되며, <br/>
        자연적인 콜라겐 · 엘라스틴 생성이<br/>
        촉진되어 피부결이 탄탄해집니다.
      </>
    ), 
    img: '/images/sub/img-revinas-card02.jpg',
  },
  {
    title: '비침습 · 무열 리프팅으로 안전성 확보',
    txt: (
      <>
        고주파나 초음파 대비 열 손상이 없으며,<br/>
        민감성 피부도 안전하게 시술이 가능합니다.
      </>
    ),
    img: '/images/sub/img-revinas-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '4',
    tit: '볼',
    subTit: 'Cheek',
    txt: <>충격파로 혈류를 촉진해 붓기 완화와 탄력 개선에 도움을 줍니다.</>,
    img: '/images/sub/img-mask-cheek.png',
    pos: {
      pc: { top: '26.6rem', right: '13.1rem' },
      tablet: { top: '13.6rem', right: '6.1rem' },
    },
  },
  {
    id: '2',
    tit: '턱선',
    subTit: 'Jawline',
    txt: <>근막층의 긴장을 완화하고, 윤곽선을 자연스럽게 정리합니다</>,
    img: '/images/sub/img-mask-jawline.png',
    pos: {
      pc: { bottom: '22.3rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '11.1rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '3',
    tit: '목',
    subTit: 'Neck',
    txt: <>목의 순환을 개선하고, 탄력 저하를 완화하여 부드럽고 팽팽한 목선을 회복합니다.</>,
    img: '/images/sub/img-mask-neck.png',
    pos: {
      pc: { bottom: '16.8rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '8.4rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '4',
    tit: '광대·팔자 주변',
    subTit: 'Midface',
    txt: <>충격파가 진피층을 자극해 콜라겐 생성을 촉진하고, 볼륨 밸런스를 개선합니다.</>,
    img: '/images/sub/img-mask-midface.png',
    pos: {
      pc: { top: '28.5rem', left: '16rem' },
      tablet: { top: '14.2rem', left: '8rem' },
    },
  },
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    txt: (
      <>
        피부 탄력·붓기·윤곽 상태를 진단하고 시술 부위를 설계합니다
      </>
    ),
    tab: '피부 상태 진단',
  },
  {
    num: '2',
    txt: (
      <>
        저주파 충격파를 피부 및 근막층에 조사해 혈류 개선·콜라겐 자극·조직 탄력 강화 효과를 유도합니다.
      </>
    ),
    tab: '체외충격파  전달',
  },
  {
    num: '3',
    txt: (
      <>
        시술 직후 순환이 활발해지며, 붓기나 열감 없이 편안한 상태로 유지됩니다.
      </>
    ),
    tab: '순환 및 진정 관리',
  },
  {
    num: '4',
    txt: (
      <>
        시술 후 수 주 동안 콜라겐 재생이 지속되며, 피부결이 매끄럽고 윤곽이 또렷해집니다.
      </>
    ),
    tab: '콜라겐 재생 및 탄력 개선',
  },
];

// accordion section data
const accordionData = {
  title: 'REVINAS',
  image: '/images/sub/img-acco-revinas01.png',
  items: [
    {
      num: '1.',
      title: '정밀한 체외충격파 기술',
      txt: (
        <>
          유럽 메디컬 스파 및 의료 분야에서 검증된 ESWT 기술을 적용한 장비입니다.
        </>
      ),
    },
    {
      num: '2.',
      title: '비열·비침습 방식의 안전한 리프팅',
      txt: (
        <>
          열 손상 없이 물리적 자극만으로 조직 재생과 순환 개선을 유도합니다.
        </>
      ),
    },
    {
      num: '3.',
      title: '근막층 자극 + 순환 개선의 복합 효과',
      txt: (
        <>
          피부 속 탄력층을 강화하면서, 혈류 개선으로 얼굴의 붓기·피로감이 완화됩니다.
        </>
      ),
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-revinas01.jpg',
    tit: 'MARK VU 진단 기반 맞춤 시술',
    txt: (
      <>
        마크뷰 촬영으로 피부 상태를 정확히 진단 후, 부위별 강도와 에너지 레벨을 개인 맞춤으로 설정합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-revinas02.jpg',
    tit: '근막층리프팅과 순환 개선을 동시에 실현',
    txt: (
      <>
        충격파가 피부 속 구조를 자극하면서 탄력 · 윤곽 · 붓기 개선 효과를 동시에 제공합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-revinas03.jpg',
    tit: '비열 리프팅으로 민감성 피부도 안전',
    txt: (
      <>
        열 자극이 없어 피부 타입에 관계없이 안정적인 시술이 가능합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-revinas04.jpg',
    tit: '독일 정품 장비 사용',
    txt: (
      <>
        Weyergans 정품 레비나스 장비를 사용하여 균일하고 신뢰도 높은 시술 결과를 제공합니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '얼굴 붓기와 순환 저하로 윤곽이 흐려진 분',
    txt: <>충격파 에너지를 통해 미세순환을 활성화하고, 얼굴선을 또렷하게 정리하고 싶은 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '피부 탄력 저하와 결 손상이 함께 고민인 분',
    txt: <>콜라겐 재생을 자극해 탄력 회복과 피부결 개선을 동시에 원하는 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '열 자극이 부담스러운 민감성 피부인 분',
    txt: <>비열 방식의 충격파 자극으로 피부 손상 없이 탄력을 개선하고 싶은 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '자연스러운 리프팅과 피부결 개선을 원하는 분',
    txt: <>피부 본연의 탄력 구조를 되살려 자연스럽게 윤곽과 결을 회복하고 싶은 분께 적합합니다.</>,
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
          <div className="sub-tit">About REVINAS</div>
          <div className="tit">레비나스란?</div>
          <p className="txt">
            레비나스(REVINAS)는 레비나스 리프팅은 체외 충격파 에너지를 활용하여 피부의 깊은 층을 자극해 피부 건강을 개선하고,<br/>
            탄력을 회복시키는 비열성 충격파 에너지 시술입니다. 고강도 충격파가 피부와 근막층(SMAS)에 미세한 기계적 자극을 주어<br/>
            혈류를 촉진하고, 콜라겐과 엘라스틴 생성을 유도하며, 피부 속 순환 저하로 인한 붓기·처짐·탄력 저하를 개선합니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image className="only-pc" src={'/images/sub/img-revinas-01.png'} alt="" width={707} height={400} />
          <Image className="only-mob" src={'/images/sub/img-revinas-01-mob.png'} alt="" width={335} height={187} />
        </div>
      </div>
      {/* tab text section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of REVINAS</div>
          <div className="tit">레비나스의 장점</div>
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
          <div className="sub-tit">REVINAS Treatment</div>
          <div className="tit">레비나스 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Gold J REVINAS Gold J REVINAS</div>
            <div className="item">Gold J REVINAS Gold J REVINAS</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">REVINAS Treatment Process</div>
          <div className="tit">레비나스 시술 과정</div>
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
          <div className="sub-tit">Gold J Scan REVINAS Speciality</div>
          <div className="tit">
            골드제이 <br />레비나스의<br /> 특별함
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
            <div className="sub-tit">Gold J Scan REVINAS</div>
            <div className="tit">레비나스 이런 분들께 권장합니다</div>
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
            골드제이 레비나스와 <br /> 함께하면 좋은 시술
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
