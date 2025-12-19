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
    afterImg: "/images/sub/img-drag-after-lip.jpg",
    beforeImg: "/images/sub/img-drag-before-lip.jpg",
  }
]

// card section data
const cards = [
  {
    title: '입꼬리까지 자연스럽게 이어지는 입매',
    txt: (
      <>
        입술 양 끝 라인을 부드럽게 확장해<br/>
        웃을 때 자연스럽게 연결되는 입꼬리를 완성합니다.
      </>
    ),
    img: '/images/sub/img-lip-card01.jpg',
  },
  {
    title: '얼굴 밸런스를 맞춘 비율 개선',
    txt: (
      <>
        입술 중앙의 볼륨이 아닌 가로 길이를 확장하여 <br/>
        얼굴 전체가 세련되고 입체적으로 보이게 만듭니다.
      </>
    ),
    img: '/images/sub/img-lip-card02.jpg',
  },
  {
    title: '인위적이지 않은 자연스러운 결과',
    txt: (
      <>
        필러 주입량을 정밀하게 조절해<br/>
        입술이 과도하게 부풀지 않고 본연의 질감을 유지합니다.
      </>
    ),
    img: '/images/sub/img-lip-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '입술중앙',
    subTit: 'Central Lip Zone',
    txt: <>입술 중심부를 가로로 확장해 균형 잡힌 입술 폭을 만듭니다.</>,
    img: '/images/sub/img-mask-central-lip-zone.png',
    pos: {
      pc: { top: '31.5rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '15.5rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '2',
    tit: '입꼬리 리프트',
    subTit: 'Lip Corner Line',
    txt: <>입꼬리 양 끝을 부드럽게 들어올려 미소선이 자연스럽게 이어지도록 디자인합니다.</>,
    img: '/images/sub/img-mask-lip-corner-line.png',
    pos: {
      pc: { top: '31.9rem', right: '14.3rem' },
      tablet: { top: '16.5rem', right: '8.1rem' },
    },
  },
  {
    id: '3',
    tit: '하부 입술',
    subTit: 'Lower Lip',
    txt: <>상하 볼륨 밸런스를 맞춰 전체적인 입술 조화를 완성합니다.</>,
    img: '/images/sub/img-mask-lower-lip.png',
    pos: {
      pc: { top: '34.1rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '17rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
];

// cert section data
const certData = [
  {
    bgImage: "/images/sub/img-cert-lip.jpg",
    tit: "가로확장 입술필러",
    txt: <>골드제이의원은 입술 미학의 새로운 패러다임을 열기 위해 끊임없는 연구와 노하우를 바탕으로 가로확장 입술필러 시그니처 프로그램을 개발·운영하고 있습니다.</>,
    certTxt: <>가로확장 입술필러<br /> 특허 상표권 등록</>,
    certImg: "/images/sub/img-cert-tiverook-mob.jpg",
  }
]

// tab section data
const tabProcessData = [
  {
    num: '1',
    tab: '입술 디자인 및 밸런스 측정',
    txt: (
      <>입술 길이, 인중 간격, 입꼬리 각도를 기준으로 가로 확장을 위한 볼륨 위치를 설계합니다.</>
    ),
  },
  {
    num: '2',
    tab: '국소마취 후 정밀 주입',
    txt: (
      <>필러 전용 마취제를 사용해 통증을 최소화하고, 미세 캐뉼라로 입술 외곽을 따라 일정한 깊이에 주입합니다.</>
    ),
  },
  {
    num: '3',
    tab: '윤곽 및 볼륨 조정',
    txt: (
      <>입술의 좌우 비율과 입꼬리 라인을 미세 조정해 볼륨감이 균일하게 유지되도록 합니다.</>
    ),
  },
  {
    num: '4',
    tab: '쿨링 및 진정 관리',
    txt: (
      <>시술 후 부기와 열감을 완화하고 필러가 자연스럽게 자리 잡도록 도와줍니다.</>
    ),
  },
];

// accordion section data
const accordionData = {
  titleKo: '가로확장 입술 필러 종류',
  // 영문일때 subTitEn, 한글일 때 subTitKo
  subTitEn: 'Types of Lip Fillers',
  // tab 있을 때 start
  tabs: ['더 채움', '벨로테로','레스틸렌 키스'],
  images: ['/images/sub/img-acco-chaeum.png', '/images/sub/img-acco-belotero.png', '/images/sub/img-acco-touchup-kiss01.png'],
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
          title: '피부밀착력이 우수해 자연스럽고 매끄러운 볼륨 유지',
          txt: (
            <>피부층에 균일하게 퍼져 이물감 없이 자연스러운 볼륨을 형성하며, 표면이 매끄럽게 정돈됩니다.</>
          ),
        },
        {
          num: '2.',
          title: '부기가 적고, 입술·이마 등 섬세한 부위에 적합',
          txt: (
            <>점도가 부드럽고 주입 후 부기가 적어, 움직임이 많은 부위에서도 자연스러운 결과를 유지합니다.</>
          ),
        },
        {
          num: '3.',
          title: '미국 FDA 승인, 전 세계 85개국에서 사용 중인 프리미엄 필러',
          txt: (
            <>안전성과 품질이 국제적으로 입증된 글로벌 브랜드 제품으로, 지속력과 안정성이 우수합니다.</>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '입술 전용으로 개발된 필러, 미국 FDA 및 국내 식약처 허가 완료',
          txt: (
            <>
              입술의 움직임과 피부 두께에 맞춰 설계되어, 자연스럽고 볼륨감 있는 입술을 연출합니다.
            </>
          ),
        },
        {
          num: '2.',
          title: '피부조직과의 결합력이 뛰어나 입술 탄력과 윤곽선 개선',
          txt: (
            <>히알루론산 입자가 조직과 부드럽게 결합해 입술의 탄력과 라인을 또렷하게 정돈합니다.</>
          ),
        },
        {
          num: '3.',
          title: '둥근 캐뉼라 사용으로 조직 손상 최소화',
          txt: (
            <>
              예민한 입술 부위에도 멍과 통증을 최소화하여 시술 후 회복이 빠르고 자연스러운 결과를
              유지합니다.
            </>
          ),
        },
      ],
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-lip01.jpg',
    tit: '세밀한 입꼬리 디자인',
    txt: (
      <>
        입꼬리의 각도와 길이를 개별 분석하여
        인중·턱선 비율에 맞는 가장 이상적인 입매를 완성합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-lip02.jpg',
    tit: '1:1 맞춤 필러 선택',
    txt: (
      <>
        벨로테로, 레스틸렌 키스, 더채움 중
        입술의 질감·두께·지속 기간을 고려해 맞춤 적용합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-lip03.jpg',
    tit: '자연스러운 입매 완성 기술',
    txt: (
      <>
        입술의 세로 볼륨이 아닌 가로 윤곽 중심 디자인으로
        밸런스 있고 세련된 인상을 연출합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-lip04.jpg',
    tit: '안전하고 부담 없는 시술',
    txt: (
      <>
        FDA · 식약처 인증 필러만을 사용해
        자극과 부작용을 최소화한 시술이 가능합니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '입술이 짧거나 가로 폭이 좁아 답답해 보이는 분',
    txt: <>입꼬리까지 자연스럽게 이어지는 입매를 원하시는 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '윗입술이 도드라져 비율이 맞지 않는 분',
    txt: <>상 · 하 입술의 균형을 조정해 자연스러운 입매를 완성하고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '웃을 때 입꼬리가 내려가 보이는 분',
    txt: <>입꼬리 라인을 부드럽게 확장해 인상을 밝히고 싶은 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '과한 볼륨감이 부담스러운 분',
    txt: <>자연스럽고 부드러운 입술 윤곽을 원하시는 분께 적합합니다.</>,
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

export default function LipFillerPage() {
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
          <div className="sub-tit">About Lip filler</div>
          <div className="tit">가로확장 입술필러란?</div>
          <p className="txt">
            기존 입술필러가 세로 볼륨 중심이라면, 이 시술은 입술의 가로 윤곽과 비율을 조정해 보다 자연스럽고 조화로운 입매를 만들어줍니다.<br/>
            골드제이의원의 가로확장 입술필러는 “세련된 볼륨감 + 입꼬리 라인의 부드러운 확장”을<br/>
            동시에 실현하는 정밀 디자인 시술입니다.
          </p>
        </div>
        <DragImage data={dragData} />
      </div>
      {/* drag section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Lip filler</div>
          <div className="tit">가로확장 입술필러의 장점</div>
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
          <div className="sub-tit">Lip filler Treatment</div>
          <div className="tit">가로확장 입술필러 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Lip Filler Lip Filler Lip Filler Lip Filler</div>
            <div className="item">Lip Filler Lip Filler Lip Filler Lip Filler</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* cert section start */}
      <div className="tit-sec cert-section" style={{background: `url(${certData[0]!.bgImage}) no-repeat 0 / cover`}}>
        <div className="content" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="box-tit">골드제이만의 독자적인 기술력과 노하우를 담았습니다.</div>
            <div className="sub-tit">오직 골드제이에서만 만날 수 있는</div>
            <div className="tit">{certData[0]?.tit}</div>
            <p className="txt">{certData[0]?.txt}</p>
          </div>
          <div className="img-wrap">
            <div className="img-box">
              <p className="txt">{certData[0]?.certTxt}</p>
            </div>
          </div>
          <div className="cert-box">
            <Image src={certData[0]!.certImg} alt="" width={212} height={300} />
          </div>
          <div className="txt-box">
            <p className="txt">본 명칭은 골드제이의원의 등록상표로, 지적재산권의 보호를 받습니다.<br className="only-pc" />
            무단 도용 복제 사용 시 상표법 및 부정경쟁방지법에 따라 민형사상 법적 책임이 부과됩니다. <br className="only-pc" />
            골드제이의원은 지적재산권 보호를 위해 모든 법적 조치를 취할 것입니다.</p>
          </div>
        </div>
      </div>
      {/* cert section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Lip filler Treatment Process</div>
          <div className="tit">가로확장 입술필러 시술 과정</div>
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
                <Image src={'/images/sub/img-sub-process02.jpg'} alt="" width={1440} height={520} />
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
                  src={'/images/sub/img-sub-process-mob02.jpg'}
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
          <div className="sub-tit">Gold J Lip filler Speciality</div>
          <div className="tit">
            골드제이 <br />
            가로확장 입술필러의 <br />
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
            <div className="sub-tit">Gold J Lip filler</div>
            <div className="tit">가로확장 입술필러 이런 분들께 권장합니다.</div>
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
          <Image src={'/images/sub/img-sub-recommend02.jpg'} alt="" width={488} height={620} />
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
                  입술은 생기, 눈밑은 밝기.둘을 같이 하면 인상이 훨씬 또렷하고 얼굴의 균형이 좋아집니다.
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
                  귀필러로 전체 윤곽 밸런스를 잡으면 얼굴이 더 깔끔하게 정리돼 보이며 앞·옆 라인 모두 자연스럽게 살아서 전체 인상이 더 고급스럽게 됩니다.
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
