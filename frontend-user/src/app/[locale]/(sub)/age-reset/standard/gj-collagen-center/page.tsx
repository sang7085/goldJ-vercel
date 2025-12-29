'use client';

// component
import SubCardSection from '@/components/sub/SubCardSection/page';
import SubAccordionSection from '@/components/sub/SubAccordionSection/page';
import DragImage from '@/components/sub/DragImage/page';
import HandsSwiper from '@/components/sub/HandsSwiper/page';
import SubMaskSection from '@/components/sub/SubMaskSection/page';
import SynergySwiper from '@/components/sub/SynergySwiper/page';
import CoreValueSection from '@/components/sub/CoreValueSection/page';

// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
    afterImg: '/images/sub/img-drag-after-tiverook.jpg',
    beforeImg: '/images/sub/img-drag-before-tiverook.jpg',
  },
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    txt: <>피부 타입과 현재 상태, 탄력·결 개선 목표를 상담을 통해 세밀하게 파악합니다. 개인의 피부 컨디션에 맞는 시술 방향을 설정합니다.</>,
    tab: '피부 고민, 니즈 파악',
  },
  {
    num: '2',
    txt: <>고해상도 피부 진단 장비 ‘마크뷰(Mark View)’로 모공, 색소, 주름, 탄력 등을 정밀 분석합니다.</>,
    tab: '마크뷰 진단',
  },
  {
    num: '3',
    txt: <>진단 결과를 토대로 원장이 직접 피부 상태를 분석하고 필요한 시술 종류와 시술 전 피부 컨디션,스케줄에 맞춘 개인 맞춤 계획을 세웁니다.</>,
    tab: '1:1 맞춤 원장님 상담',
  },
];

