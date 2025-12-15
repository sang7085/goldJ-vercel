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
import CountUp from 'react-countup';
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
    title: '피부 속 콜라겐 재생',
    txt: (
      <>
        PLLA 성분이 진피층을 자극해 자연스러운 <br />
        콜라겐 생성을 유도, 시간이 지날수록 탄력 있고 <br />
        단단한 피부로 개선됩니다.
      </>
    ),
    img: '/images/sub/img-juvelook-card01.jpg',
  },
  {
    title: '수분감과 탄력 동시 개선',
    txt: (
      <>
        히알루론산(HA)이 피부에 즉각적인
        <br />
        수분 공급을 더해 속부터 촉촉하고 탱탱한 <br />
        피부결을 만들어줍니다.
      </>
    ),
    img: '/images/sub/img-juvelook-card02.jpg',
  },
  {
    title: '자연스럽고 오래가는 효과',
    txt: (
      <>
        인위적인 볼륨이 아닌 피부 본연의 <br />
        재생 효과로 오래 지속되는 탄력과 밀도 <br />
        개선을 경험할 수 있습니다.
      </>
    ),
    img: '/images/sub/img-juvelook-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '볼·광대·여드름 흉터 부위',
    subTit: 'Cheeks · Cheekbones · Acne',
    txt: (
      <>
        탄력 저하, 모공 확장, 움푹 패인 흉터 부위에 PDLLA 성분이 콜라겐 생성을 촉진해 매끄럽고
        균일한 피부결로 개선합니다.
      </>
    ),
    img: '/images/sub/img-mask-mouth-nasolabial-fold-area.png',
    pos: {
      pc: { top: '26.6rem', right: '13.1rem' },
      tablet: { top: '13.6rem', right: '6.1rem' },
    },
  },
  {
    id: '2',
    tit: '목',
    subTit: 'Neck',
    txt: (
      <>
        피부가 얇고 탄력이 쉽게 떨어지는 부위로, 콜라겐 재생을 촉진해 주름 완화와 피부결 탄력을
        높여줍니다.
      </>
    ),
    img: '/images/sub/img-mask-neck.png',
    pos: {
      pc: { bottom: '16.8rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '8.4rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '3',
    tit: '눈가',
    subTit: 'Eye area',
    txt: (
      <>
        미세한 주름과 탄력 저하가 생기기 쉬운 부위로, 콜라겐 생성을 유도해 잔주름 완화와 피부결 개선
        효과를 줍니다.
      </>
    ),
    img: '/images/sub/img-mask-eyearea.png',
    pos: {
      pc: { top: '20.7rem', right: '11.3rem' },
      tablet: { top: '10.8rem', right: '5.7rem' },
    },
  },
  {
    id: '4',
    tit: '입가·팔자 주름',
    subTit: 'Mouth and Nasolabial Fold Area',
    txt: <>팔자주름, 입가 늘어짐 등으로 인한 피부 탄력 저하와 잔주름 완화에 효과적입니다.</>,
    img: '/images/sub/img-mask-moutharea.png',
    pos: {
      pc: { top: '32.1rem', left: '14rem' },
      tablet: { top: '16rem', left: '7rem' },
    },
  },
];

const lineupTabs = [
  {
    label: '아이 I',
    img: '/images/sub/img-lineup01.png',
    title: 'JUVELOOK - I',
    desc: (
      <>
        민감한 눈가, 눈밑 전용 콜라겐 부스터로
        <br />
        얇고 민감한 피부에 맞춰 작아진 입자로
        <br />더 효과적인 반응과 결절 가능성을 낮췄습니다.
      </>
    ),
  },
  {
    label: '스킨 Skin',
    img: '/images/sub/img-lineup02.png',
    title: 'JUVELOOK - Skin',
    desc: (
      <>
        피부 본연이 가지고 있는 콜라겐 생성을 도와<br />
        건강하고 맑은 피부로 되돌리는 <br />
        자가조직 재생 콜라겐 부스터입니다.
      </>
    ),
  },
  {
    label: '볼륨 Volume',
    img: '/images/sub/img-lineup03.png',
    title: 'JUVELOOK - Volume',
    desc: (
      <>
        고분자 PCLLA와 히알루론산을 결합시켜 <br />
        부족한 부분을 채우고 피부 탄력을 증가시키는 <br />
        콜라겐 부스터입니다.
      </>
    ),
  },
  {
    label: '글램 Glam',
    img: '/images/sub/img-lineup04.png',
    title: 'JUVELOOK - Glam',
    desc: (
      <>
        더 커진 입자크기로 진피층, 지방층에서 <br />
        직접적인 볼륨 증가 효과를 기대할 수 있어 <br />
        자연스러운 볼륨 개선에 도움을 줍니다.
      </>
    ),
  },
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    txt: (
      <>피부 노화로 인해 모공이 늘어나고 주름이 깊어지며, 진피층의 수분과 콜라겐이 부족해 지친 피부 상태가 됩니다.</>
    ),
    tab: '탄력 저하와 콜라겐 감소',
  },
  {
    num: '2',
    txt: (
      <>
        피부 노화로 인해 모공이 늘어나고 주름이 깊어지며진피층의 수분과 콜라겐이 부족해 지친 피부 상태가 됩니다.
      </>
    ),
    tab: '탄력 저하와 콜라겐 감소',
  },
  {
    num: '3',
    txt: (
      <>
        새롭게 생성된 콜라겐과이 피부 구조를 강화해 모공이 조여지고 피부결이 매끄러워지며 탄력 있는 피부로 개선됩니다.
      </>
    ),
    tab: '시술 후',
  },
];

