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
    title: '얼굴 밸런스에 맞춘 1:1 디자인 시술',
    txt: (
      <>
        얼굴형, 눈썹 위치, 콧대 높이에 따라
        <br />
        자연스럽고 입체적인 이마 곡선을 정밀하게 디자인합니다.
      </>
    ),
    img: '/images/sub/img-custom-forehead-card01.jpg',
  },
  {
    title: '자연스럽고 부드러운 곡선미 구현',
    txt: (
      <>
        이마 중앙에서 관자 방향으로 이어지는 곡선을 정돈해
        <br />
        ‘필러 티’ 없이 매끄럽고 여성스러운 윤곽을 연출합니다.
      </>
    ),
    img: '/images/sub/img-custom-forehead-card02.jpg',
  },
  {
    title: '절개 없는 간편한 비수술 시술',
    txt: (
      <>
        절개나 마취 부담 없이 진행되며, 시술 시간은
        <br />약 30분 내외, 회복 기간은 1~3일로 짧습니다.
      </>
    ),
    img: '/images/sub/img-custom-forehead-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '이마 중앙',
    subTit: 'Frontal Center',
    txt: <>볼륨이 부족한 중앙부에 자연스러운 볼륨을 더해 얼굴 비율을 부드럽게 조정합니다.</>,
    img: '/images/sub/img-mask-frontal-center.png',
    pos: {
      pc: { top: '11.7rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '6rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '2',
    tit: '이마 양 옆',
    subTit: 'Lateral Forehead',
    txt: <>옆 라인을 채워 이마의 넓이와 둥근 곡선을 자연스럽게 완성합니다.</>,
    img: '/images/sub/img-mask-lateral-forehead.png',
    pos: {
      pc: { top: '17.2rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '9.2rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '3',
    tit: '미간 윗부분',
    subTit: 'Glabella Upper Zone',
    txt: (
      <>눈썹과 이마의 경계가 부드럽게 이어지도록 볼륨을 보정해 부드럽고 온화한 인상을 형성합니다.</>
    ),
    img: '/images/sub/img-mask-glabella-upper-zone.png',
    pos: {
      pc: { top: '14.4rem', right: '12rem' },
      tablet: { top: '7rem', right: '6rem' },
    },
  },
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    txt: (
      <>이마의 높이, 비율, 피부 두께를 분석하여 필러의 종류와 주입 깊이를 세밀하게 설계합니다.</>
    ),
    tab: '얼굴 윤곽 분석 및 디자인 설계',
  },
  {
    num: '2',
    txt: <>리도카인이 함유된 필러를 사용해 통증을 최소화하며, 캐뉼라를 이용해 고르게 주입합니다.</>,
    tab: '국소 마취 후 정밀 주입',
  },
  {
    num: '3',
    txt: <>주입 후 손끝으로 미세하게 조정해 이마의 곡선이 자연스럽게 이어지도록 정돈합니다</>,
    tab: '형태 정리 및 라인 보정',
  },
  {
    num: '4',
    txt: <>열감과 부기를 완화해 필러가 안정적으로 자리 잡도록 관리합니다.</>,
    tab: '쿨링 및 진정 관리',
  },
];

// accordion section data
const accordionData = {
  titleKo: '커스텀 이마 필러 종류',
  // 영문일때 subTitEn, 한글일 때 subTitKo
  subTitEn: 'Types of Custom Forehead Filler',
  // tab 있을 때 start
  tabs: ['더 채움', '레스틸렌', '쥬비덤', '벨로테로'],
  images: [
    '/images/sub/img-acco-chaeum.png',
    '/images/sub/img-acco-restulane.png',
    '/images/sub/img-acco-juvederm.png',
    '/images/sub/img-acco-belotero.png',
  ],
  // tab 있을 때 end
  tabList: [
    {
      items: [
        {
          num: '1.',
          title: '체내에서 자연스럽게 분해되는 히알루론산 성분',
          txt: (
            <>
              인체 친화적인 성분으로 구성되어 시간이 지나면 자연스럽게 흡수되며, 반복 시술에도
              안전합니다.
            </>
          ),
        },
        {
          num: '2.',
          title: '한국 식품의약품안전처(MFDS)에서 입증받은 안전한 필러',
          txt: (
            <>
              국내 공식 인증을 받은 제품으로, 안정성과 품질이 검증되어 안심하고 시술할 수 있습니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '짧은 시간동안 시술이 가능하고 붓기와 염증이 적은 필러',
          txt: (
            <>
              점탄성이 부드럽고 조직 적응력이 높아 시술 후 부기나 멍이 적고 빠른 회복이 가능합니다.
            </>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '미국 FDA 승인 및 국내 식약처 허가 완료',
          txt: (
            <>
              글로벌 기준의 안전성과 품질을 인정받은 프리미엄 히알루론산 필러로, 오랜 임상 데이터를
              통해 신뢰성을 확보했습니다.
            </>
          ),
        },
        {
          num: '2.',
          title: '부드러운 입자감으로 눈밑·입가 등 얇은 피부에 적합',
          txt: (
            <>
              입자 크기가 세밀하고 균일하여 얇은 피부층에도 자연스럽게 스며들며, 경계감 없이
              매끄러운 결과를 제공합니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '리도카인(국소마취제) 함유로 통증을 줄이고 시술 중 불편감 최소화',
          txt: <>시술 시 통증과 자극을 최소화해 민감한 부위에서도 편안하게 시술받을 수 있습니다.</>,
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '미국 FDA·유럽 CE 승인을 받은 프리미엄 필러',
          txt: (
            <>
              글로벌 인증을 받은 안전한 제품으로, 전 세계적으로 널리 사용되는 히알루론산 필러입니다.
            </>
          ),
        },
        {
          num: '2.',
          title: '부드럽고 균일한 겔타입으로 누구나 만족하는 시술결과',
          txt: (
            <>
              매끄럽게 퍼지는 젤 구조로 피부층에 균일하게 주입되어, 울퉁불퉁함 없이 자연스러운
              결과를 제공합니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '탄력있는 볼륨 형성으로 표정 변화 시 자연스러움',
          txt: (
            <>
              탄성과 복원력이 뛰어나 표정 움직임에 따라 자연스럽게 반응하며, 생기 있고 부드러운
              볼륨을 유지합니다.
            </>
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
            <>
              피부층에 균일하게 퍼져 이물감 없이 자연스러운 볼륨을 형성하며, 표면이 매끄럽게
              정돈됩니다.
            </>
          ),
        },
        {
          num: '2.',
          title: '부기가 적고, 입술·이마 등 섬세한 부위에 적합',
          txt: (
            <>
              점도가 부드럽고 주입 후 부기가 적어, 움직임이 많은 부위에서도 자연스러운 결과를
              유지합니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '미국 FDA 승인, 전 세계 85개국에서 사용 중인 프리미엄 필러',
          txt: (
            <>
              안전성과 품질이 국제적으로 입증된 글로벌 브랜드 제품으로, 지속력과 안정성이
              우수합니다.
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
    img: '/images/sub/img-hand-custom-forehead01.jpg',
    tit: '이중 필러 레이어링 기술',
    txt: (
      <>
        필러 교육을 담당하는 ‘의사를 가르치는 의사’ 이현주 대표원장의 시술로 안정성과 완성도를
        동시에 보장합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-custom-forehead02.jpg',
    tit: '독자 개발 비수술 윤곽교정 기법',
    txt: (
      <>
        수만 건의 시술 경험을 바탕으로 단순 볼륨 보정이 아닌 이마 윤곽 자체를 교정하는 기술을
        적용합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-custom-forehead03.jpg',
    tit: '필러별 커스텀 매칭 시스템',
    txt: <>피부 두께, 목표 볼륨, 유지 기간에 따라 가장 적합한 조합을 선택합니다.</>,
  },
  {
    img: '/images/sub/img-hand-custom-forehead04.jpg',
    tit: '자연스럽고 오래가는 결과',
    txt: (
      <>겉도는 느낌 없이 피부 조직과 밀착되어 마치 타고난 이마처럼 자연스러운 결과를 제공합니다.</>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '이마가 납작해 인상이 강하거나 평면적인 분',
    txt: <>자연스러운 볼륨으로 부드럽고 입체적인 인상을 원하는 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '필러 티 없이 매끄러운 이마 라인을 원하시는 분',
    txt: <>부드러운 곡선미와 자연스러운 윤곽을 기대하는 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '절개나 긴 회복이 부담스러운 분',
    txt: <>비수술 시술로 간단히 얼굴 밸런스를 교정하고 싶은 분께 알맞습니다.</>,
  },
  {
    num: '4',
    tit: '이마 주름이나 꺼짐이 함께 고민인 분',
    txt: <>볼륨 보정과 주름 완화를 동시에 원하는 분께 적합합니다.</>,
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

export default function BrightEyesPage() {
  const isDevice = useDevice();
  const swiperRef = useRef<any>(null);
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tabActiveIndex, setTabActiveIndex] = useState(0);

  // video motion start
  const videoSecRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLDivElement | null>(null);
  const wallLeftRef = useRef<HTMLDivElement | null>(null);
  const wallRightRef = useRef<HTMLDivElement | null>(null);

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
  return (
    <>
      {/* sub hero section start */}
      <div className={`tit-sec sub-hero-section`}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">About Custom Forehead Filler</div>
          <div className="tit">커스텀 이마 필러란?</div>
          <p className="txt">
            커스텀 이마 필러(Custom Forehead Filler)는 절개나 마취 없이 이마의 꺼짐, 주름, 비율
            불균형을 개선하는 비수술 윤곽 교정 시술입니다.
            <br />
            이마의 피부 아래 진피층과 피하층에 히알루론산 필러(Hyaluronic Acid Filler)를 미세하게
            주입하여 볼륨이 부족한 부위를 채워주고, <br />
            얼굴 전체의 입체감과 부드러운 곡선미를 만들어줍니다. 골드제이의원에서는 단순히 볼륨을
            넣는 수준이 아닌, <br />
            이마의 곡률 · 피부 두께 · 눈썹 · 광대 · 코 라인까지 세밀하게 분석하여 얼굴 전체의 비율이
            가장 조화롭게 맞춰지도록 디자인합니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-custom-forehead.png'}
            alt=""
            width={1440}
            height={500}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-custom-forehead.png'}
            alt=""
            width={332}
            height={133}
          />
        </div>
      </div>
      {/* sub hero section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Custom Forehead Filler</div>
          <div className="tit">커스텀 이마필러의 장점</div>
        </div>
        <div className={`card-wrap col-${cards.length}`} data-aos="fade-up">
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
      {/* card section end */}
      {/* video section start */}
      <div className="tit-sec video-visual-section" ref={videoSecRef}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">The Authority in Forehead Filler</div>
          <div className="tit">이마 필러 시술의 기준을 만듭니다.</div>
          <div className="txt">
            레스틸렌 공식 LMT가 직접 연구 · 시술하는 ‘커스텀 이마 필러’
            <br className="only-pc" />
            골드제이 대표원장 이현주 원장님은 레스틸렌 공식 멤버이자 의료진을 교육하는 LMT(Local
            Mentor Trainer)로 활동하며 <br className="only-pc" />
            수만 건의 이마 필러 시술 경험을 보유하고 있습니다. 이 풍부한 임상 경험을 기반으로 탄생한
            골드제이 독자적 커스텀 이마필러는
            <br className="only-pc" />
            필러 특유의 부자연스러움을 최소화하고 입체적이면서도 매끄럽고 자연스러운 이마 라인을
            완성합니다.
          </div>
        </div>
        <div className="video-wrap" ref={videoRef}>
          <div className="video-box">
            <div className="wall-wrap">
              <div className="wall left-wall" ref={wallLeftRef}></div>
              <div className="wall right-wall" ref={wallRightRef}></div>
            </div>
            <video src="/videos/sub-video-section01.mp4" autoPlay playsInline muted loop></video>
          </div>
        </div>
      </div>
      {/* video section end */}
      {/* mask section start */}
      <div className="tit-sec sub-mask-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Custom Forehead Filler Treatment</div>
          <div className="tit">커스텀 이마 필러 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Custom Forehead Filler Custom Forehead Filler</div>
            <div className="item">Custom Forehead Filler Custom Forehead Filler</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Custom Forehead Filler Treatment Process</div>
          <div className="tit">커스텀 이마 필러 시술 과정</div>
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
          <div className="sub-tit">Gold J Custom Forehead Filler Speciality</div>
          <div className="tit">
            골드제이 <br />
            커스텀 이마 필러의
            <br />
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
            <div className="sub-tit">Gold J Custom Forehead Filler</div>
            <div className="tit">커스텀 이마 필러 이런 분들께 권장합니다.</div>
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
              <Link href="/ko/filler/signature/touchup-kiss">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-touchup-kiss.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">터치업 키스</div>
                  <p className="txt">
                    커스텀이마필러에 터치업키스를 함께하면 이마의 곡선 라인은 매끄럽게 입술 라인은
                    선명하게 잡혀 얼굴 실루엣이 더 조화롭게 연결됩니다.
                  </p>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide className="balance-list">
              <Link href="/ko/filler/signature/bright-eyes">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-bright-eyes.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">브라이트 아이즈</div>
                  <p className="txt">
                  이마필러에 브라이트아이즈를 더한 조합은 상부 볼륨과 눈밑 음영을 동시에 보완해 얼굴의 실루엣을 부드럽고 자연스럽게 정돈해 줍니다.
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
          <Link href={'/ko/review'} className="primary-btn big center">
            <span>비포 & 애프터 전체보기</span>
          </Link>
        </div>
      </div>
      {/* review section end */}
    </>
  );
}
