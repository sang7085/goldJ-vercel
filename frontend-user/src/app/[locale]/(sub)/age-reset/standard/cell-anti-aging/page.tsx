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
    title: '항노화 효과',
    txt: (
      <>
        줄기세포 유래 성분이 피부의 균형을 돕고<br/>
        시간이 지날수록 자연스러운 탄력과 윤기를 선사합니다.
      </>
    ),
    img: '/images/sub/img-cell-anti-aging-card01.jpg',
  },
  {
    title: '몸의 활력',
    txt: (
      <>
        피부뿐 아니라 몸 전체의 컨디션 밸런스를 고려해<br/>
        피로감과 활력을 함께 케어하는 프로그램입니다.
      </>
    ),
    img: '/images/sub/img-cell-anti-aging-card02.jpg',
  },
  {
    title: '손상된 혈관 재생',
    txt: (
      <>
        외부 자극과 노화로 약해진 피부 장벽을 안정적으로<br/>
        관리해 건강하고 탄탄한 피부 컨디션으로 회복시켜줍니다.
      </>
    ),
    img: '/images/sub/img-cell-anti-aging-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '얼굴전체',
    subTit: 'Full Face',
    txt: (
      <>
        피부 재생·탄력 회복, 잔주름 완화를 도와줍니다.
      </>
    ),
    img: '/images/sub/img-mask-full-face.png',
    pos: {
      pc: { top: '26.6rem', right: '13.1rem' },
      tablet: { top: '13.6rem', right: '6.1rem' },
    },
  },
  {
    id: '2',
    tit: '목·손등',
    subTit: 'Neck & Hands',
    txt: (
      <>
        필요 시 함께 시술이 가능하며 탄력 저하나 잔주름이 두드러지는 부위에 주로 진행됩니다.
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
    tit: '입가·팔자 주름',
    subTit: 'Mouth and Nasolabial Fold Area',
    txt: <>팔자주름, 입가 늘어짐 등으로 인한 피부 탄력 저하와 잔주름 완화에 효과적입니다.</>,
    img: '/images/sub/img-mask-moutharea.png',
    pos: {
      pc: { top: '37.1rem', left: '8rem' },
      tablet: { top: '18.5rem', left: '4rem' },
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
      <>개인의 피부 상태, 탄력 저하 정도, 주름 위치 등을 전문의가 세밀하게 분석합니다.</>
    ),
    tab: '1:1 맞춤상담',
  },
  {
    num: '2',
    txt: (
      <>
        혈액을 채취하여, 외부 물질 없이 자연 유래 성장인자를 얻기 위한 준비 단계입니다.<br/>
        자가 혈액을 사용하므로 부작용 위험이 적고, 피부 친화도가 높습니다.
      </>
    ),
    tab: '자가 혈액 채취',
  },
  {
    num: '3',
    txt: (
      <>
        채취된 혈액을 전문 장비로 분리·정제하여, 피부 재생을 촉진하는 성장 인자를 고농도로 추출합니다.
      </>
    ),
    tab: '추출 혈액에서 줄기세포 성장인자 추출',
  },
  {
    num: '4',
    txt: (
      <>
        필요 부위에 맞춰 섬세하게 시술됩니다. 시술 직후에도 부담 없는 회복력으로 피부 속부터 젊어지는 변화를 경험할 수 있습니다.
      </>
    ),
    tab: '셀 안티에이징 주사 투여',
  },
];

