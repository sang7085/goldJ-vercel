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
    title: '절개없는 비수술적 리프팅',
    txt: (
      <>
        울쎄라는 절개 없이 초음파 에너지를 사용합니다. <br />흉터나 긴 회복 기간 걱정 없이,<br /> 시술 직후 바로 일상생활이 가능합니다.
      </>
    ),
    img: '/images/sub/img-ulthera-card01.jpg',
  },
  {
    title: '피부 속 깊은 층까지 정확한 타깃',
    txt: (
      <>
        피부 탄력의 핵심인 SMAS층까지 에너지를 전달합니다.<br /> 겉만 당기는 것이 아닌 속 구조를 탄탄하게 잡아<br /> 근본적인 리프팅 효과를 유도합니다.
      </>
    ), 
    img: '/images/sub/img-ulthera-card02.jpg',
  },
  {
    title: '절개없는 비수술적 리프팅',
    txt: (
      <>
        시술 후 콜라겐 생성이 지속적으로 촉진됩니다.<br /> 시간이 지날수록 본래 피부가 좋아진 듯한 자연스러운<br /> 변화가 지속되는 것이 울쎄라 리프팅의 가장 큰 장점입니다.
      </>
    ),
    img: '/images/sub/img-ulthera-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '이마',
    subTit: 'Forehead',
    txt: <>이마 주름과 탄력 저하를 개선하여 매끈하고 밝은 인상을 만들어줍니다.</>,
    img: '/images/sub/img-mask-forehead.png',
    pos: {
      pc: { top: '11.8rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '4.8rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '2',
    tit: '얼굴',
    subTit: 'FACE',
    txt: <>전체적인 탄력 저하와 처짐을 개선하여 더욱 균형 잡힌 입체감을 완성합니다.</>,
    img: '/images/sub/img-mask-face.png',
    pos: {
      pc: { top: '31.5rem', left: '6.4rem' },
      tablet: { top: '15.8rem', left: '3.2rem' },
    },
  },
  {
    id: '3',
    tit: '턱선',
    subTit: 'Jawline',
    txt: <>늘어진 턱선과 이중턱을 강력하게 정리해 또렷하고 날렵한 V라인을 만들어줍니다.</>,
    img: '/images/sub/img-mask-jawline.png',
    pos: {
      pc: { bottom: '22.3rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '11.1rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '4',
    tit: '볼',
    subTit: 'Cheek',
    txt: <>깊게 처진 볼을 탄탄하게 당겨 볼륨과 생기를 회복시켜줍니다.</>,
    img: '/images/sub/img-mask-cheek.png',
    pos: {
      pc: { top: '26.6rem', right: '13.1rem' },
      tablet: { top: '13.6rem', right: '6.1rem' },
    },
  },
  {
    id: '5',
    tit: '눈가',
    subTit: 'Eye area',
    txt: <>눈가의 처짐과 잔주름을 완화하여 또렷하고 생기 넘치는 눈매를 되찾아줍니다.</>,
    img: '/images/sub/img-mask-eyearea.png',
    pos: {
      pc: { top: '20.7rem', right: '11.3rem' },
      tablet: { top: '10.8rem', right: '5.7rem' },
    },
  },
  {
    id: '6',
    tit: '입가',
    subTit: 'Mouth area',
    txt: <>팔자주름과 입가 처짐을 개선하여 밝고 젊은 인상을 되찾아줍니다.</>,
    img: '/images/sub/img-mask-moutharea.png',
    pos: {
      pc: { top: '32.1rem', left: '14rem' },
      tablet: { top: '16rem', left: '7rem' },
    },
  },
  {
    id: '7',
    tit: '목',
    subTit: 'Neck',
    txt: <>세로 주름과 탄력 저하를 개선하여 매끈하고 정돈된 목선을 완성합니다.</>,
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
        진단용 초음파를 통해 피부층의 두께와 탄력 저하 부위를 확인합니다.
        <br className="only-pc" /> 이 과정을 통해 개인별 피부 구조를 정밀하게 파악하여 시술 깊이와 범위를 설계합니다.
      </>
    ),
    tab: '피부 상태 진단',
  },
  {
    num: '2',
    txt: (
      <>
        설계된 디자인에 따라 1.5mm~4.5mm 깊이의 피부층, 특히 SMAS(근막)층까지 고강도 집속 초음파를
        정확히 조사합니다. <br className="only-pc" /> 이때 표피 손상 없이 필요한 부위에만 에너지가 집중됩니다.
      </>
    ),
    tab: '초음파 에너지 전달',
  },
  {
    num: '3',
    txt: (
      <>
        시술 직후부터 당김이 느껴지고, 이후 수주에 걸쳐 콜라겐 재생이 촉진됩니다. <br className="only-pc" /> 점차적으로
        피부가 탄탄해지며 개선 효과는 수개월 이상 유지됩니다.
      </>
    ),
    tab: '콜라겐 재생 및 탄력 개선',
  },
];

// accordion section data
const accordionData = {
  title: 'VSCAN & Ulthera SCAN',
  image: '/images/sub/img-acco-ulthera01.png',
  items: [
    {
      num: '1.',
      title: '피부층을 직접 확인하는 정밀 진단',
      txt: (
        <>
          일반 울쎄라와 다르게 VSCAN과 울쎄라 SCAN은 ‘진단용 초음파를 활용’하여 피부의 두께, 지방층, 근육층까지 직접 확인할 수 있습니다. 단순히 감각에 의존하지 않고, 실제 영상을 통해 상태를 진단하기 때문에 더욱 정밀한 리프팅 계획이 가능합니다.
        </>
      ),
    },
    {
      num: '2.',
      title: '맞춤 설계가 가능한 커스텀 리프팅',
      txt: (
        <>
          피부 상태를 스캔한 결과를 토대로 환자 개개인의 탄력 저하 부위와 두께에 맞춘 시술 설계가 이루어집니다. 이를 통해 불필요한 조사 없이 필요한 부분에만 정확히 에너지를 전달하여 안전하면서도 효과적인 결과를 기대할 수 있습니다.
        </>
      ),
    },
    {
      num: '3.',
      title: '안전성과 신뢰성 강화',
      txt: (
        <>
          실시간 초음파 영상을 보며 시술하기 때문에 피부 속 어느 층에 에너지가 도달하는지 확인할 수 있습니다. 이는 불필요한 손상을 줄이고, 부작용 가능성을 낮추어 환자가 안심하고 시술을 받을 수 있는 환경을 제공합니다.
        </>
      ),
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-ulthera01.jpg',
    tit: '당겨주는 리프팅',
    txt: (
      <>
        노화로 인해 처진 얼굴의 SMAS(근막)층을 3단계로 나누어 리프팅함으로써 피부 속 깊은 곳까지
        탄력을 되살려줍니다. 단순한 겉 피부 개선이 아닌 근본적인 리프팅 효과를 기대할 수 있습니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-ulthera02.jpg',
    tit: '불필요한 자극 없는 정밀 시술',
    txt: (
      <>
        초음파 스캔으로 피부 두께와 상태를 정확히 확인한 뒤, 꼭 필요한 부위에만 에너지를 조사합니다.
        1.5mm~4.5mm 깊이의 피부층을 정밀하게 타깃팅하기 때문에 불필요한 자극을 줄이고 효과는
        극대화할 수 있습니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-ulthera03.jpg',
    tit: '빠르고 간편한 시술',
    txt: (
      <>
        강력한 초음파 에너지를 활용해 짧은 시간 안에 시술이 가능하며, 통증과 불편감이 적습니다. 시술
        직후에도 일상생활이 가능할 정도로 회복이 빠른 것이 큰 장점입니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-ulthera04.jpg',
    tit: '다양한 카트리지 적용',
    txt: (
      <>
        피부 두께, 피부 타입, 노화 정도에 따라 맞춤 선택이 가능한 다양한 카트리지를 보유하고
        있습니다. 개인별 특성을 고려한 세밀한 설계로 보다 안전하고 효과적인 시술이 가능합니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '30~50대, 탄력 저하로 얼굴선이 흐려져 고민인 분',
    txt: <>점점 처지는 피부 때문에 동안 인상을 되찾고 싶은 분들에게 적합합니다.</>,
  },
  {
    num: '2',
    tit: '피부에 무언가 주입하는 시술이 부담스러운 분',
    txt: <>자연스러운 방식으로 탄력을 회복하고 싶으신 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '짧은 시술 시간에 오래가는 리프팅 효과를 원하시는 분',
    txt: <>바쁜 일상 속에서도 빠르게 받고, 꾸준히 효과를 유지하고 싶은 분께 알맞습니다.</>,
  },
  {
    num: '4',
    tit: '부작용 걱정 없이 안전한 리프팅을 찾는 분',
    txt: <>절개나 큰 부담 없이 안심할 수 있는 시술을 원하는 분께 추천됩니다.</>,
  },
];

// synergey section data
const synergyData = [
  {
    url: "/ko/lifting/standard/inmode",
    img: '/images/sub/img-synergy-ulthera01.jpg',
    tit: '디자인 인모드',
    txt: <>불필요한 지방을 제거하고 콜라겐을 리모델링하여 동안 피부를 만들어주는 고주파 시술</>,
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

export default function ScanUltheraPage() {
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
          <div className="sub-tit">About Ulthera</div>
          <div className="tit">울쎄라 리프팅이란?</div>
          <p className="txt">
            울쎄라 리프팅은 고강도 집속 초음파 에너지를 피부 속 깊은 SMAS층에 정확히 전달하여 처진
            피부를 속부터 탄탄하게 당겨주는 비수술적 리프팅입니다. <br />턱 선, 볼, 이중 턱 등 고민
            부위의 리프팅은 물론 콜라겐 재생을 촉진하여 시간이 지날수록 피부 탄력이 증가하는
            자연스럽고 강력한 안티에이징 효과를 선사합니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-scan-ulthera01.png'}
            alt=""
            width={845}
            height={480}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-scan-ulthera01-mob.png'}
            alt=""
            width={335}
            height={173}
          />
        </div>
      </div>
      {/* sub here section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Ulthera</div>
          <div className="tit">울쎄라 리프팅의 장점</div>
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
          <div className="sub-tit">Ulthera Treatment</div>
          <div className="tit">울쎄라 리프팅 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Gold J Scan Ulthera Gold J Scan Ulthera</div>
            <div className="item">Gold J Scan Ulthera Gold J Scan Ulthera</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Ulthera Treatment Process</div>
          <div className="tit">울쎄라 시술 과정</div>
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
                <Image src={'/images/sub/img-sub-process03.jpg'} alt="" width={1440} height={520} />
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
          <div className="sub-tit">Gold J Scan Ulthera Speciality</div>
          <div className="tit">
            골드제이
            <br />
            스캔 울쎄라의 특별함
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
            <div className="sub-tit">Gold J Scan Ulthera</div>
            <div className="tit">스캔울쎄라 이런 분들께 권장합니다.</div>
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
            골드제이 스캔 울쎄라와 <br /> 함께하면 좋은 시술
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
