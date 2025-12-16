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
import CountUp from 'react-countup';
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
    afterImg: "/images/sub/img-drag-after-balanced-smile.jpg",
    beforeImg: "/images/sub/img-drag-before-balanced-smile.jpg",
  }
]


const handAngle = [
  { hour: 0, minute: 180 },
  { hour: 90, minute: 240 },
  { hour: 215, minute: 0 },
  { hour: 270, minute: 25 },
];

const clockData = [
  {
    hourTxt: <>Age reset solution</>,
    img: '/images/sub/img-clock-bg-sub01.png',
    tit: 'Age reset solution',
    subTit: '에이지 리셋 솔루션',
    desc: (
      <>
        골드제이의 에이지 리셋 솔루션은 단순한 리프팅이 아닌 얼굴의 <br className="only-pc" />
        균형 · 탄력 · 표정까지 섬세하게 조율하는 프리미엄 프로그램입니다.
        <br className="only-pc" />
        대표 시그니처인 밸런스 리프팅, 글로우핏 아이즈, 밸런스드 스마일을 <br className="only-pc" />
        통해 당신의 시간을 되돌리는 듯한 변화를 경험해보세요.
      </>
    ),
  },
  {
    hourTxt: <>Age reset solution</>,
    img: '/images/sub/img-clock-bg-sub02.png',
    tit: 'Age reset solution',
    subTit: '밸런스 리프팅',
    desc: (
      <>
        골드제이 밸런스 리프팅은 실리프팅, 필러, 보톡스를 <br className="only-pc" />
        피부 상태 · 볼륨 · 탄력 저하 정도에 맞춰 조합하는 맞춤 시술로 <br className="only-pc" />
        자연스러운 인상 개선과 조화로운 윤곽을 동시에 완성합니다.
      </>
    ),
  },
  {
    hourTxt: <>Age reset solution</>,
    img: '/images/sub/img-clock-bg-sub03.png',
    tit: 'Age reset solution',
    subTit: '밸런스드 스마일',
    desc: (
      <>
        골드제이 글로우핏 아이즈(GLOW FIT EYES) 는 <br className="only-pc" />
        눈가 주변부의 탄력 저하, 주름, 꺼짐, 다크서클 등을 개선하는 <br className="only-pc" />
        에이지 리셋(AGE RESET) 시그니처 복합 프로그램입니다.
      </>
    ),
  },
  {
    hourTxt: <>Age reset solution</>,
    img: '/images/sub/img-clock-bg-sub04.png',
    tit: 'Age reset solution',
    subTit: '에이지 리셋 솔루션',
    desc: (
      <>
        골드제이 밸런스드 스마일(Balanced Smile) 은 <br className="only-pc" />
        입가 주변의 팔자주름, 마리오네트라인, 입가 세로주름 등 <br className="only-pc" />
        노화로 인해 탄력이 떨어진 부위를 집중적으로 개선하는 <br className="only-pc" />
        입가 전용 시그니처 복합 리프팅 프로그램입니다.
      </>
    ),
  },
];