// accordion section data
const accordionData = {
  subTitKo: "피부의 시간을 되돌리는 세포 리제너레이션 프로그램",
  title: "CELLULAR ANTI-AGING",
  image: "/images/sub/img-acco-cell-anti-aging.png",
  items: [
    {
      num: "1.",
      title: "인증받은 줄기세포 기반 피부 케어",
      txt: (
        <>
          FDA·CE·KFDA 인증을 받은 미라셀스마트엠셀을 통해 자가 조직에서 추출한 세포 유래 성분을 활용해 피부 진피층에 주입합니다
        </>
      )
    },
    {
      num: "2.",
      title: "고농축 세포 추출·농축 시스템",
      txt: (
        <>
          자동 회전 로터와 특허 밸브기술을 통해 혈액이나 조직에서 높은 생존률의 세포를 선택적으로 분리·농축합니다.
        </>
      )
    },
    {
      num: "3.",
      title: "생존률 및 회수율 극대화 설계",
      txt: (
        <>
          세포 손상을 줄이기 위한 자동 제어 및 구조 설계를 적용해, 분리된 세포의 생존율을 99% 수준까지 확보할 수 있게 설계되어 있습니다.
        </>
      )
    }
  ]
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-cell-anti-aging01.jpg',
    tit: '우수한 세포를 추출하는 기술력',
    txt: (
      <>줄기세포 공식 인증 병원 미국 FDA, 유럽 CE, KFDA  모두 인증받은 미라셀 스마트엠셀을 통해 줄기세포를 채취해 피부에 주입합니다.</>
    ),
  },
  {
    img: '/images/sub/img-hand-cell-anti-aging02.jpg',
    tit: '안전한 줄기세포 시술',
    txt: <>자가 유래 세포 사용과 추출 기술 덕분에 면역 거부 반응과 이물감이 적어 안전한 재생 효과를 기대할 수 있습니다.</>,
  },
  {
    img: '/images/sub/img-hand-cell-anti-aging03.jpg',
    tit: '개인별 맞춤 안티에이징 솔루션',
    txt: <>개인별 맞춤 상담으로 시술 시너지 극대화해 속부터 젊어지는 안티에이징 케어를 제공합니다.</>,
  },
  {
    img: '/images/sub/img-hand-cell-anti-aging04.jpg',
    tit: '배양하지않는 시술',
    txt: <>환자의 혈액이나 지방에서 줄기세포를 추출 당일 주입함으로써, 배양 과정의 감염 및 변형 위험 없이 안전한 시술을 합니다.</>,
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '피부 탄력이 떨어진 분',
    txt: (
      <>시간이 지나며 피부가 늘어지고 처짐이 느껴지는 분</>
    ),
  },
  {
    num: '2',
    tit: '피부결이 거칠고 윤기가 없는 분',
    txt: <>건조하고 칙칙한 피부결을 매끄럽게 관리하고 싶은 분</>,
  },
  {
    num: '3',
    tit: '잔주름이나 탄력 저하가 고민인 분 ',
    txt: <>세밀한 주름이 늘어나고 피부 탄력이 전보다 약해진 분</>,
  },
  {
    num: '4',
    tit: '자연스럽고 건강한 피부를 유지하고 싶은 분',
    txt: <>인위적인 변화보다 피부 본연의 힘을 되찾고 싶은 분</>,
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

export default function CellAntiAginPage() {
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
      <div className={`tit-sec sub-hero-section`}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">About Cellular anti-aging</div>
          <div className="tit">셀 안티에이징이란?</div>
          <p className="txt">
            세포부터 안티에이징 골드제이의 셀 안티에이징은 FDA 승인을 받은 안전하고 효과적인 시술입니다.<br/>
            골드제이의원에서는 치료에 활용 가능한 성체줄기세포를 사용하고 있습니다.<br/>
            줄기세포는 다양한 세포로 분화할 수 있는 잠재력을 지닌 세포로 피부 및 조직 연구 분야에서 중요한 역할을 하고 있습니다.<br/>
            골드제이는 이러한 줄기세포 연구의 과학적 원리를 기반으로 피부 본연의 균형과 활력을 유지할 수 있도록 돕는 프리미엄 셀 안티에이징 프로그램을 선보입니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-cell-anti-aging01.png'}
            alt=""
            width={954}
            height={540}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-cell-anti-aging01-mob.png'}
            alt=""
            width={335}
            height={173}
          />
        </div>
      </div>
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Cellular anti-aging</div>
          <div className="tit">셀 안티에이징의 장점</div>
        </div>
        <div className={`card-wrap col-${cards.length}`} data-aos="fade-up">
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
      {/* card section end */}
      {/* anti clock section start */}
      <div className="anti-clock-section">
        <div className="content" data-aos="fade-up">
          <div className="left-box">
            <div className="tit-wrap">
              <div className="tit">
                시간의 흔적이 느껴질 때,
              </div>
              <p className="txt">
                피부 본연의 균형과 활력을 되찾는 셀 안티에이징 케어. <br />
                줄기세포 연구 기반의 과학적 접근으로 지친 피부에 <br />
                자연스러운 생기를 더합니다.
              </p>
            </div>
          </div>
          <div className="clock-wrap">
            <div className="clock">
              <Image src={"/images/sub/img-anti-clock-circle.png"} alt="" width={392} height={392} />
              <div className="clock-hands">
                <div className="hour-hand"></div>
                <div className="minute-hand"></div>
                <div className="circle"></div>
              </div>
            </div>
          </div>
          <div className="right-box">
            <div className="tit-wrap">
              <div className="tit">
                Cellular Anti-Aging
              </div>
              <p className="txt">
                골드제이의 셀 안티에이징은 FDA 승인을 받은 <br/>
                안전하고 효과적인 시술입니다. 골드제이는 치료에 <br/>
                활용 가능한 성체줄기세포를 사용하고 있습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* anti clock section endx */}
      {/* mask section start */}
      <div className="tit-sec sub-mask-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Cellular anti-aging Treatment</div>
          <div className="tit">셀 안티에이징 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">CELLULAR ANTI-AGING CELLULAR ANTI-AGING</div>
            <div className="item">CELLULAR ANTI-AGING CELLULAR ANTI-AGINGK</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* anti process section start */}
      <div className="anti-process-section con-1440 tit-sec">
        <div className="tit-wrap">
          <div className="tit"><span>5Cell Synergy</span> 다시 태어나는 피부 시간</div>
          <div className="txt-box"><span>5가지 세포가 함께 존재하여야 재생의 효과가 극대화됩니다.</span></div>
          <p className="txt">골드제이의원 셀 안티에이징은 재생에 필수적인 5가지 세포를 모두 함께 이식합니다.</p>
        </div>
        <div className="img-box">
          <Image className="only-pc" src={"/images/sub/img-anti-process.png"} alt="" width={1366} height={300} />
          <Image className="only-mob" src={"/images/sub/img-anti-process-mob.png"} alt="" width={1366} height={300} />
        </div>
      </div>
      {/* anti process section end */}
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
          <div className="sub-tit">Cellular anti-aging Treatment Process</div>
          <div className="tit">셀 안티에이징 시술 과정</div>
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
                <Image src={'/images/sub/img-sub-process08.jpg'} alt="" width={1440} height={520} />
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
                  src={'/images/sub/img-sub-process-mob08.jpg'}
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
          <div className="sub-tit">Gold J Cellular anti-aging Speciality</div>
          <div className="tit">
            골드제이
            <br />
            셀 안티에이징의 특별함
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
            <div className="sub-tit">Gold J Cellular anti-aging</div>
            <div className="tit">셀 안티에이징 이런 분들께 권장합니다</div>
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
              <Link href="/ko/age-reset/standard/sculptra">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-sculptra.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">스컬트라</div>
                  <p className="txt">
                    레디어스의 즉각적인 탄력 · 윤곽 보강에
                    스컬트라의 장기 콜라겐 재생이 더해져
                    짧은 타임라인과 긴 타임라인을 모두 잡는 
                    탄력 시너지가 완성됩니다.
                  </p>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide className="balance-list">
              <Link href="/ko/age-reset/standard/juvelook">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-juvelook.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">쥬베룩</div>
                  <p className="txt">
                    레디어스가 깊은 탄력 구조를 잡아주고,
                    쥬베룩이 표층 결·윤기를 채워 탄력 + 피부결을 
                    동시에 개선하는 복합 안티에이징 효과를 
                    만듭니다.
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
