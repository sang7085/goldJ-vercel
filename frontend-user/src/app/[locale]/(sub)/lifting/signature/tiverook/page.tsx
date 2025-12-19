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
    certImg: "/images/sub/img-cert-tiverook-mob.jpg",
  }
]

// card section data
const cards = [
  {
    title: '즉각적인 리프팅 + 장기적인 탄력 개선',
    txt: (
      <>
        티타늄리프팅으로 처진 피부를 즉시 당겨주고, <br />
        쥬베룩이 진피층에서 콜라겐 생성을 촉진해 <br />
        시간이 지날수록 더욱 탄탄해지는 리프팅 효과를 <br />
        유지합니다.
      </>
    ),
    img: '/images/sub/img-tiverook-card01.jpg',
  },
  {
    title: '복합 시술로 완성되는 입체적 탄력 개선',
    txt: (
      <>
        하나의 시술로 리프팅과 피부결 개선을 동시에 구현합니다.<br />
        표면 탄력뿐 아니라 피부 속 구조와 밀도까지 함께 <br />
        보강됩니다.
      </>
    ),
    img: '/images/sub/img-tiverook-card02.jpg',
  },
  {
    title: '통증과 다운타임 부담 감소',
    txt: (
      <>
        두 시술 모두 통증이 적고 회복 기간(다운타임)이<br />
        짧아 일상생활에 지장이 거의 없습니다. 
      </>
    ),
    img: '/images/sub/img-tiverook-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '눈가',
    subTit: 'Eye area',
    txt: <>얇은 피부층의 잔주름과 탄력 저하를 부드럽게 개선하여 피부결이 매끈하고 맑아집니다.</>,
    img: '/images/sub/img-mask-eyearea.png',
    pos: {
      pc: { top: '20.7rem', right: '11.3rem' },
      tablet: { top: '10.8rem', right: '5.7rem' },
    },
  },
  {
    id: '2',
    tit: '볼',
    subTit: 'Cheek',
    txt: <>티타늄리프팅으로 중안면부의 처진 볼살을 당기고, 쥬베룩으로 진피층을 채워 탄력을 보완합니다. 가장 핵심이 되는 시술 부위입니다.</>,
    img: '/images/sub/img-mask-cheek.png',
    pos: {
      pc: { top: '26.6rem', right: '13.1rem' },
      tablet: { top: '13.6rem', right: '6.1rem' },
    },
  },
  {
    id: '3',
    tit: '턱선',
    subTit: 'Jawline',
    txt: <>리프팅 에너지를 통해 윤곽을 정리하고, 피부 속 콜라겐을 채워 무너진 턱선을 잡아줍니다. 즉각적 리프팅 효과가 확실히 나타나는 부위입니다.</>,
    img: '/images/sub/img-mask-jawline.png',
    pos: {
      pc: { bottom: '22.3rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '11.1rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '4',
    tit: '입가',
    subTit: 'Mouth area',
    txt: <>팔자주름이나 입가 처짐 등 깊은 주름 부위에 콜라겐을 보강하여 부드럽고 어려 보이는 인상을 만듭니다.</>,
    img: '/images/sub/img-mask-moutharea.png',
    pos: {
      pc: { top: '32.1rem', left: '14rem' },
      tablet: { top: '16rem', left: '7rem' },
    },
  },
  {
    id: '6',
    tit: '목',
    subTit: 'Neck',
    txt: <>피부가 얇고 잔주름이 많은 부위로, 쥬베룩의 콜라겐 재생 효과를 활용해 탄력 복원과 피부결 개선이 가능합니다.</>,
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
        피부 탄력, 볼륨 손실 부위, 주름 깊이를 진단하여 티타늄리프팅과 쥬베룩의 시술 부위를 설계합니다.
      </>
    ),
  },
  {
    num: '2',
    tab: '티타늄리프팅 시술',
    txt: (
      <>
        특수 팁을 이용해 고강도의 에너지를 피부 깊숙이 전달하여 즉각적인 리프팅 효과를 유도합니다.
      </>
    ),
  },
  {
    num: '3',
    tab: '쥬베룩 주입',
    txt: (
      <>
        리프팅된 피부 구조를 유지하도록 진피층에 쥬베룩을 주입, 콜라겐 재생과 볼륨 복원을 유도합니다.
      </>
    ),
  },
];

// accordion section data
const accordionData = {
  title: "TIVEROOK",
  image: "/images/sub/img-acco-tiverook01.png",
  items: [
    {
      num: "1.",
      title: "(티타늄리프팅) 고집적 초음파 리프팅 시스템",
      txt: (
        <>
          티타늄리프팅은 고강도 집속 초음파 에너지를 이용해 피부의 SMAS층(근막층)까지 에너지를  전달합니다. 강력한 리프팅 에너지가 피부 구조를 단단히 당겨주며, 시술 직후 즉각적인 탄력 개선이 나타납니다. 또한 열 자극이 피부 속 균일하게 분포되어 자극은 최소, 효과는 극대화합니다.
        </>
      )
    },
    {
      num: "2.",
      title: "(쥬베룩) PLLA 기반 콜라겐 재생 주사",
      txt: (
        <>
          피부 두께, 탄력 정도, 민감도에 따라 에너지 강도를 조절하여 모든 피부 타입에 안전하게 적용할 수 있습니다.
        </>
      )
    },
    {
      num: "3.",
      title: "복합 시술로 인한 입체적 탄력 개선",
      txt: (
        <>
          티타늄리프팅으로 구조를 리프팅하고, 쥬베룩으로 콜라겐을 채워 유지력과 피부결을 강화하는 2단 시너지 구조입니다. 하나의 장비 효과로는 얻기 어려운 즉각적 + 장기적 탄력 개선 효과를 동시에 제공합니다
        </>
      )
    }
  ]
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-tiverook01.jpg',
    tit: '골드제이 시그니처 리프팅 기술',
    txt: (
      <>
        티베룩은 골드제이의원이 단독으로 개발하고 상표 등록을 완료한 독자적 복합 리프팅 시술로, 즉각적인 리프팅과 장기적인 탄력 개선을 하나의 프로세스로 완성합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-tiverook02.jpg',
    tit: '티타늄리프팅+ 쥬베룩의 조합 시너지',
    txt: (
      <>
        티타늄리프팅으로 처진 구조를 빠르게 당기고, 쥬베룩으로 진피층을 촘촘히 채워 표면 탄력부터 깊은 볼륨 개선까지 입체적인 효과를 냅니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-tiverook03.jpg',
    tit: '부위별 맞춤 에너지 및 주입량 조절',
    txt: (
      <>
        부위별 피부 두께와 탄력도에 따라 리프팅 강도 및 주입량을 정밀 조절해, 효과는 극대화하고 자극은 최소화합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-tiverook04.jpg',
    tit: '자연스러운 볼륨과 피부결 개선',
    txt: (
      <>
        리프팅 후 인위적인 느낌 없이 자연스럽게 피부가 채워지며 매끄럽고 탄력 있는 결로 개선됩니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '리프팅과 콜라겐 재생을 동시에 원하는 분',
    txt: <>즉각적인 리프팅과 장기적인 탄력 개선을 한 번에 받고 싶은 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '피부가 처지고 볼륨이 줄어 탄력이 떨어진 분',
    txt: <>중안면부나 턱선이 무너진 얼굴 윤곽을 다시 잡고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '울쎄라·써마지 시술 후 탄력 유지가 필요한 분',
    txt: <>기존 리프팅 후 콜라겐 관리 및 볼륨 보강용으로 적합합니다.</>,
  },
  {
    num: '4',
    tit: '수술이나 필러 대신 자연스러운 탄력 복원을 원하는 분',
    txt: <>피부 본연의 콜라겐을 되살려 자연스러운 리프팅 효과를 원하시는 분께 추천됩니다.</>,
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

export default function TiveRookPage() {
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
          <div className="sub-tit">About TIVEROOK</div>
          <div className="tit">티베룩이란?</div>
          <p className="txt">
            티베룩(TIVEROOK) 은 골드제이의원에서 자체 개발하고 상표권까지 출원된 시그니처 리프팅 프로그램입니다. <br />
            즉각적인 탄력 개선을 돕는 ‘티타늄 리프팅’과 피부 속 콜라겐을 재생시키는 ‘쥬베룩 주사’를 결합한 복합 리프팅 시술입니다. <br />
            피부의 탄성섬유가 약해지거나 잔주름이 생긴 부위에 근본적인 볼륨 복원과 탄력 회복을 기대할 수 있습니다.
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
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of TIVEROOK</div>
          <div className="tit">티베룩의 장점</div>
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
          <div className="sub-tit">TIVEROOK Treatment</div>
          <div className="tit">티베룩 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Gold J TIVEROOK Gold J TIVEROOK</div>
            <div className="item">Gold J TIVEROOK Gold J TIVEROOK</div>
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
                <Image src={'/images/sub/img-sub-process05.jpg'} alt="" width={1440} height={520} />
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
          <div className="sub-tit">Gold J TIVEROOK Speciality</div>
          <div className="tit">
            골드제이 <br />
            티베룩의 특별함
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
            <div className="sub-tit">Gold J TIVEROOK</div>
            <div className="tit">티베룩 이런 분들께 권장합니다.</div>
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
          <div className="tit">골드제이 티베룩과<br/> 함께하면 좋은 시술</div>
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
          <button className="primary-btn big center"><span>비포 & 애프터 전체보기</span></button>
        </div>
      </div>
      {/* review section end */}
    </>
  );
}