// card section data
const cards = [
  {
    title: '입가 주변부 전용 맞춤 리프팅',
    txt: (
      <>
        팔자주름, 마리오네트, 입가 꺼짐 등 부위별 원인에 맞춰<br />
        필러·실리프팅·보톡스를 조합하여 근본적으로 개선합니다.
      </>
    ),
    img: '/images/sub/img-balanced-smile-card01.jpg',
  },
  {
    title: '자연스러운 미소 라인 복원',
    txt: (
      <>
        리프팅과 볼륨 조화를 동시에 잡아<br />
        웃을 때의 인상까지 부드럽고 자연스럽게 개선합니다.
      </>
    ),
    img: '/images/sub/img-balanced-smile-card02.jpg',
  },
  {
    title: '단기 효과 + 장기 유지력',
    txt: (
      <>
        시술 직후 리프팅 효과가 즉각적으로 나타나며, 콜라겐 <br />
        재생이 진행되면서 장기적으로 탄력 유지가 가능합니다.
      </>
    ),
    img: '/images/sub/img-balanced-smile-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '팔자주름',
    subTit: 'Nasolabial Fold',
    txt: <>깊게 패인 팔자주름을 완화해 자연스럽고 부드러운 인상을 만듭니다.</>,
    img: '/images/sub/img-mask-nasolabial-fold.png',
    pos: {
      pc: { top: '31.9rem', right: '14.3rem' },
      tablet: { top: '16.5rem', right: '8.1rem' },
    },
  },
  {
    id: '2',
    tit: '마리오네트 라인',
    subTit: 'Marionette Line',
    txt: <>입꼬리 아래로 이어지는 세로 주름을 개선해 처진 인상을 생기 있고 환하게 회복합니다.</>,
    img: '/images/sub/img-mask-marionette.png',
    pos: {
      pc: { top: '33.5rem', left: '14rem' },
      tablet: { top: '16.5rem', left: '7rem'},
    },
  },
  {
    id: '3',
    tit: '입가 주변 꺼짐',
    subTit: 'Smile Zone',
    txt: <>입 주변 볼륨을 채워 미소 라인이 또렷하고 입체감 있게 복원됩니다.</>,
    img: '/images/sub/img-mask-temple.png',
    pos: {
      pc: { top: '34.9rem', left: '17.3rem' },
      tablet: { top: '17.5rem', left: '8.5rem' },
    },
  },
];

// cert section data
const certData = [
  {
    bgImage: '/images/sub/img-cert-touchup-kiss.jpg',
    tit: '터치업키스 프로그램',
    txt: (
      <>
        골드제이의원은 피부 과학의 새로운 패러다임을 열기 위해 끊임없는 연구와 노하우를 바탕으로,
        티타늄 리프팅과 쥬베룩을 결합한 '티베룩' 시그니처 프로그램을 개발·운영하고 있습니다.
      </>
    ),
    certTxt: (
      <>
        터치업키스
        <br /> 특허 상표권 등록
      </>
    ),
    certImg: '/images/sub/img-cert-touchup-kiss-mob.jpg',
  },
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    txt: <>입가의 탄력 저하, 주름 깊이, 근육 패턴을 세밀히 진단합니다.</>,
    tab: '입가 주름 상태 및 근육 구조 분석',
  },
  {
    num: '2',
    txt: <>필러·실리프팅·보톡스의 적절한 비율을 설계해 입체적인 리프팅 효과를 구현합니다.</>,
    tab: '레이어별 맞춤 시술 설계',
  },
  {
    num: '3',
    txt: (
      <>
        필요 부위에 정밀하게 에너지를 전달하여 볼륨 복원과 탄력 향상을 동시에 유도합니다.
      </>
    ),
    tab: '리프팅 및 볼륨 교정 시술',
  },
  {
    num: '4',
    txt: <>입꼬리 라인, 볼륨, 양쪽 밸런스를 정리하여 자연스러운 미소선을 완성합니다</>,
    tab: '미세 조정 및 밸런스 마무리',
  },
];