// accordion section data
const accordionData = {
  titleKo: '밸런스 리프팅 시술 종류',
  // 영문일때 subTitEn, 한글일 때 subTitKo
  subTitEn: 'Types of Balance Lifting Treatment',
  // tab 있을 때 start
  tabs: ['블루로즈 포르테', '실루엣 소프트', '필러', '보톡스'],
  images: [
    '/images/sub/img-acco-bluerose.png',
    '/images/sub/img-acco-silhouette-soft.png',
    '/images/sub/img-acco-filler.png',
    '/images/sub/img-acco-botox.png',
  ],
  // tab 있을 때 end
  tabList: [
    {
      items: [
        {
          num: '1.',
          title: 'PDO(Polydioxanone) 성분의 프리미엄 리프팅 실',
          txt: <>생체 흡수성 실로, 피부 조직을 단단히 견인하며 안전성이 입증되었습니다.</>,
        },
        {
          num: '2.',
          title: '강력한 견인력과 높은 유지력',
          txt: <>처진 조직을 효과적으로 당겨주며, 탄력 개선과 윤곽 정리에 탁월합니다.</>,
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
          title: 'PLLA(Poly-L-Lactic Acid) 성분의 프리미엄 리프팅 실',
          txt: <>피부 속 콜라겐 생성을 유도하여 시간이 지날수록 탄력 있는 피부로 개선됩니다.</>,
        },
        {
          num: '2.',
          title: '자연스러운 볼륨 리프팅 효과',
          txt: <>볼륨과 리프팅을 동시에 유도하며, 인위적이지 않은 부드러운 결과를 제공합니다.</>,
        },
        {
          num: '3.',
          title: '오랜 지속력과 높은 만족도',
          txt: <>리프팅 효과가 장기간 유지되며, 다양한 응용 디자인이 가능합니다.</>,
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '히알루론산(Hyaluronic Acid) 성분으로 피부 조직과 자연 결합',
          txt: <>피부에 부드럽게 밀착되어 매끄러운 볼륨을 형성합니다.</>,
        },
        {
          num: '2.',
          title: '꺼진 부위의 볼륨 복원 및 주름 개선',
          txt: <>팔자주름·마리오네트·인디언밴드 등 탄력이 부족한 부위에 적합합니다.</>,
        },
        {
          num: '3.',
          title: '자연스러운 윤곽과 탄력 강화',
          txt: <>얼굴 전반의 균형을 맞추며, 탄력 있는 동안 윤곽을 완성합니다.</>,
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '근육의 움직임을 조절해 주름 완화',
          txt: <>표정근 작용을 완화시켜 잔주름과 표정주름을 동시에 개선합니다.</>,
        },
        {
          num: '2.',
          title: '피부결 및 모공 개선 효과',
          txt: <>리프팅과 병행 시 피부결이 매끄러워지고 모공이 축소됩니다.</>,
        },
        {
          num: '3.',
          title: '자연스럽고 생기 있는 인상 완성',
          txt: <>피부 탄력을 높여 맑고 정돈된 인상을 만들어줍니다.</>,
        },
      ],
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-gj-collagen-center01.jpg',
    tit: 'True Effect',
    txt: <>최상의 효과를 위해, 정확한 용량을 기반으로 세심하고 꼼꼼하게 시술합니다.</>,
  },
  {
    img: '/images/sub/img-hand-gj-collagen-center02.jpg',
    tit: 'True Counseling',
    txt: <>정확한 진단을 위해 원장님이 1:1로 직접 상담하며 맞춤 시술 방향을 안내해드립니다.</>,
  },
  {
    img: '/images/sub/img-hand-gj-collagen-center03.jpg',
    tit: 'True Trust',
    txt: <>투명한 진료를 위해 시술에 사용하는 제품을 고객님 앞에서 직접 개봉합니다.</>,
  },
  {
    img: '/images/sub/img-hand-gj-collagen-center04.jpg',
    tit: 'Safe preparation',
    txt: (
      <>안전하고 정확한 시술을 위해 사전에 정해진 매뉴얼에 따라 꼼꼼히 준비합니다.</>
    ),
  },
  {
    img: '/images/sub/img-hand-gj-collagen-center05.jpg',
    tit: 'True Certificate',
    txt: (
      <>시술 후 주의사항을 상세히 안내해드리며, 제품 인증카드를 함께 발급해드립니다.</>
    ),
  },
];

const skinTabs = [
  {
    num: 1,
    btnImgOn: '/images/sub/img-collagen-tab01.png',
    info: {
      tit: '스컬트라 (Sculpter)',
      txt: (
        <>
          스컬트라는 PLLA(Poly lactic Acid)란 성분으로 이루어져 콜라겐 생성을 유도합니다.
          <br />
          미국 FDA 승인 및 한국 식약처 허가를 받은 콜라겐 생성 촉진 주사로 체내 콜라겐 생성을
          활성화하여 볼륨이 꺼진 부위에 자연스럽게 볼륨을 채워줍니다.
          <br />
          또한 재생인자를 통해 콜라겐을 자극하여 피부 깊숙한 곳까지 재생시킵니다.
        </>
      ),
    },
    tag: ['피부결 개선', '주름 개선', '피부 탄력'],
    img: '/images/sub/img-collagen01.jpg',
  },
  {
    num: 2,
    btnImgOn: '/images/sub/img-collagen-tab02.png',
    info: {
      tit: '레디어스 (Radiesse)',
      txt: (
        <>
          레디어스는 체내에 존재하는 미네랄 CaHA로 미국 FDA의 승인을 받고 안전성이 입증된 콜라겐
          부스터입니다.
          <br />
          레디어스는 피부 진피 아래쪽에 직접적으로 콜라겐 합성을 유도하는 물질을 주입하여 즉시
          차오르는 볼륨과 피부결, 피부톤, 주름 등을 자연스럽게 개선시켜
          <br />
          줍니다.
        </>
      ),
    },
    tag: ['피부톤 개선', '주름 개선', '피부결 탄력'],
    img: '/images/sub/img-collagen02.jpg',
  },
  {
    num: 3,
    btnImgOn: '/images/sub/img-collagen-tab03.png',
    info: {
      tit: '쥬베룩 (JuveLook) - 볼륨, 스킨, I(아이), G(글램)',
      txt: (
        <>
          쥬베룩은 식약처 허가를 받아 안전성을 입증받은 제품으로 미국 FDA의 승인을 받은 <br />
          물질인 고분자 PLA와 HA(히알루론산)를 결합시킨 콜라겐 생성 주사입니다.
          <br />
          자가 콜라겐 생성 촉진이 뛰어나기 때문에 피부결, 잔주름, 모공 및 흉터 개선에 효과가 있어
          자연스러운 안티에이징이 가능합니다.
        </>
      ),
    },
    tag: ['피부결 개선', '피부톤 개선', '모공 및 흉터 개선'],
    img: '/images/sub/img-collagen03.jpg',
  },
  {
    num: 4,
    btnImgOn: '/images/sub/img-collagen-tab04.png',
    info: {
      tit: '엘라비에 리투오 (Elravie Re2O)',
      txt: (
        <>
          엘라비에 리투오는 무세포동종진피(hADM)를 미분화시켜 가공한 재료로, 콜라겐뿐만 아니라
          엘라스틴, 히알루론산 등 실제 피부 ECM(세포외 기질) 성분으로 구성된 차세대 ECM
          부스터입니다. <br />
          피부 속 콜라겐과 엘라스틴을 포함한 즉각적이고, 근본적인 피부 개선에 도움을 줍니다.
        </>
      ),
    },
    tag: ['피부 탄력 및 밀도 개선', '피부 구조 복원'],
    img: '/images/sub/img-collagen04.jpg',
  },
  {
    num: 5,
    btnImgOn: '/images/sub/img-collagen-tab05.png',
    info: {
      tit: '셀안티에이징(줄기 세포 피부 주사)',
      txt: (
        <>
          골드제이의 셀 안티에이징 줄기세포는 인체를 구성하는 다양한 세포나 조직으로 <br />
          분화할 수 있는 능력과 스스로 증식할 수 있는 능력을 가진 미분화 세포입니다. <br />
          이는 피부, 장기 기능, 면역력 등 전반적인 신체 기능을 활성화하여 근본적인 건강 개선과
          항노화에 <br />
          도움을 줍니다.
        </>
      ),
    },
    tag: ['면역 기능 강화', '신체 내부 재생 능력 향상'],
    img: '/images/sub/img-collagen05.jpg',
  },
];

export default function GjCollagenCenterPage() {
  const isDevice = useDevice();
  const swiperRef = useRef<any>(null);
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);

  // video motion start
  const videoSecRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLDivElement | null>(null);
  const wallLeftRef = useRef<HTMLDivElement | null>(null);
  const wallRightRef = useRef<HTMLDivElement | null>(null);

  // tab
  const [activeTab, setActiveTab] = useState(0);

  // tab 관련
  const [tabActiveIndex, setTabActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const intervalRef2 = useRef<number | null>(null);

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  //Video
  useEffect(() => {
    if (!videoSecRef.current || !wallLeftRef.current || !wallRightRef.current) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: videoSecRef.current,
        start: 'top top',
        onEnter: () => {
          gsap.to(videoRef.current, {
            opacity: 1,
            duration: 1,
          });
          gsap.to(wallLeftRef.current, {
            left: '-50%',
            duration: 2,
          });
          gsap.to(wallRightRef.current, {
            right: '-50%',
            duration: 2,
          });
        },
      },
    });

    return () => {
      tl.kill();
    };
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
    // tab process 자동 루프
    useEffect(() => {
      if (!sectionRef.current) return;
    
      gsap.registerPlugin(ScrollTrigger);
    
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'bottom 30%',
        onEnter: () => {
          if (intervalRef2.current !== null) return;
          intervalRef2.current = window.setInterval(() => {
            setTabActiveIndex((prev) =>
              prev === tabProcessData.length - 1 ? 0 : prev + 1
            );
          }, 3000);
        },
        onLeave: () => {
          if (intervalRef2.current !== null) {
            clearInterval(intervalRef2.current);
            intervalRef2.current = null;
          }
        },
        onEnterBack: () => {
          if (intervalRef2.current !== null) return;
          intervalRef2.current = window.setInterval(() => {
            setTabActiveIndex((prev) =>
              prev === tabProcessData.length - 1 ? 0 : prev + 1
            );
          }, 3000);
        },
        onLeaveBack: () => {
          if (intervalRef2.current !== null) {
            clearInterval(intervalRef2.current);
            intervalRef2.current = null;
          }
        },
      });
    
      return () => {
        if (intervalRef2.current !== null) {
          clearInterval(intervalRef2.current);
          intervalRef2.current = null;
        }
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === sectionRef.current) st.kill();
        });
      };
    }, []);
    
  return (
    <>
      {/* counting section start */}
      <div className="counting-section" ref={videoSecRef}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">
            볼륨을 가장 잘 아는 볼륨 전문가가 모여 당신의 노화를 가장 자연스럽게 해결합니다.
          </div>
          <div className="tit">GJ 콜라겐 센터 설립</div>
          <p className="txt">
            10년이상 볼륨 리프팅 경력, 콜라겐 시술 5000케이스 달성
            <br />
            레디어스, 쥬베룩, 스컬트라 공식 인증 병원
            <br />
            노화로 인해 볼륨이 감소한 부분을 정확하게 진단하고 고민을 해결하는데 집중합니다
          </p>
        </div>
        <ul className="count-wrap" data-aos="fade-up">
          <li className="count">
            <CountUp end={3} duration={2} enableScrollSpy scrollSpyOnce startOnMount={false}>
              {({ countUpRef }) => <span className="count-num" ref={countUpRef} />}
            </CountUp>
            <p className="txt">
              콜라겐 <br className="only-mob" /> 닥터 3인
            </p>
          </li>
          <li className="count">
            <CountUp end={5000} duration={2} enableScrollSpy scrollSpyOnce startOnMount={false}>
              {({ countUpRef }) => <span className="count-num" ref={countUpRef} />}
            </CountUp>
            <p className="txt">
              콜라겐 시술 <br className="only-mob" /> 5000 케이스
            </p>
          </li>
          <li className="count">
            <CountUp end={1} duration={2} enableScrollSpy scrollSpyOnce startOnMount={false}>
              {({ countUpRef }) => <span className="count-num" ref={countUpRef} />}
            </CountUp>
            <p className="txt">
              정품, 정량 <br className="only-mob" /> 1병(vial) 원칙
            </p>
          </li>
        </ul>
        <div className="video-wrap" ref={videoRef}>
          <div className="video-box">
            <div className="wall-wrap">
              <div className="wall left-wall" ref={wallLeftRef}></div>
              <div className="wall right-wall" ref={wallRightRef}></div>
            </div>
            <video src="/videos/sub-count.mp4" autoPlay playsInline muted loop></video>
          </div>
        </div>
      </div>
      {/* counting section end */}
      {/* drag section start */}
      <div className={`tit-sec drag-section`}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">About GJ Collagen Center</div>
          <div className="tit">GJ 콜라겐 센터를 선택하는 이유</div>
          <p className="txt">
            노화가 시작되면서 가장 문제가 되는 부분은 바로 ‘탄력’과 ‘볼륨’ 입니다. <br/>
            탄력부족으로 얼굴선은 무너지고 팔자주름과 같이 꺼지는 부위가 생깁니다.<br/>
            골드제이는 탄력과,볼륨을 가장 자연스럽게 개선하기 위해 스컬트라, 레디어스, 쥬베룩, 엘라비에 리투오, 셀안티에이징 <br/> 
            콜라겐 시술과 함께 탄력에 도움이 되는 EBD(Energy Based Device)를 사용한 복합적인 시술 프로그램을 제안합니다.
          </p>
        </div>
        <DragImage data={dragData} />
      </div>
      {/* drag section end */}
            {/* age tab section start */}
            <div className="skin-tab-section con-1440 type-age">
        <div className="left-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">GJ Collagen Center</div>
            <div className="tit">
              품질에 기술은 더한
              <br />
              골드제이 콜라겐 시술 종류
            </div>
          </div>
          <div className="hide-img">
            {skinTabs.map((tab, i) => (
              <div className={`img-box ${activeTab === i ? 'active' : ''}`} key={i}>
                <Image className="on" src={tab.img} alt="" width={188} height={210} quality={90} />
              </div>
            ))}
          </div>
          {/* tab buttons */}
          <div className="tab-btn-wrap">
            {skinTabs.map((tab, i) => (
              <button
                key={i}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(i);
                }}
              >
                <div className="img-box">
                  <Image className="on" src={tab.btnImgOn} alt="" width={120} height={120} quality={90} />
                </div>
              </button>
            ))}
          </div>

          {/* tab infos */}
          <div className="tab-info-wrap">
            {skinTabs.map((tab, i) => (
              <div className={`tab-info ${activeTab === i ? 'active' : ''}`} key={i}>
                <div className="tit-wrap">
                  <div className="tit">
                    <span className="num">{tab.num}</span>
                    {tab.info.tit}
                  </div>
                  <div className="tag-wrap">
                    {tab.tag?.map((tagItem, idx) => (
                      <div className="tag" key={idx}>
                        {tagItem}
                      </div>
                    ))}
                  </div>
                  <p className="txt">{tab.info.txt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* tab panels */}
        <div className="right-box" data-aos="fade-up">
          <div className="tab-panel">
            {skinTabs.map((tab, i) => (
              <div className={`tab-list ${activeTab === i ? 'active' : ''}`} key={i}>
                <div className="img-box">
                  <Image src={tab.img} alt="" width={588} height={686} quality={90} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* age tab section start */}
      {/* tab text section start */}
       <div className="tit-sec tab-process-section" ref={sectionRef}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Balance Lifting Treatment Process</div>
          <div className="tit">밸런스 리프팅 시술 과정</div>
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
                <Image src={'/images/sub/img-sub-process07.jpg'} alt="" width={1440} height={520} quality={90} />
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
                <Image src={'/images/sub/img-sub-process-mob07.jpg'} alt="" width={333} height={220} quality={90} />
              </div>
            </div>
          </>
        )}
      </div>
      {/* tab text section end */}
      {/* hands section start */}
      <div className="tit-sec hands-section" ref={handsSec}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">True Quality, True Value</div>
          <div className="tit">골드제이의 5가지 약속</div>
          <div className="img-box">
            <img src="/images/common/img-hands-on.png" alt="" className="path-out" ref={hands} />
            <img src="/images/common/img-hands-off.png" alt="" />
          </div>
        </div>
        <div className="content" data-aos="fade-up">
          <HandsSwiper data={handsData} infoTitClassName="en" />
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
              <Image src={'/images/sub/img-after-care.png'} alt="" width={600} height={600} quality={90} />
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
                <Image src={'/images/sub/icon-heritage-type2.svg'} alt="" width={90} height={90} quality={90} />
              </div>
              <p className="txt">
                골드제이는 볼륨만 10년 이상 연구한 이현주 원장님의 노하우를
                <br className="only-pc" />
                계승하여 볼륨 리프팅 연구를 위한 콜라겐 센터를 설립하였습니다.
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
            <Image src={'/images/sub/img-heritage-type2.png'} alt="" width={705} height={622} quality={90} />
          </div>
        </div>
      </div>
      {/* sub heritage section end */}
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
                      quality={90}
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
                      quality={90}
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
                      quality={90}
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
                      quality={90}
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
                      quality={90}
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
                      quality={90}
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
