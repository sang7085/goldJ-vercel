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
    title: '인체 유래 성분으로 뛰어난 생체 적합성',
    txt: (
      <>
        무세포 동종진피(hADM) 기반으로 제작되어<br/>
        피부 조직과의 적합성이 높고 자극이 적어,<br/>
        민감한 피부에도 안전하게 사용할 수 있습니다.
      </>
    ),
    img: '/images/sub/img-elravie-re2o-card01.jpg',
  },
  {
    title: '자연스러운 윤곽과 볼륨',
    txt: (
      <>
        콜라겐·엘라스틴·히알루론산 등 실제 피부 ECM 구성 <br/>
        성분을 그대로 함유하여 피부 본연의 구조를 복원하고 <br/>
        근본적인 재생 효과를 제공합니다.
      </>
    ),
    img: '/images/sub/img-elravie-re2o-card02.jpg',
  },
  {
    title: 'Real Human Skin 성분을 피부에 직접 보충',
    txt: (
      <>
        미백 · 주름 · 모공 · 피부결 등 <br/>
        복합적인 피부 고민을 한 번에 케어하여 <br/>
        맑고 탄탄한 피부 톤과 질감 개선을 돕습니다.
      </>
    ),
    img: '/images/sub/img-elravie-re2o-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '눈가',
    subTit: 'Eye area',
    txt: <>미세한 주름과 탄력 저하가 생기기 쉬운 부위로, 콜라겐 생성을 유도해 잔주름 완화와 피부결 개선 효과를 줍니다.</>,
    img: '/images/sub/img-mask-eyearea.png',
    pos: {
      pc: { top: '20.7rem', right: '11.3rem' },
      tablet: { top: '10.8rem', right: '5.7rem' },
    },
  },
  {
    id: '2',
    tit: '목',
    subTit: 'Neck',
    txt: <>피부가 얇고 탄력이 쉽게 떨어지는 부위로, 콜라겐 재생을 촉진해 주름 완화와 피부결 탄력을 높여줍니다.</>,
    img: '/images/sub/img-mask-neck.png',
    pos: {
      pc: { bottom: '16.8rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '8.4rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '3',
    tit: '볼 · 광대',
    subTit: 'Eye area',
    txt: <>Cheeks · Cheekbones 탄력이 떨어지거나 건조한 부위에 콜라겐 재생과 보습 효과를 더해 촉촉하고 매끄러운 피부로 개선합니다..</>,
    img: '/images/sub/img-mask-cheek-temple.png',
    pos: {
      pc: { top: '26.7rem', right: '11.3rem' },
      tablet: { top: '13.4rem', right: '5.7rem' },
    },
  },
  {
    id: '3',
    tit: '입가·팔자 주름',
    subTit: 'Mouth and Nasolabial Fold Area',
    txt: <>처짐과 주름이 도드라지는 부위에 피부 밀도 강화 및 리프팅 효과를 제공합니다.</>,
    img: '/images/sub/img-mask-moutharea.png',
    pos: {
      pc: { top: '37.1rem', left: '8rem' },
      tablet: { top: '18.5rem', left: '4rem' },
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
    txt: <>피부 노화로 인해 콜라겐이 줄어들면서 진피층이 약해지고 탄력이 떨어진 피부 상태가 됩니다.</>,
    tab: '콜라겐 감소로 인한 피부 구조 약화',
  },
  {
    num: '2',
    txt: <>고순도 인체 유래 콜라겐 성분이 진피층 깊숙이 주입되어 피부 조직을 안정적으로 채우고 콜라겐 재생을 촉진합니다.</>,
    tab: '리투오 주입',
  },
  {
    num: '3',
    txt: (
      <>
        시간이 지나면서 새로운 콜라겐과 엘라스틴이 생성되어 피부 밀도가 높아지고 탄력과 피부결이 눈에 띄게 개선됩니다.
      </>
    ),
    tab: '시술 후',
  },
];

// accordion section data
const accordionData = {
  title: 'ELRAVIE RE2O',
  subTitKo: '시간이 지나도 탄력은 그대로, 레디어스',
  image: '/images/sub/img-acco-elravie-re2o.png',
  items: [
    {
      num: '1.',
      title: '무세포 동종진피(hADM) 기반',
      txt: (
        <>
          인체 유래의 무세포 동종진피(hADM)를 사용해 
          기존 스킨부스터와는 다른 원료 기반을 갖췄습니다.
        </>
      ),
    },
    {
      num: '2.',
      title: 'ECM(세포외기질) 구성요소 포함',
      txt: (
        <>
          피부 진피층의 주요 구성요소인 콜라겐·엘라스틴·피브로넥틴·라미닌 등이 포함되어 있어, 구조적 균형을 고려한 설계입니다
        </>
      ),
    },
    {
      num: '3.',
      title: '우수한 생체 적합성과 구조 보존 가공기술',
      txt: (
        <>
          인체 조직 특유의 3차원 구조를 유지하면서, 면역 거부 가능성 등을 제거하는 처리 기술이 적용돼 안정성을 강화했습니다.
        </>
      ),
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-elravie-re2o0401.jpg',
    tit: '1:1 원장님 맞춤 상담',
    txt: (
      <>
        피부 탄력 저하 원인을 정확히 진단하고, 개인별 상태에 맞는 시술 부위와 용량을 설계합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-elravie-re2o0402.jpg',
    tit: '정품 · 정량 엘라비에 리투오 사용',
    txt: (
      <>
        국내 정식 허가된 정품 엘라비에 리투오만 사용하며, 안전하고 투명한 시술을 약속드립니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-elravie-re2o0403.jpg',
    tit: '자연스럽고 섬세한 볼륨 디자인',
    txt: (
      <>
        골드제이의 감각적인 볼륨 설계로 인위적이지 않은 입체감과 탄력 개선을 구현합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-elravie-re2o0404.jpg',
    tit: '안전 중심의 프리미엄 시스템',
    txt: (
      <>
        무균 환경 관리와 1회용 소모품 사용으로 감염 걱정 없이 안전한 시술 환경을 제공합니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '피부 탄력 저하',
    txt: <>시간이 지나며 얼굴선이 무너지고 탄력이 떨어진 분께 추천됩니다.</>,
  },
  {
    num: '2',
    tit: '잔 주름 고민',
    txt: <>자연스럽게 피부결과 주름을 관리하고 싶은 분께 추천됩니다.</>,
  },
  {
    num: '3',
    tit: '볼륨 부족',
    txt: <>볼살이 꺼지거나 얼굴이 전반적으로 납작해 보이는 분께 추천됩니다.</>,
  },
  {
    num: '4',
    tit: '자연스러운 동안 인상',
    txt: <>인위적이지 않은 자연스러운 동안 효과를 원하시는 분께 추천됩니다.</>,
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

export default function ElravieRe2oPage() {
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
          <div className="sub-tit">About ELRAVIE RE2O</div>
          <div className="tit">엘라비에 리투오란?</div>
          <p className="txt">
            엘라비에리투오는 실제 피부를 구성하는 콜라겐·엘라스틴·히알루론산 성분이 무세포동종진피(hADM) 기술로 안정화된 차세대 부스터입니다.<br/>
            피부 속 깊은 곳에서부터 탄력과 밀도를 채워, 근본적인 피부 개선을 돕습니다.
          </p>
        </div>
        <div className="img-box mgt-small" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-elravie-re2o01.png'}
            alt=""
            width={954}
            height={460}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-elravie-re2o-mob01.png'}
            alt=""
            width={335}
            height={173}
          />
        </div>
      </div>
      {/* tab text section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of ELRAVIE RE2O</div>
          <div className="tit">엘라이베 리투오의 장점</div>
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
          <div className="sub-tit">RADIESSE Treatment</div>
          <div className="tit">레디어스 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">ELRAVIE RE2O ELRAVIE RE2O</div>
            <div className="item">ELRAVIE RE2O ELRAVIE RE2O</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">ELRAVIE RE2O Treatment Process</div>
          <div className="tit">엘라비에 리투오 시술 과정</div>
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
          <div className="sub-tit">Gold J ELRAVIE RE2O Speciality</div>
          <div className="tit">
            골드제이
            <br />
            엘라비에 리투오의 특별함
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
            <div className="sub-tit">Gold J RADIESSE</div>
            <div className="tit">레디어스 이런 분들께 권장합니다</div>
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
          <button className="primary-btn big center">
            <span>비포 & 애프터 전체보기</span>
          </button>
        </div>
      </div>
      {/* review section end */}
    </>
  );
}