// accordion section data
const accordionData = {
  titleKo: '밸런스드 스마일 시술 종류',
  // 영문일때 subTitEn, 한글일 때 subTitKo
  subTitEn: 'Types of Balanced Smile',
  // tab 있을 때 start
  tabs: ['바이리즌', '리바이브', "레디어스", "레스틸렌 비탈라이트"],
  images: ['/images/sub/img-acco-byryzn.png', '/images/sub/img-acco-revive.png', "/images/sub/img-acco-radiesse.png", "/images/sub/img-acco-restylane.png"],
  // tab 있을 때 end
  tabList: [
    {
      items: [
        {
          num: '1.',
          title: '고품질 히알루론산 필러',
          txt: (
            <>
              생체 흡수성 실로, 피부 조직을 단단히 견인하며 안전성이 입증되었습니다.
            </>
          ),
        },
        {
          num: '2.',
          title: '강력한 견인력과 높은 유지력',
          txt: (
            <>처진 조직을 효과적으로 당겨주며, 탄력 개선과 윤곽 정리에 탁월합니다.</>
          ),
        },
        {
          num: '3.',
          title: '처진 조직을 효과적으로 당겨주며, 탄력 개선과 윤곽 정리에 탁월합니다.',
          txt: (
            <>
              팔자주름, 마리오네트, 턱선 등 얼굴 전반에 사용 가능해 균형 잡힌 리프팅이 가능합니다.
            </>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '국내 최초 Dual Action 스킨부스터',
          txt: (
            <>글리세롤과 히알루론산을 동시에 함유해 피부 속 수분 보유력을 극대화합니다.</>
          ),
        },
        {
          num: '2.',
          title: '피부결 개선 및 미세주름 완화',
          txt: (
            <>
              촉촉하고 윤기 있는 눈가로 개선하며, 리도카인 성분으로 시술 시 통증이 적습니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '깊은 층까지 안정적인 작용',
          txt: (
            <>엠보현상을 최소화하며 자연스럽게 수분층을 채워줍니다.</>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '미국 FDA 승인 받은 콜라겐 리모델링 필러',
          txt: (
            <>체내 성분인 CaHA(수산화인회석)을 기반으로 피부 탄력과 구조를 안정적으로 복원합니다.</>
          ),
        },
        {
          num: '2.',
          title: '자연스러운 리프팅 효과',
          txt: (
            <>
              콜라겐 생성을 유도해 장기적인 피부 탄력 유지에 도움을 줍니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '다양한 부위 적용 가능',
          txt: (
            <>입가·팔자·눈가·목주름 등에도 사용되어 피부 꺼짐 및 모공 늘어짐 개선에 효과적입니다.</>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '20년 전통의 프리미엄 스킨부스터',
          txt: (
            <>높은 순도의 히알루론산 성분이 피부 속 수분층을 채워줍니다.</>
          ),
        },
        {
          num: '2.',
          title: '스마트클릭 시스템으로 균일한 주입',
          txt: (
            <>
              적은 통증으로 일정한 양을 정확하게 주입하여 자연스럽고 균일한 광채 효과를 유도합니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '피부결 · 미세주름 동시 개선',
          txt: (
            <>피부의 윤기, 결, 촉촉함을 한 번에 개선해 눈가 피부를 매끄럽게 정돈합니다.</>
          ),
        },
      ],
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-balanced-smile01.jpg',
    tit: '입가 전용 시그니처 디자인 시스템',
    txt: (
      <>
        단순한 주름 완화가 아닌, 미소 라인 중심의
        입체적 윤곽 개선을 목표로 설계된 프로그램입니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-balanced-smile02.jpg',
    tit: '표정 근육까지 고려한 정밀 시술',
    txt: (
      <>
        입주변 움직임과 표정선의 방향을 고려해 시술 후에도 
        부자연스러운 뻣뻣함 없이 자연스러운 표정을 유지합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-balanced-smile03.jpg',
    tit: '복합 시술의 시너지 효과',
    txt: (
      <>
        실리프팅 + 필러 + 보톡스의 조합으로 볼륨, 탄력, 윤곽을 동시에 개선하여 가장 조화로운 결과를 만듭니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '팔자주름이나 입가세로주름으로 인상이 피로해 보이는 분',
    txt: <>입가 탄력과 주름 개선을 동시에 원하시는 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '입꼬리가 처져 우울해 보이는 인상을 개선하고 싶은 분',
    txt: <>자연스럽고 환한 미소선을 되찾고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '필러나 리프팅 후에도 인상이 부자연스러웠던 분',
    txt: <>입가 중심의 밸런스 개선으로 자연스러운 윤곽 복원을 원하시는 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '수술 없이 빠른 회복과 지속 효과를 원하는 분',
    txt: <>비침습적 복합 리프팅으로 부담 없이 탄력 개선을 원하는 분께 알맞습니다.</>,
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

export default function BalancedSmilePage() {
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

  // clock
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const MAX_INDEX = clockData.length - 1;

  useEffect(() => {
    if (!isAutoPlay) return;

    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % clockData.length);
    }, 6000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isAutoPlay]);

  const handlePrev = () => {
    setIsAutoPlay(false);
    if (intervalRef.current) clearInterval(intervalRef.current);

    setActiveIndex((prev) => (prev === 0 ? clockData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    if (intervalRef.current) clearInterval(intervalRef.current);

    setActiveIndex((prev) => (prev + 1) % clockData.length);
  };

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
      {/* sub clock section start */}
      <div className="sub-clock-section">
        <div className="content">
          <div className="left-box">
            <div className="hour-txt">
              <div className="txt">Age reset solution</div>
              <div className="txt">
                Balance <br />
                Lifting
              </div>
              <div className="txt">Glow Fit Eyes</div>
              <div className="txt">
                Balanced <br />
                Smile
              </div>
            </div>
            <div className="tab-panel">
              {clockData.map((item, i) => (
                <div key={i} className={`tab-list ${activeIndex === i ? 'active' : ''}`}>
                  <Image src={item.img} alt="" width={393} height={393} />
                </div>
              ))}
            </div>
            <div className="clock-hands">
              <div
                className="hour-hand"
                style={{
                  transform: `translateX(-50%) rotate(${handAngle[activeIndex]?.hour}deg)`,
                }}
              ></div>
              <div
                className="minute-hand"
                style={{
                  transform: `translateX(-50%) rotate(${handAngle[activeIndex]?.minute}deg)`,
                }}
              ></div>
              <div className="clock-circle"></div>
            </div>
            <div className="clock"></div>
          </div>
          <div className="right-box">
            <div className="tit-wrap">
              <div className="sub-tit">GJ Age reset solution</div>
              <div className="tit">
                골드제이에서 당신의 시간을 되돌리는 듯한 변화를 경험해보세요.
              </div>
            </div>
            <div className="tab-info">
              {clockData.map((item, i) => (
                <div key={i} className={`info-list ${activeIndex === i ? 'active' : ''}`}>
                  <div className="tit">{item.tit}</div>
                  <div className="sub-tit">{item.subTit}</div>
                  <p className="txt">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="tab-btn-wrap">
              <button className="tab-btn prev" onClick={handlePrev} />
              <button className="tab-btn next" onClick={handleNext} />
            </div>
          </div>
        </div>
      </div>
      {/* sub clock section end */}
      {/* drag section start */}
      <div className={`tit-sec drag-section`}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">About Balanced Smile</div>
          <div className="tit">밸런스드 스마일이란?</div>
          <p className="txt">
            골드제이 밸런스드 스마일(Balanced Smile) 은 입가 주변의 팔자주름, 마리오네트라인, 입가 세로주름 등<br/>
            노화로 인해 탄력이 떨어진 부위를 집중적으로 개선하는 입가 전용 시그니처 복합 리프팅 프로그램입니다.<br/>
            피부 탄력 · 볼륨 · 근육 구조를 동시에 고려한 다층 레이어링 방식으로 단순히 주름을 펴는 것이 아닌, 입가 전체의 밸런스와 생기를 복원합니다.
          </p>
        </div>
        <DragImage data={dragData} />
      </div>
      {/* drag section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Balanced Smile</div>
          <div className="tit">밸런스드 스마일의 장점</div>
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
          <div className="sub-tit">Balanced Smile Treatment</div>
          <div className="tit">밸런스드 스마일 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Balanced Smile Balanced Smile</div>
            <div className="item">Balanced Smile Balanced Smile</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Balanced Smile Treatment Process</div>
          <div className="tit">밸런스드 스마일 시술 과정</div>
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
          <div className="sub-tit">Gold J Balanced Smile Speciality</div>
          <div className="tit">
            골드제이
            <br />
            글로우핏 아이즈의  <br />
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
            <div className="sub-tit">Gold J Balanced Smile</div>
            <div className="tit">밸런스드 스마일 이런 분들께 권장합니다</div>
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
              <Link href="/ko/age-reset/signature/balanced-smile">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-balanced-lifting.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">밸런스 리프팅</div>
                  <p className="txt">
                    밸런스드 스마일와 함께 하면 눈가 밝기·탄력이 
                    개선되면서 윤곽 정리 효과가 더해져 전체 인상이 
                    더욱 또렷하고 젊게 완성됩니다.
                  </p>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide className="balance-list">
              <Link href="/ko/filler/signature/glow-fit-eyes">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-glow-fit-eyes.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">글로우핏 아이즈</div>
                  <p className="txt">
                    밸런스드 스마일과 함께 하면 입가 라인이 
                    정돈되는 효과에 눈가 밝기·탄력이 더해져 전체 인상이 더욱 생기 있고 자연스럽게 완성됩니다.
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
