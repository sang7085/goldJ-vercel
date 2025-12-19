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
    bgImage: "/images/sub/img-cert-tuneverook.jpg",
    tit: "튠베룩 프로그램",
    txt: <>골드제이의원은 피부 과학의 새로운 패러다임을 열기 위해 끊임없는 연구와 노하우를 바탕으로, 튠페이스와 쥬베룩을 결합한 '튠베룩' 시그니처 프로그램을 개발·운영하고 있습니다.</>,
    certTxt: <>튠베룩<br /> 특허 상표권 등록</>,
    certImg: "/images/sub/img-cert-tuneverook-mob.jpg",
  }
]

// card section data
const cards = [
  {
    title: '맞춤 얼굴 윤곽 개선',
    txt: (
      <>
        얼굴 윤곽 개선, 뺨 처짐 및 볼패임 개선에 효과적입니다.<br />
        또한, V라인 및 이중턱 개선, 잔주름 감소 효과를 통해<br />
        전반적인 안티에이징 효과가 뛰어납니다.
      </>
    ),
    img: '/images/sub/img-tuneverook-card01.jpg',
  },
  {
    title: '즉각적인 리프팅과 자연스러운 볼륨 개선',
    txt: (
      <>
        튠페이스 리프팅으로 피부를 당기고,<br />
        쥬베룩으로 꺼진 부위를 채워<br />
        리프팅과 볼륨 보강이 한 번에 가능합니다.
      </>
    ),
    img: '/images/sub/img-tuneverook-card02.jpg',
  },
  {
    title: '피부결 · 탄력 · 윤기 동시 개선',
    txt: (
      <>
        고주파 리프팅으로 피부결이 매끄러워지고,<br />
        쥬베룩의 콜라겐 재생으로 피부 속 밀도와 윤기가 <br />
        회복됩니다.
      </>
    ),
    img: '/images/sub/img-tuneverook-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '볼',
    subTit: 'Cheek',
    txt: <>중안면부 탄력 저하와 꺼짐 부위를 개선해 볼륨감 있고 탄력 있는 얼굴선을 만듭니다.</>,
    img: '/images/sub/img-mask-cheek.png',
    pos: {
      pc: { top: '26.6rem', right: '13.1rem' },
      tablet: { top: '13.6rem', right: '6.1rem' },
    },
  },
  {
    id: '2',
    tit: '턱선',
    subTit: 'Jawline',
    txt: <>튠페이스의 고주파 리프팅으로 턱선을 정리하고, 쥬베룩으로 피부 속을 채워 또렷한 윤곽을 형성합니다.</>,
    img: '/images/sub/img-mask-jawline.png',
    pos: {
      pc: { bottom: '22.3rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '11.1rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '3',
    tit: '입가',
    subTit: 'Mouth area',
    txt: <>팔자주름 등 꺼진 부위를 쥬베룩으로 채워 자연스러운 입가 라인을 만듭니다.</>,
    img: '/images/sub/img-mask-moutharea.png',
    pos: {
      pc: { top: '32.1rem', left: '14rem' },
      tablet: { top: '16rem', left: '7rem' },
    },
  },
  {
    id: '4',
    tit: '목',
    subTit: 'Neck',
    txt: <>늘어진 목선의 탄력을 강화하고 피부결을 부드럽게 개선합니다.</>,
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
        피부 탄력과 꺼짐 정도를 진단해 튠페이스와 쥬베룩의 적용 부위를 결정합니다.
      </>
    ),
  },
  {
    num: '2',
    tab: '튠페이스 리프팅 시술',
    txt: (
      <>
        고주파 에너지를 진피층 전반에 균일하게 전달하여 즉각적인 리프팅과 피부결 개선을 유도합니다.
      </>
    ),
  },
  {
    num: '3',
    tab: '쥬베룩 주입',
    txt: (
      <>
        리프팅된 피부 구조를 유지하도록 진피층에 쥬베룩을 주입, 콜라겐 재생을 촉진하고 꺼진 부위를 자연스럽게 채웁니다.
      </>
    ),
  },
];

// accordion section data
const accordionData = {
  title: "TUNEVEROOK",
  image: "/images/sub/img-acco-tuneverook01.png",
  items: [
    {
      num: "1.",
      title: "(튠페이스 리프팅) 고주파 기반 피부 탄력 강화 시스템",
      txt: (
        <>
          튠페이스는 RF(고주파) 에너지를 진피층 깊숙이 전달해
          피부 탄력 섬유를 자극하고, 처진 피부를 즉각적으로 조여줍니다.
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
      title: "복합 시술의 시너지 효과",
      txt: (
        <>
          튠페이스의 리프팅 에너지와 쥬베룩의 콜라겐 재생 효과가 결합되어 리프팅, 볼륨, 결탄력 개선이 한 번에 이루어집니다.
        </>
      )
    }
  ]
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-tuneverook01.jpg',
    tit: '골드제이 시그니처 리프팅 기술',
    txt: (
      <>
        튠페이스와 쥬베룩을 병합하여 리프팅과 볼륨을 동시에 관리하는
        골드제이의원만의 독자적 시술 프로토콜입니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-tuneverook02.jpg',
    tit: '즉각적인 탄력 개선과 지속적인 피부 회복',
    txt: (
      <>
        리프팅은 즉각적이고, 콜라겐 재생은 점진적으로 진행되어 짧은 시술로 장기적인 탄력 개선을 실현합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-tuneverook03.jpg',
    tit: '맞춤 설계형 시술 시스템',
    txt: (
      <>
        피부 두께 · 탄력 · 꺼짐 정도를 고려한 맞춤 강도와 주입량 조절로
        자연스럽고 조화로운 얼굴선을 완성합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-tuneverook04.jpg',
    tit: '자연스러운 볼륨과 윤기 있는 피부결',
    txt: (
      <>
        인위적이지 않은 부드러운 볼륨감과 피부결 개선이 동시에 이루어집니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '리프팅과 볼륨 개선을 동시에 원하는 분',
    txt: <>튠페이스 리프팅과 쥬베룩 콜라겐 재생을 함께 받아 탄력과 볼륨을 한 번에 관리하고 싶은 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '꺼진 볼 · 팔자 · 턱선이 고민인 분',
    txt: <>얼굴 볼륨이 줄어들거나 탄력이 저하된 부위를 자연스럽게 보완하고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '피부결과 윤기를 함께 개선하고 싶은 분',
    txt: <>리프팅 후 쥬베룩의 콜라겐 효과로 피부결이 한층 촘촘해지길 원하는 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '울쎄라, 써마지 후 유지 시술을 고려하는 분',
    txt: <>기존 리프팅 이후 피부 속 탄력과 볼륨 유지를 원하는 분께 적합합니다.</>,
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

export default function TuneVerookPage() {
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
          <div className="sub-tit">About TUNEVEROOK</div>
          <div className="tit">튠베룩이란?</div>
          <p className="txt">
            ‘튠페이스 리프팅’으로 피부를 탄력 있게 끌어올리고 ’쥬베룩’으로 꺼진 부위를 채워주는 복합 리프팅 & 볼륨 케어 시술입니다.<br className="only-pc"/>
            골드제이의원만의 시그니처 프로그램으로 즉각적인 리프팅 효과와 시간이 지날수록 채워지는 탄력을 함께 느낄 수 있습니다.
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
          <div className="sub-tit">Advantages of TUNEVEROOK</div>
          <div className="tit">튠베룩의 장점</div>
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
          <div className="sub-tit">TUNEVEROOK Treatment</div>
          <div className="tit">튠베룩 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Gold J TUNEVEROOK Gold J TUNEVEROOK</div>
            <div className="item">Gold J TUNEVEROOK Gold J TUNEVEROOK</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">TUNEVEROOK Treatment Process</div>
          <div className="tit">튠베룩 시술 과정</div>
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
                <Image src={'/images/sub/img-sub-process06.jpg'} alt="" width={1440} height={520} />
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
          <div className="sub-tit">Gold J TUNEVEROOK Speciality</div>
          <div className="tit">
            골드제이 <br />
            튠베룩의 특별함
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
            <div className="sub-tit">Gold J TUNEVEROOK</div>
            <div className="tit">튠베룩 이런 분들께 권장합니다.</div>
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
          <div className="tit">골드제이 튠베룩과 <br />함께하면 좋은 시술</div>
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
