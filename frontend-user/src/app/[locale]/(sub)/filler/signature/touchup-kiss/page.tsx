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
    title: '입체감 + 윤곽선의 완벽한 조화',
    txt: (
      <>
        입술 중앙의 볼륨은 자연스럽게 살리고,
        <br />
        테두리 라인은 또렷하게 정돈하여 볼륨과 윤곽의 밸런스를
        <br />
        동시에 잡아 생기 있는 인상을 만들어줍니다.
      </>
    ),
    img: '/images/sub/img-touchupkiss-card01.jpg',
  },
  {
    title: '부위별 맞춤 필러 사용으로 정밀한 결과',
    txt: (
      <>
        입술의 두께, 길이, 모양, 피부 톤 등을 고려해 정교하게 <br />
        시술합니다. 입술 중심부에는 탄성을 윤곽 라인에는 리프팅 효과를 주어 입술 전체의 입체감과
        촉감을 섬세하게 조정합니다.
      </>
    ),
    img: '/images/sub/img-touchupkiss-card02.jpg',
  },
  {
    title: '한층 더 세련된 입술 디자인',
    txt: (
      <>
        얼굴형과 이목구비 비율에 맞춰 입술 폭과 곡선 비율을
        <br /> 미세 조정함으로써, “디자인이 있는 입술”로 완성되는 것이
        <br /> 가장 큰 차별점입니다.
      </>
    ),
    img: '/images/sub/img-touchupkiss-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '입꼬리 리프트',
    subTit: 'Lip Corner Line',
    txt: <>입꼬리의 각도를 부드럽게 조정하여 자연스럽고 밝은 인상을 연출합니다.</>,
    img: '/images/sub/img-mask-lip-corner-line.png',
    pos: {
      pc: { top: '31.9rem', right: '14.3rem' },
      tablet: { top: '16.5rem', right: '8.1rem' },
    },
  },
  {
    id: '2',
    tit: '입술 중앙 볼륨',
    subTit: 'Central Lip Zone',
    txt: <>입술의 중심부 볼륨을 채워 입체적이고 생기 있는 입술을 완성합니다.</>,
    img: '/images/sub/img-mask-central-lip-zone.png',
    pos: {
      pc: { top: '31.5rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '15.5rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '3',
    tit: '입술 테두리 라인',
    subTit: 'Jawline',
    txt: <>입술 가장자리 라인을 정리하여 또렷하고 깨끗한 윤곽선을 형성합니다.</>,
    img: '/images/sub/img-mask-jawline.png',
    pos: {
      pc: { top: '34.1rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { top: '17rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
];

// cert section data
const certData = [
  {
    bgImage: '/images/sub/img-cert-touchup-kiss.jpg',
    tit: '터치업키스',
    txt: (
      <>
        단순 볼륨을 넘어, 입술 중앙 볼륨과 섬세한 라인 디테일까지 놓치지 않습니다. 골드제이의
        독자적인 노하우가 집약된 이중 설계 시술로, 얼굴 전체와 조화로운 가장 이상적인 입술 모양을
        완성하세요.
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
    txt: <>입술 두께, 라인, 입꼬리 위치를 진단해 개인 맞춤 디자인을 설계합니다.</>,
    tab: '입술 구조 및 비율 진단',
  },
  {
    num: '2',
    txt: <>리도카인이 포함된 레스틸렌 필러를 사용해 통증을 최소화합니다.</>,
    tab: '국소 마취 후 필러 주입',
  },
  {
    num: '3',
    txt: (
      <>
        중앙에는 레스틸렌 키스를, 윤곽에는 레스틸렌 비탈을 사용해 부위별 최적의 결과를 구현합니다.
      </>
    ),
    tab: '부위별 필러 레이어링',
  },
  {
    num: '4',
    txt: <>필러가 균일하게 퍼지도록 정돈 후 쿨링으로 마무리합니다.</>,
    tab: '입술 라인 정리 및 형태 보정',
  },
];

// accordion section data
const accordionData = {
  titleKo: '터치업 키스 필러 레이어링',
  // 영문일때 subTitEn, 한글일 때 subTitKo
  subTitEn: 'Layered Touch-Up Kiss Filler',
  // tab 있을 때 start
  tabs: ['레스틸렌 키스', '레스틸렌 비탈'],
  images: ['/images/sub/img-acco-touchup-kiss01.png', '/images/sub/img-acco-touchup-kiss02.png'],
  // tab 있을 때 end
  tabList: [
    {
      items: [
        {
          num: '1.',
          title: '입술 전용으로 개발된 필러, 미국 FDA 및 국내 식약처 허가 완료',
          txt: (
            <>
              입술의 움직임과 피부 두께에 맞춰 설계되어, 자연스럽고 볼륨감 있는 입술을 연출합니다.
            </>
          ),
        },
        {
          num: '2.',
          title: '피부조직과의 결합력이 뛰어나 입술 탄력과 윤곽선 개선',
          txt: (
            <>히알루론산 입자가 조직과 부드럽게 결합해 입술의 탄력과 라인을 또렷하게 정돈합니다.</>
          ),
        },
        {
          num: '3.',
          title: '둥근 캐뉼라 사용으로 조직 손상 최소화',
          txt: (
            <>
              예민한 입술 부위에도 멍과 통증을 최소화하여 시술 후 회복이 빠르고 자연스러운 결과를
              유지합니다.
            </>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '입술 라인 및 결 개선에 특화된 필러, FDA 및 국내 식약처 허가 완료',
          txt: (
            <>
              입술의 미세한 주름과 건조함을 개선하고, 자연스러운 윤기와 매끄러운 립 라인을
              완성합니다.
            </>
          ),
        },
        {
          num: '2.',
          title: '히알루론산 기반으로 수분감과 탄력 동시 개선',
          txt: (
            <>
              피부 친화적인 히알루론산 성분이 입술 표면에 수분을 채워 촉촉하고 건강한 입술 결로
              정돈합니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '라인 보정에 최적화된 저점도 필러 제형',
          txt: (
            <>
              입술 테두리와 입꼬리를 부드럽게 채워 과하지 않은 윤곽선과 자연스러운 입체감을
              유지합니다.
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
    img: '/images/sub/img-hand-touchup-kiss01.jpg',
    tit: '가로확장 입술필러의 업그레이드 버전',
    txt: (
      <>
        입꼬리, 윗입술 산, 입술 폭 등 개인별 입술 구조를 정밀하게 분석하여 볼륨과 윤곽의 균형을
        맞추는 디자인 설계를 진행합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-touchup-kiss02.jpg',
    tit: '부위별 필러 레이어링',
    txt: (
      <>
        레스틸렌 키스 · 비탈 필러를 부위별로 정교하게 나누어 사용해 입술 중앙 볼륨부터 테두리
        윤곽까지 입체적이고 매끄러운 라인을 완성합니다
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-touchup-kiss03.jpg',
    tit: '미세 주입으로 자연스러운 질감 표현',
    txt: (
      <>
        필러 주입량과 깊이를 세밀하게 조절해 움직일 때에도 자연스럽고 부드러운 입술 표면 질감을
        구현합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-touchup-kiss04.jpg',
    tit: '공식 갈더마 레스틸렌 키닥터 시술',
    txt: <>레스틸렌 공식 멤버 의료진이 직접 시술하여 안전성과 디자인 완성도를 동시에 보장합니다.</>,
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '입술의 볼륨은 있지만 윤곽이 흐릿한 분',
    txt: <>입술 테두리와 입꼬리를 정돈해 선명한 라인을 원하는 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '입술이 얇거나 평면적으로 보이는 분',
    txt: <>입체적인 볼륨감과 부드러운 윤곽을 동시에 원하는 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '수술 없이 자연스러운 입술 변화를 원하시는 분',
    txt: <>짧은 시술과 회복으로 인상 변화를 원하는 분께 알맞습니다.</>,
  },
  {
    num: '4',
    tit: '입꼬리 라인이 내려가거나 웃는 인상이 부족한 분',
    txt: <>입꼬리를 살짝 들어 올려 부드럽고 환한 인상을 원하는 분께 추천됩니다.</>,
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

export default function TouchUpKissPage() {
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
          <div className="sub-tit">About Touchup Kiss</div>
          <div className="tit">터치업 키스란?</div>
          <p className="txt">
            입술은 '입체감'과 '라인'의 조화가 중요합니다. <br />
            골드제이의 기존 가로확장 입술필러는 자연스러운 볼륨감을 살리는 데 초점을 맞춘 시술이며
            <br />
            여기에 입술 라인을 더 정리하고 싶은 분들을 위해 새로운 솔루션인 Touchup Kiss 프로그램을
            선보이게 되었습니다. <br />
            골드제이 Touchup Kiss는 입술 중앙의 볼륨을 살리면서, 입술선(Line)을 정교하게 다듬는 이중
            설계 시술로 입체감과 라인을 동시에 개선합니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-touchup-kiss01.png'}
            alt=""
            width={1440}
            height={500}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-touchup-kiss01.png'}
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
          <div className="sub-tit">Advantages of Touchup Kiss</div>
          <div className="tit">터치업 키스의 장점</div>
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
          <div className="sub-tit">The Authority in Lip Filler</div>
          <div className="tit">입술 디자인의 기준을 만듭니다.</div>
          <div className="txt">
            레스틸렌 공식 LMT가 직접 연구 · 시술하는 ‘터치업 키스’
            <br className="only-pc" />
            입술 시술은 단순한 볼륨 주입이 아니라, 움직임 · 탄성 · 윤곽을 모두 고려한 정교한 디자인
            시술입니다.
            <br className="only-pc" />
            골드제이는 갈더마(Galderma) 레스틸렌 공식 LMT(Local Mentor Trainer)로 활동 중인 전문의가
            직접 프로토콜을 연구 · 개발하며,
            <br className="only-pc" />
            안전하고 자연스러운 입체 입술 디자인을 구현하는 ‘터치업키스 프로그램’을 운영합니다.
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
          <div className="sub-tit">Touchup Kiss Treatment</div>
          <div className="tit">터치업 키스 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
          <div className="kiss-txt-wrap">
            <p className="txt">입체감 있는 입술,</p>
            <p className="txt">디테일로 완성되다.</p>
          </div>
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Touchup Kiss Touchup Kiss</div>
            <div className="item">Touchup Kiss Touchup Kiss</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* cert section start */}
      <div
        className="tit-sec cert-section"
        style={{ background: `url(${certData[0]!.bgImage}) no-repeat 0 / cover` }}
      >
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
            <p className="txt">
              본 명칭은 골드제이의원의 등록상표로, 지적재산권의 보호를 받습니다.
              <br className="only-pc" />
              무단 도용 복제 사용 시 상표법 및 부정경쟁방지법에 따라 민형사상 법적 책임이
              부과됩니다. 골드제이의원은 지적재산권 보호를 위해 모든 법적 조치를 취할 것입니다.
            </p>
          </div>
        </div>
      </div>
      {/* cert section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Touchup Kiss Treatment Process</div>
          <div className="tit">터치업 키스 시술 과정</div>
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
          <div className="sub-tit">Gold J Touchup Kiss Speciality</div>
          <div className="tit">
            골드제이
            <br />
            터치업키스의 특별함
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
            <div className="sub-tit">Gold J Touchup Kiss</div>
            <div className="tit">터치업 키스 이런 분들께 권장합니다.</div>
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
                    터치업키스에 브라이트아이즈를 더하면 눈가의 밝기까지 개선되어 얼굴의 균형과
                    인상이 한층 더 자연스럽게 정돈됩니다.
                  </p>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide className="balance-list">
              <Link href="/ko/filler/signature/custom-forehead">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-custom-forehead-filler.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">커스텀 이마 필러</div>
                  <p className="txt">
                    터치업키스에 커스텀 이마 필러를 더한 조합은 입술 중앙의 입체감과 이마 볼륨을
                    동시에 보완해 상·하안면의 비율과 윤곽이 더 부드럽게 맞춰지는 시너지를 줍니다.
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
