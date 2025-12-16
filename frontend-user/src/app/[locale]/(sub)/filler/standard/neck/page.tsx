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
    afterImg: "/images/sub/img-drag-after-neck.jpg",
    beforeImg: "/images/sub/img-drag-before-neck.jpg",
  }
]

// card section data
const cards = [
  {
    title: '자연스럽게 펴지는 주름선',
    txt: (
      <>
        미세 입자 필러가 피부 진피층에 균일하게 퍼져 자연스럽게 <br/>
        주름선을 완화하고 매끄러운 피부결을 만듭니다.
      </>
    ),
    img: '/images/sub/img-neck-card01.jpg',
  },
  {
    title: '목 전용 필러 조합으로 부드러운 결과',
    txt: (
      <>
        바이리즌과 벨로테로 소프트의 점도 차이를 활용해 <br/>
        얕은 주름부터 깊은 주름까지 단계적으로 교정합니다.
      </>
    ),
    img: '/images/sub/img-neck-card02.jpg',
  },
  {
    title: '탄력 + 수분 동시 개선',
    txt: (
      <>
        히알루론산이 수분을 머금어 <br/>
        피부 속 촉촉함과 탄력을 동시에 되살립니다.
      </>
    ),
    img: '/images/sub/img-neck-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '목 중앙 주름선',
    subTit: 'Horizontal Neck Lines',
    txt: <>가장 깊게 자리한 가로 주름을 완화하고 피부결을 매끄럽게 정리합니다.</>,
    img: '/images/sub/img-mask-horizontal-neck-lines.png',
    pos: {
      pc: { bottom: '18rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '9rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '2',
    tit: '목 측면 잔주름',
    subTit: 'Fine Lines on Sides',
    txt: <>움직임이 잦은 옆목 부위의 미세한 주름까지 자연스럽게 펴줍니다.</>,
    img: '/images/sub/img-mask-fine-lines-on-sides.png',
    pos: {
      pc: { bottom: '19.6rem', left: '14.5rem' },
      tablet: { bottom: '10rem', left: '7rem' },
    },
  },
  {
    id: '3',
    tit: '쇄골 상단 피부',
    subTit: 'Upper Chest Line',
    txt: <>목과 이어지는 쇄골 위쪽의 얇은 피부층에 수분과 탄력을 더해</>,
    img: '/images/sub/img-mask-upper-chest-line.png',
    pos: {
      pc: { bottom: '12.4rem', right: '12rem' },
      tablet: { bottom: '6rem', right: '6rem' },
    },
  },
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    tab: '피부 상태 진단 및 디자인 설계 ',
    txt: (
      <>목 주름의 깊이, 방향, 탄력도를 분석해 필러 종류와 주입 깊이를 구체적으로 설계합니다.</>
    ),
  },
  {
    num: '2',
    tab: '국소마취 후 미세 캐뉼라 주입',
    txt: (
      <>얇고 부드러운 캐뉼라로 피부 손상을 최소화하며 필러를 주름선 방향으로 고르게 주입합니다.</>
    ),
  },
  {
    num: '3',
    tab: '볼륨 및 표면 정리',
    txt: (
      <>필러가 균일하게 퍼지도록 손끝으로 미세하게 정돈하며, 피부결이 자연스럽게 이어지도록 조정합니다.</>
    ),
  },
  {
    num: '4',
    tab: '쿨링 진정 및 마무리',
    txt: (
      <>시술 후 열감과 부기를 완화해 필러가 피부층에 안정적으로 자리 잡도록 관리합니다.</>
    ),
  },
];

// accordion section data
const accordionData = {
  titleKo: '목주름 지우개 필러 종류',
  // 영문일때 subTitEn, 한글일 때 subTitKo
  subTitEn: 'Types of Neck fillers',
  // tab 있을 때 start
  tabs: ['바이리즌', '벨로테로 소프트'],
  images: ['/images/sub/img-acco-byryzn.png','/images/sub/img-acco-belotero-soft.png'],
  // tab 있을 때 end
  tabList: [
    {
      items: [
        {
          num: '1.',
          title: '입자 크기가 고르게 분포되어 균일한 주름선 완화 효과',
          txt: (
            <>필러가 피부층에 균일하게 퍼져 자연스럽게 주름선을 채우며, 울퉁불퉁함 없이 매끄러운 결과를 제공합니다.</>
          ),
        },
        {
          num: '2.',
          title: '피부 밀착력과 보습력이 높아 수분감 있는 탄력 부여',
          txt: (
            <>히알루론산의 수분 유지력이 뛰어나 피부 깊은 층부터 촉촉한 탄력을 되살립니다.</>
          ),
        },
        {
          num: '3.',
          title: '리도카인(마취제) 함유로 통증과 불편감 최소화',
          txt: (
            <>시술 중 통증을 줄이고, 예민한 부위에도 부드럽게 주입되어 편안한 시술이 가능합니다.</>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '얇고 연약한 피부에 주입 시 경계감 없이 자연스러운 결과',
          txt: (
            <>피부층에 부드럽게 퍼지며 경계선이 도드라지지 않아, 얇은 피부에도 자연스럽게 연출됩니다.</>
          ),
        },
        {
          num: '2.',
          title: '주름선과 피부결 사이를 균일하게 메워 피부결 개선과 미세볼륨 보정에 효과적',
          txt: (
            <>피부결 사이의 미세한 공간을 채워 매끄러운 질감과 은은한 볼륨을 동시에 구현합니다.</>
          ),
        },
        {
          num: '3.',
          title: '리도카인(마취제) 함유로 통증과 불편감 최소화',
          txt: (
            <>리도카인이 함유되어 시술 중 통증이 거의 없으며, 시술 후에도 자극이 적어 빠른 회복이 가능합니다.</>
          ),
        },
      ],
    }
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-neck01.jpg',
    tit: '이중 필러 레이어링 기술',
    txt: (
      <>
        얕은 주름은 벨로테로 소프트로, 깊은 주름은 바이리즌으로 채워
        자연스럽고 단계적인 주름 완화 효과를 제공합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-demo.jpg',
    tit: '초미세 주입으로 매끄러운 피부결',
    txt: (
      <>
        0.01cc 단위로 정밀하게 주입하여
        불룩함 없이 매끈한 표면을 완성합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-neck03.jpg',
    tit: '수분감과 탄력을 동시에 강화',
    txt: (
      <>
        히알루론산의 수분 유지력으로
        목 피부가 촉촉하고 부드럽게 개선됩니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-neck04.jpg',
    tit: '장기적인 피부결 복원 효과',
    txt: (
      <>
        단순히 주름을 채우는 것이 아닌, 피부 구조를 안정화하여 지속적인 탄력 변화를 유도합니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '목의 가로 주름이 깊어 피부가 거칠어 보이는 분',
    txt: <>미세 필러로 주름선을 자연스럽게 펴고 싶은 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '잔주름이 많아 목 화장이 잘 뜨는 분',
    txt: <>피부결을 균일하게 정리해 부드럽게 개선하고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '얼굴은 젊어 보여도 목에서 나이를 느끼는 분',
    txt: <>목과 얼굴의 피부 나이를 함께 관리하고 싶은 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '필러의 자연스러운 결과를 선호하는 분',
    txt: <>벨로테로 소프트와 바이리즌의 부드러운 질감을 원하시는 분께 적합합니다.</>,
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
    url: "",
    img: "/images/sub/img-synergy-thermage02.jpg",
    tit: "커스텀 스킨 부스터",
    txt: <>개인별 피부 고민을 맞춰 디테일하고 안전하게 피부 볼륨을 만들어주는 시술</>
  },
  {
    url: "",
    img: "/images/sub/img-synergy-thermage03.jpg",
    tit: "밸런스 리프팅",
    txt: <>개인의 노화 진행 단계와 얼굴 구조에 따른 고민을 복합적으로 개선하는 시술</>
  },
  {
    url: "",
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

export default function NeckFillerPage() {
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
          <div className="sub-tit">About Neck filler</div>
          <div className="tit">목주름 지우개란?</div>
          <p className="txt">
            목은 얼굴보다 얇고 움직임이 많아 주름이 쉽게 생기고 회복이 더딘 부위입니다.<br/>
            골드제이의 목주름 지우개 프로그램은 목 피부의 주름선과 탄력 저하를 완화하기 위해 미세 입자의 히알루론산 필러(바이리즌, 벨로테로 소프트)를 <br/>
            진피층에 정밀하게 주입하는 비수술적 주름 개선 시술입니다. 피부층의 수분 함량과 탄력섬유를 복원시켜 주름선이 매끄럽게 펴지고,<br/>
            목 피부 전체가 부드럽고 윤기 있게 개선됩니다.
          </p>
        </div>
        <DragImage data={dragData} />
      </div>
      {/* drag section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Neck filler</div>
          <div className="tit">목주름 지우개의  장점</div>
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
          <div className="sub-tit">Neck filler Treatment</div>
          <div className="tit">목주름 지우개 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Neck Filler Neck Filler Neck Filler Neck Filler</div>
            <div className="item">Neck Filler Neck Filler Neck Filler Neck Filler</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Neck filler Treatment Process</div>
          <div className="tit">목주름 지우개 시술 과정</div>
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
                <Image src={'/images/sub/img-tab-demo-bg.jpg'} alt="" width={1440} height={520} />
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
          <div className="sub-tit">Gold J Neck filler Speciality</div>
          <div className="tit">
            골드제이 <br />
            목주름 지우개의 <br />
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
            <div className="sub-tit">Gold J Neck filler</div>
            <div className="tit">목주름 지우개 이런 분들께 권장합니다.</div>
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
                  목주름 필러와 함께하면 목·얼굴 라인이 동시에 정돈되고 눈밑 그늘이 밝아져 전체 인상이 더욱 매끄럽고 어려 보이게 완성됩니다.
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
                    목주름 필러와 함께하면 목·측면 라인이 동시에 정돈되고 엘프귀 필러로 볼륨이 보완되어 전체 실루엣이 더욱 부드럽고 세련되게 완성됩니다. 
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
