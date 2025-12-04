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
    afterImg: "/images/sub/img-drag-after-tiverook.jpg",
    beforeImg: "/images/sub/img-drag-before-tiverook.jpg",
  }
]

// cert section data
const certData = [
  {
    bgImage: "/images/sub/img-cert-tiverook.jpg",
    tit: "티베룩 프로그램",
    txt: <>골드제이의원은 피부 과학의 새로운 패러다임을 열기 위해 끊임없는 연구와 노하우를 바탕으로, 티타늄 리프팅과 쥬베룩을 결합한 '티베룩' 시그니처 프로그램을 개발·운영하고 있습니다.</>,
    certTxt: <>티베룩<br /> 특허 상표권 등록</>,
  }
]

// card section data
const cards = [
  {
    title: '진피층 깊은 곳까지 자극하는 고주파 리프팅',
    txt: (
      <>
        고주파 에너지가 피부 속 진피층을 직접 가열하여 콜라겐을<br />
        수축시키고, 새로운 콜라겐 생성을 촉진합니다. <br />
        시간이 지날수록 피부가 점점 탄탄하고 매끄럽게 변합니다.
      </>
    ),
    img: '/images/sub/img-thermage-card01.jpg',
  },
  {
    title: '균일한 열 전달로 자극 최소화',
    txt: (
      <>
        정교한 팁 구조와 쿨링 시스템으로 피부 표면은 보호하고,<br />
        필요한 부위에만 에너지를 균일하게 전달합니다. <br />
        불필요한 자극 없이 편안하고 안정적인 시술이 가능합니다.
      </>
    ),
    img: '/images/sub/img-thermage-card02.jpg',
  },
  {
    title: '모공축소와 피부결 개선 ',
    txt: (
      <>
        리프팅 효과뿐 아니라 모공 축소와 피부 결 개선 효과도<br />
        있어 전반적인 피부 톤과 질감 개선에 도움을 줍니다.
      </>
    ),
    img: '/images/sub/img-thermage-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '이마',
    subTit: 'Forehead',
    txt: <>고주파 열로 이마 피부 속 콜라겐을 활성화해 주름을 완화하고 표면을 매끄럽게 정돈합니다.</>,
    img: '/images/sub/img-mask-forehead.png',
    pos: {
      pc: { top: '11.8rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '4.8rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '2',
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
    id: '3',
    tit: '볼',
    subTit: 'Cheek',
    txt: <>진피층의 콜라겐 재생을 촉진해 피부 결 탄력을 되살리고, 볼 전체의 윤기와 밀도를 높여줍니다.</>,
    img: '/images/sub/img-mask-cheek.png',
    pos: {
      pc: { top: '26.6rem', right: '13.1rem' },
      tablet: { top: '13.6rem', right: '6.1rem' },
    },
  },
  {
    id: '4',
    tit: '입가',
    subTit: 'Mouth area',
    txt: <>고주파 에너지가 진피층을 따뜻하게 자극하여 팔자주름 등 표정선 주름을 완화하고 부드러운 인상을 만듭니다.</>,
    img: '/images/sub/img-mask-moutharea.png',
    pos: {
      pc: { top: '32.1rem', left: '14rem' },
      tablet: { top: '16rem', left: '7rem' },
    },
  },
  {
    id: '5',
    tit: '턱선',
    subTit: 'Jawline',
    txt: <>피부 속 콜라겐 층을 균일하게 수축시켜 늘어진 피부를 조여주고, 탄력 있는 윤곽으로 정돈합니다.</>,
    img: '/images/sub/img-mask-jawline.png',
    pos: {
      pc: { bottom: '22.3rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '11.1rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '6',
    tit: '목',
    subTit: 'Neck',
    txt: <>열 에너지로 목 피부의 탄력섬유를 강화해 세로 주름 및 늘어진 피부를 매끄럽게 개선합니다.</>,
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
    tab: '피부 상태 진단',
    txt: (
      <>
        피부 두께와 탄력 상태를 확인한 뒤, 개선이 필요한 부위를 중심으로 맞춤형 시술 디자인을 진행합니다.
      </>
    ),
  },
  {
    num: '2',
    tab: '고주파 에너지 조사',
    txt: (
      <>
        고주파 에너지를 진피층 깊숙이 전달하여 콜라겐 섬유를 수축시키고 새롭게 재생되도록 유도합니다.<br />
        이때 표피는 쿨링 시스템으로 보호되어 안전하게 진행됩니다.
      </>
    ),
  },
  {
    num: '3',
    tab: '콜라겐 재생 및 탄력 회복',
    txt: (
      <>
        시시술 직후 피부의 당김과 탄력이 느껴지며, 이후 수주에 걸쳐 콜라겐 재생이 활성화됩니다.<br />
        피부 속 구조가 점차 탄탄해지고 리프팅 효과가 오래 지속됩니다.
      </>
    ),
  },
];

// accordion section data
const accordionData = {
  title: "Thermage FLX",
  image: "/images/sub/img-acco-thermage01.png",
  items: [
    {
      num: "1.",
      title: "균일한 에너지 분포로 효율 극대화",
      txt: (
        <>
          정밀 제어된 고주파 에너지가 일정한 깊이로 전달되어 전체 부위가 균일하게 가열됩니다.
          불필요한 손상 없이 피부 속 콜라겐만 정확히 자극합니다.
        </>
      )
    },
    {
      num: "2.",
      title: "맞춤형 강도 조절 시스템",
      txt: (
        <>
          피부 두께, 탄력 정도, 민감도에 따라 에너지 강도를 조절하여 모든 피부 타입에 안전하게 적용할 수 있습니다.
        </>
      )
    },
    {
      num: "3.",
      title: "쿨링 & 모니터링 기능",
      txt: (
        <>
          피부 표면 온도를 실시간으로 감지하여 열 자극을 최소화합니다.
          시술 내내 일정한 온도를 유지해 통증을 줄이고 안정적인 리프팅 효과를 제공합니다.
        </>
      )
    }
  ]
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-thermage01.jpg',
    tit: '에너지 손실 없는 예열 시스템',
    txt: (
      <>
        골드제이의 웜업써마지 FLX는 시술 전 피부를 일정 온도로 예열해 고주파 에너지가 안정적으로 전달되도록 합니다. 이 과정 덕분에 첫 샷부터 에너지 손실 없이 정확한 열 전달이 가능하며 모든 샷이 일정한 효과로 작용해 시술 효율을 극대화합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-thermage02.jpg',
    tit: '근본적 탄력 개선',
    txt: (
      <>
        3.78MHz의 고주파 에너지가 피부 진피층까지 깊고 균일하게 전달되어, 기존 콜라겐의 수축과 신생 콜라겐 형성을 동시에 촉진합니다. 이로써 처진 피부는 탄력을 되찾고, 주름과 피부결이 점차 매끄러워집니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-thermage03.jpg',
    tit: '부위별 맞춤 에너지 조절 시스템',
    txt: (
      <>
        써마지 FLX에 적용된 AccuREP™ 기술은 시술 시마다 자동으로 에너지를 미세 조정해 부위별 피부 두께와 저항도에 따라 최적의 열량을 균일하게 전달합니다. 즉, 모든 샷(REP)에 정밀한 튜닝 펄스가 적용되어, 더 효율적이고 안전한 시술이 가능합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-thermage04.jpg',
    tit: '단극성 고주파 깊은 열 전달',
    txt: (
      <>
        써마지 FLX는 단극성 고주파를 사용하여 피부 표면이 아닌 진피층 전반을 부드럽게 가열합니다. 이 방식은 피부 속 전체 볼륨을 따뜻하게 자극하는 용적 가열(Bulk Heating) 로 작용하여 열이 깊숙이 퍼지면서 피부 속부터 탄력을 되살려주는 것이 특징입니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '피부 전반의 탄력 저하와 주름이 고민인 분',
    txt: <>고주파 열 에너지로 진피층을 자극해 피부 전체의 탄력 저하와 주름을 개선하고 싶은 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '피부결과 모공까지 함께 관리하고 싶은 분',
    txt: <>리프팅뿐 아니라 피부결 정돈과 모공 탄력까지 동시에 개선하고 싶은 분께 도움이 됩니다.</>,
  },
  {
    num: '3',
    tit: '통증이 적고 회복이 빠른 리프팅을 원하는 분',
    txt: <>시술 직후에도 피부 자극이 적고 일상생활 복귀가 빠른, 부담 없는 리프팅을 찾는 분께 권장됩니다.</>,
  },
  {
    num: '4',
    tit: '울쎄라 이후 유지 관리나 보완 시술을 고려하는 분',
    txt: <>깊은층 리프팅 이후, 표층 탄력과 피부결 유지를 위한 후속 관리 시술로 적합합니다.</>,
  },
];

// synergey section data
const synergyData = [
  {
    url: "",
    img: "/images/sub/img-synergy-thermage01.jpg",
    tit: "스캔울쎄라",
    txt: <>불필요한 지방을 제거하고 콜라겐을 리모델링하여 동안 피부를 만들어주는 고주파 시술</>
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

export default function TiveRookPage() {
  const isDevice = useDevice();
  const swiperRef = useRef<any>(null);
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tabActiveIndex, setTabActiveIndex] = useState(1);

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
          <div className="sub-tit">About warm-up Thermage FLX</div>
          <div className="tit">웜엄 써마지 FLX란?</div>
          <p className="txt">
            웜업 써마지 FLX는 강력한 써마지 리프팅 효과는 그대로 유지하면서 시술 전 서서히 열을 가하는 '웜업 단계'를 통해 통증에 대한 부담을 획기적으로 낮춘 혁신적인 솔루션입니다. 이 새로운 방식을 통해 피부 자극은 줄이고 콜라겐 생성을 더욱 서서히 유도하여, 편안하게 만족도 높은 탄력 개선 효과를 경험할 수 있습니다.
          </p>
        </div>
        <DragImage data={dragData} />
      </div>
      {/* drag section end */}
      {/* cert section start */}
      <div className="tit-sec cert-section" style={{background: `url(${certData[0]!.bgImage}) no-repeat 0 / cover`}}>
        <div className="content" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="box-tit">골드제이만의 독자적인 기술력과 노하우를 담았습니다.</div>
            <div className="sub-tit">오직 골드제이에서만 만날 수 있는</div>
            <div className="tit">{certData[0]?.tit}</div>
            <p className="txt">{certData[0]?.txt}</p>
          </div>
          <div className="img-box">
            <p className="txt">{certData[0]?.certTxt}</p>
          </div>
          <div className="cert-box">
            <Image src={"/images/sub/img-cert-tiverook-mob.jpg"} alt="" width={212} height={300} />
          </div>
          <div className="txt-box">
            <p className="txt">본 명칭은 골드제이의원의 등록상표로, 지적재산권의 보호를 받습니다.<br className="only-pc" />
            무단 도용 복제 사용 시 상표법 및 부정경쟁방지법에 따라 민형사상 법적 책임이 부과됩니다.
            골드제이의원은 지적재산권 보호를 위해 모든 법적 조치를 취할 것입니다.</p>
          </div>
        </div>
      </div>
      {/* cert section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Thermage FLX</div>
          <div className="tit">웜업 써마지 FLX의 장점</div>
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
          <div className="sub-tit">Thermage Treatment</div>
          <div className="tit">웜업 써마지 FLX 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Gold J Thermage FLX Gold J Thermage FLX</div>
            <div className="item">Gold J Thermage FLX Gold J Thermage FLX</div>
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
          <div className="sub-tit">Gold J Thermage FLX Speciality</div>
          <div className="tit">
            골드제이<br />
            웜업 써마지 FLX의 <br />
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
            <div className="sub-tit">Gold J Thermage FLX</div>
            <div className="tit">웜업 써마지 FLX 이런 분들께 권장합니다.</div>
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
      {/* snergy section start */}
      <div className="tit-sec synergy-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Gold J Signature Synergy</div>
          <div className="tit">골드제이 웜업 써마지 FLX와<br />  함께하면 좋은 시술 </div>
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
                      <p>골드제이의원은 의료법를 준수합니다. 로그인 후 확인할 수 있습니다.</p>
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
                      <p>골드제이의원은 의료법를 준수합니다. 로그인 후 확인할 수 있습니다.</p>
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
                      <p>골드제이의원은 의료법를 준수합니다. 로그인 후 확인할 수 있습니다.</p>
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