// accordion section data
const accordionData = {
  titleKo: '쥬베룩 시술 종류',
  // 영문일때 subTitEn, 한글일 때 subTitKo
  subTitEn: 'Types of juve look',
  // tab 있을 때 start
  tabs: ['쥬베룩 스킨', '쥬베룩 볼륨', '쥬베룩 아이', '쥬베룩 글램'],
  images: [
    '/images/sub/img-acco-juvelook-skin.png',
    '/images/sub/img-acco-juvelook-volume.png',
    '/images/sub/img-acco-juvelook-i.png',
    '/images/sub/img-acco-juvelook-glam.png',
  ],
  // tab 있을 때 end
  tabList: [
    {
      items: [
        {
          num: '1.',
          title: ' PDLLA 미세입자의 콜라겐 재생',
          txt: <>PDLLA 성분이 섬유아세포를 자극하여 자연적인 자가 콜라겐 생성을 촉진합니다.</>,
        },
        {
          num: '2.',
          title: '히알루론산의 즉각적 보습 시너지',
          txt: <>히알루론산 성분이 피부에 즉각적인 수분을 공급하여 보습력을 향상시키고, PDLLA와 함께 작용합니다.</>,
        },
        {
          num: '3.',
          title: '낮은 결절 발생 위험',
          txt: (
            <>입자 크기가 작고 둥글어 기존 콜라겐 촉진제 대비 결절(뭉침) 발생 위험이 낮아 안전하게 시술 가능합니다.</>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '공인된 안전성 확보',
          txt: <>미국 FDA 및 한국 KFDA의 승인으로 안전성을 입증받은 콜라겐 부스터 제품입니다.</>,
        },
        {
          num: '2.',
          title: '콜라겐 재생과 수분 충전',
          txt: <>고분자 PDLLA (폴리락타이드)와 히알루론산(HA)을 결합시켜 부족한 볼륨을 채워주는 콜라겐 부스터입니다.</>,
        },
        {
          num: '3.',
          title: '볼륨과 탄력 증진 목표',
          txt: <>일반 쥬베룩(스킨)보다 입자가 커서 꺼진 부위의 볼륨 개선에 더욱 효과적입니다.</>,
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '핵심 성분 콜라겐 생성 유도체 (PDLLA)',
          txt: <>쥬베룩 아이는 PDLLA (폴리락타이드)를 주성분으로 하며 피부 피층에서 자가 콜라겐 생성을 촉진하여 근본적인 잔주름 및 탄력 개선을 유도합니다.</>,
        },
        {
          num: '2.',
          title: '민감 부위 최적화 미세 입자',
          txt: <>PDLLA 입자 크기가 기존 쥬베룩 볼륨보다 더 미세하게 구성되어, 눈가처럼 피부가 얇고 민감한 부위에 시술할 때 보다 안전하고 균일한 효과를 내도록 설계되었습니다.</>,
        },
        {
          num: '3.',
          title: '미세 입자 크기',
          txt: <>기존 쥬베룩 볼륨보다 약 20μm 더 미세한 입자로 구성되어 있습니다.</>,
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '핵심 성분 콜라겐 생성 유도체 (PDLLA)',
          txt: <>쥬베룩 라인업의 핵심인 PDLLA (폴리락타이드)와 히알루론산(HA) 성분을 기반으로 합니다.</>,
        },
        {
          num: '2.',
          title: '넓은 부위 및 바디 볼륨 특화',
          txt: <>쥬베룩 글램은 넓은 부위나 깊은 주름 개선, 특히 바디 부위(손등, 엉덩이, 무릎 주변 등)의 볼륨감이 필요한 곳에 특화된 제품입니다.</>,
        },
        {
          num: '3.',
          title: '입자 크기 특이점',
          txt: <>큰 입자는 주로 피하 지방층에 작용하여 즉각적인 볼륨 수복과 함께 꺼진 볼이나 깊은 주름 부위의 볼륨 회복에 최적화된 효과를 제공합니다.</>,
        },
      ],
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-sculptra01.jpg',
    tit: '1 : 1 원장님 맞춤 상담',
    txt: (
      <>피부 탄력 저하 원인을 정확히 진단하고, 개인별 상태에 맞는 시술 부위와 용량을 설계합니다</>
    ),
  },
  {
    img: '/images/sub/img-hand-sculptra02.jpg',
    tit: '정품 · 정량 쥬베룩 사용',
    txt: <>모든 쥬베룩 제품은 정품 인증 제품만 사용하며 투명하게 관리하여 안전하고 믿을 수 있는 시술을 진행합니다.</>,
  },
  {
    img: '/images/sub/img-hand-sculptra03.jpg',
    tit: '자연스럽고 섬세한 볼륨 디자인',
    txt: <>골드제이의 감각적인 볼륨 설계로 인위적이지 않은 입체감과 탄력 개선을 구현합니다.</>,
  },
  {
    img: '/images/sub/img-hand-sculptra04.jpg',
    tit: '안전 중심의 프리미엄 시스템',
    txt: <>무균 환경 관리와 1회용 소모품 사용으로 감염 걱정 없이 안전한 시술 환경을 제공합니다.</>,
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '모공 및 흉터 고민',
    txt: (
      <>넓어진 모공, 여드름 흉터, 패인 자국 개선하고 싶은 분께 추천됩니다.</>
    ),
  },
  {
    num: '2',
    tit: '탄력 저하 및 잔주름',
    txt: <>피부 밀도 및 탄력 증진, 눈가 등 미세 잔주름 개선을 원하는 분께 추천됩니다.</>,
  },
  {
    num: '3',
    tit: '자연스러운 볼륨 회복 ',
    txt: <>꺼진 볼, 관자, 깊은 팔자주름 등 자연스러운 볼륨 회복 효과를 원하는 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '장기적인 피부 재생',
    txt: <>근본적인 피부 건강 증진 및 오래 지속되는 안티에이징 효과를 원하시는 분께 추천됩니다.</>,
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

export default function JuvelookPage() {
  const isDevice = useDevice();
  const swiperRef = useRef<any>(null);
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);
  const [tabActiveIndex, setTabActiveIndex] = useState(0);

  // video motion start
  const videoSecRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLDivElement | null>(null);
  const wallLeftRef = useRef<HTMLDivElement | null>(null);
  const wallRightRef = useRef<HTMLDivElement | null>(null);

  // tab
  const [activeTab, setActiveTab] = useState(0);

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
          <div className="sub-tit">About JUVE LOOK</div>
          <div className="tit">쥬베룩이란?</div>
          <p className="txt">
            쥬베룩은다공성 망상 구조 PDLLA 성분스킨부스터 타입의 콜라겐 리모델링 주사입니다.
            <br />
            피부 깊은 층에서 콜라겐 생성을 촉진하고, 수분감과 탄력을 동시에 개선하여 매끄럽고 탄탄한
            피부결을 만들어 줍니다.
            <br />
            즉각적인 수분 공급 효과와 더불어, 시간이 지날수록 피부 속에서 자연스럽게 차오르는 탄력을
            경험할 수 있는 재생형 스킨부스터입니다.
          </p>
        </div>
        <div className="img-box mgt-small" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-juvelook01.png'}
            alt=""
            width={954}
            height={460}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-juvelook01-mob.png'}
            alt=""
            width={332}
            height={160}
          />
        </div>
      </div>
      {/* tab text section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of JUVE LOOK</div>
          <div className="tit">쥬베룩의 장점</div>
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
          <div className="sub-tit">JUVE LOOK Treatment</div>
          <div className="tit">쥬베룩 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">JUVE LOOK JUVE LOOK JUVE LOOK</div>
            <div className="item">JUVE LOOK JUVE LOOK JUVE LOOK</div>
          </div>
        </div>
      </div>
      {/* mask section end */}

      {/* line up section start */}
      <div className="line-up-section con-1440 tit-sec">
        <div className="tit-wrap">
          <div className="sub-tit">JUVELOOK Line-up</div>
          <div className="tit">부위별 맞춤 입자 사이즈 가이드</div>
        </div>
        <div className="content">
          {/* tab buttons */}
          <div className="hide-tab">
            {lineupTabs.map((tab, i) => (
              <button
                key={i}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {/* tab panels */}
          <div className="tab-panel">
            {lineupTabs.map((tab, i) => (
              <div key={i} className={`tab-list ${activeTab === i ? 'active' : ''}`}>
                <div className="img-box">
                  <Image src={tab.img} alt="" width={160} height={345} />
                </div>
                <div className="info-box">
                  <div className="tit">{tab.title}</div>
                  <p className="txt">{tab.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* line up section end */}

      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">SCULPTRA Treatment Process</div>
          <div className="tit">스컬트라 시술 과정</div>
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
          <div className="sub-tit">Gold J JUVE LOOK Speciality</div>
          <div className="tit">
            골드제이
            <br />
            쥬베룩의 특별함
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
      {/* after care section start */}
      <div className="after-care-section con-1440 tit-sec">
        <div className="content" data-aos="fade-up">
          <div className="left-box">
            <div className="tit-wrap">
              <div className="sub-tit">GOLD J After-care Program</div>
              <div className="tit">당신의 피부, 회복까지 아름답게</div>
              <p className="txt">
                시술의 결과는 시술 직후로 끝나지 않습니다. 골드제이는 고객의 피부가 더욱 안정적이고
                건강하게 회복될 수 있도록 전문적인 애프터 케어 프로그램을 제공합니다.
              </p>
              <p className="txt">
                콜라겐 주사 이후, <span>아르기닌 · 아미노산</span>등 영양 성분을 보충하여 피부 속
                콜라겐 합성을 촉진하고, 시술 효과를 극대화합니다. 작은 차이가 결과를 바꾸듯,
                골드제이는 시술 후의 케어까지 세심하게 설계합니다.
              </p>
            </div>
            <div className="img-wrap">
              <div className="img-box">
                <Image
                  src={'/images/sub/img-after-care-other01.jpg'}
                  alt=""
                  width={170}
                  height={120}
                />
              </div>
              <div className="img-box">
                <Image
                  src={'/images/sub/img-after-care-other02.jpg'}
                  alt=""
                  width={170}
                  height={120}
                />
              </div>
            </div>
          </div>
          <div className="right-box">
            <div className="img-box">
              <Image src={'/images/sub/img-after-care.png'} alt="" width={600} height={600} />
            </div>
          </div>
        </div>
      </div>
      {/* after care section end */}
      {/* sub heritage section start */}
      <div className="tit-sec heritage-section type2">
        <div className="content">
          <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="tit">Gold J Heritage</div>
              <div className="img-box">
                <Image src={'/images/sub/icon-heritage-type2.svg'} alt="" width={90} height={90} />
              </div>
              <p className="txt">
                골드제이는 볼륨만 10년 이상 연구한 이현주 원장님의 노하우를
                <br className="only-pc" />
                계승하여 볼륨 리프팅 연구를 위한 <br className="only-pc" />
                콜라겐 센터를 설립하였습니다.
              </p>
              <p className="txt">
                골드제이 콜라겐 센터는 원장님의 정확한 1:1 개별 커스텀이 진행됩니다.
                <br className="only-pc" />
                노화를 예방하는 최적의 시술을 끊임없이 연구하며 <br className="only-pc" />
                앞으로도 많은분들의 아름다움을 골드제이가 함께하겠습니다.
              </p>
            </div>
          </div>
          <div className="right-box" data-aos="fade-up">
            <Image src={'/images/sub/img-heritage-type2.png'} alt="" width={705} height={622} />
          </div>
        </div>
      </div>
      {/* recommend section start */}
      <div className="tit-sec recommend-section">
        <div className="content" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Gold J SCULPTRA</div>
            <div className="tit">스컬트라 이런 분들께 권장합니다</div>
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
              <Link href="/ko/age-reset/standard/radiesse">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-radiesse.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">레디어스</div>
                  <p className="txt">
                    레디어스의 즉각적인 탄력 · 윤곽 보강에 스컬트라의 장기 콜라겐 재생이 더해져 짧은
                    타임라인과 긴 타임라인을 모두 잡는 탄력 시너지가 완성됩니다.
                  </p>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide className="balance-list">
              <Link href="/ko/age-reset/standard/elravie-re2o">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-elravie-re2o.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">엘라비에 리투오</div>
                  <p className="txt">
                    스컬트라가 전체 볼륨 재생을 돕고, 엘라비에 리투오가 부족한 부분을 자연스럽게
                    채워 볼륨· 탄력을 균형 있게 잡는 맞춤형 리프팅이 됩니다.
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
          <button className="primary-btn big center">
            <span>비포 & 애프터 전체보기</span>
          </button>
        </div>
      </div>
      {/* review section end */}
    </>
  );
}
