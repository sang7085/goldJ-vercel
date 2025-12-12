'use client';

// component
import SubCardSection from '@/components/sub/SubCardSection/page';
import HandsSwiper from '@/components/sub/HandsSwiper/page';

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
    title: '겉 피부와 숨겨진 염증 환경까지 과학적 분석',
    txt: (
      <>
        마크뷰 촬영을 통해 염증 정도, 피지량, 장벽 상태를<br />
        정확히 파악하여 치료 계획을 수립합니다.
      </>
    ),
    img: '/images/sub/img-acne-scars-card01.jpg',
  },
  {
    title: '재발의 원인, 피지선 파괴 및 염증 제거',
    txt: (
      <>
        과활성화된 피지선을 선택적으로 파괴하고 <br/>
        현재의 염증과 붉은기를 효과적으로 소멸시킵니다.
      </>
    ), 
    img: '/images/sub/img-acne-scars-card02.jpg',
  },
  {
    title: '피부 장벽 회복으로 외부 자극 방어력 강화',
    txt: (
      <>
        치료 후 민감해진 피부를 빠르게 회복시키고 <br/>
        건강한 피부 환경을 만듭니다.
      </>
    ),
    img: '/images/sub/img-acne-scars-card03.jpg',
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

const equipData = [
  {
    btn: '클라리티 II',
    img: '/images/sub/img-color-eqip01.png',
    desc: (
      <>
        롱펄스 알렉산드라이트와 롱펄스 ND-YAG 2가지 파장을 모두 이용해 개별 피부 상태에 맞춰 다양한
        용도로 치료
      </>
    ),
  },
  {
    btn: 'VRM IV',
    img: '/images/sub/img-color-eqip02.png',
    desc: <>532파장과 1064파장 2가지 레이저로 개별 피부 상태에 맞춰 다양한 색소 질환 치료</>,
  },
  {
    btn: '포텐자',
    img: '/images/sub/img-color-eqip03.png',
    desc: (
      <>
        다양한 팁 깊이를 조절하여 바늘로 1번, 고주파로 2번 피부를 재생시키고 활성성 기미를 호전시킴
      </>
    ),
  },
  {
    btn: 'LDM',
    img: '/images/sub/img-color-eqip04.png',
    desc: <>물방울 리프팅 장비로 1, 3, 10MHz의 파장으로 피부를 재생시키고 약물을 안전하게 흡수</>,
  },
  {
    btn: '아스트로폼 페이셜',
    img: '/images/sub/img-color-eqip05.png',
    desc: (
      <>
        더 진화된 산소 돔 마스크로 집중영양을 공급하고 피부를 더 맑게 관리해주는 아스트로폼 꾸준한
        토닝
      </>
    ),
  },
  {
    btn: '더마에스 울트라',
    img: '/images/sub/img-color-eqip06.png',
    desc: <>피부 상태에 맞춰 소노, 크라이오, 비타민, 이온자임 등 다양한 치료 가능</>,
  },
  {
    btn: '라라필',
    img: '/images/sub/img-color-eqip07.png',
    desc: (
      <>
        로레알 社에서 개발한 중성의 LHA 성분을 메디컬화 시킨 제품으로 LHA 성분에 알칼리를 결합한
        더블 솔루션
      </>
    ),
  },
  {
    btn: 'DMS 앰플',
    img: '/images/sub/img-color-eqip08.png',
    desc: <>명품 DMS 앰플로 커스텀 앰플 관리</>,
  },
  {
    btn: 'CO2 레이저',
    img: '/images/sub/img-color-eqip09.png',
    desc: <>검버섯, 점, 사마귀, 비립종 등 제거</>,
  },
  {
    btn: '엑소힐러 엑소좀',
    img: '/images/sub/img-color-eqip10.png',
    desc: (
      <>
        엑소좀은 줄기세포에서 유래한 세포 간 신호 전달 물질로, 피부 재생, 항염, 탄력 증진, 트러블
        개선 등의 효과를 냅니다.
      </>
    ),
  },
  {
    btn: '스킨바이브',
    img: '/images/sub/img-color-eqip11.png',
    desc: (
      <>
        스킨바이브 히알루론산(HA)을 주입하여 피부 속부터 수분감을 채우고, 미세 주름 및 피부결 개선에
        도움을 줍니다.
      </>
    ),
  },
  {
    btn: '바이리즌',
    img: '/images/sub/img-color-eqip12.png',
    desc: <>고함량 히알루론산 성분을 이용한 스킨부스터로 피부 속부터 보습과 탄력을 개선합니다.</>,
  },
  {
    btn: '쥬베룩',
    img: '/images/sub/img-color-eqip13.png',
    desc: (
      <>
        쥬베룩은 자가 조직 재생 콜라겐 부스터로 피부에 주입하면 콜라겐 생성을 촉진하여 피부 탄력,
        잔주름, 모공, 흉터 등을 개선
      </>
    ),
  },
  {
    btn: '리쥬란',
    img: '/images/sub/img-color-eqip14.png',
    desc: (
      <>
        피부 세포 재생을 촉진하고 콜라겐 생성을 늘려 피부 탄력, 보습, 안색 개선 등에 도움을 줍니다.
      </>
    ),
  },
  {
    btn: '리쥬란 HB플러스',
    img: '/images/sub/img-color-eqip15.png',
    desc: (
      <>
        기존 리쥬란 힐러에 히알루론산과 리도카인 성분을 추가하여 통증을 줄이고 보습 효과를
        강화했습니다.
      </>
    ),
  },
  {
    btn: '리투오',
    img: '/images/sub/img-color-eqip16.png',
    desc: (
      <>
        피부의 주요 구성 성분인 콜라겐, 엘라스틴, 성장인자 등을 공급하여 피부 탄력 개선, 주름 완화,
        모공 축소, 보습 증진 등 피부 노화 징후를 근본적으로 개선합니다.
      </>
    ),
  },
  {
    btn: '네오빔',
    img: '/images/sub/img-color-eqip17.png',
    desc: <>노세범 레이저로 피지분비 감소효과</>,
  },
  {
    btn: '골드 PPT',
    img: '/images/sub/img-color-eqip18.png',
    desc: <>부작용은 적고 효과는 큰 골드 나노 입자를 침투시켜 레이저를 이용해 피지선을 억제</>,
  },
  {
    btn: '미라젯',
    img: '/images/sub/img-color-eqip19.png',
    desc: (
      <>
        진피층에서 마이크로-홀에 의한 섬유아세포 자극으로 콜라겐 재생효과와 함께 피부 재생 능력을
        끌어올려 흉터/튼살을 치료
      </>
    ),
  },
  {
    btn: '연어주사',
    img: '/images/sub/img-color-eqip20.png',
    desc: <>연어로부터 추출한 PDRN으로 새살이 솔솔</>,
  },
];

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-custom-skin-clinic01.jpg',
    tit: '0.1mm 단위, 색소 깊이 정밀 진단',
    txt: (
      <>
        육안 진단을 넘어 첨단 장비를 통해 색소의 위치(표피/진피/복합)와 밀도를 정밀하게 분석하여
        재발 없는 치료의 근거를 마련합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-custom-skin-clinic02.jpg',
    tit: '색소 깊이별, 복합 레이저 커스텀 치료',
    txt: (
      <>
        진단 결과에 따라 다양한 레이저를 표피/진피/복합형에 맞게 조합하여 난치성 색소까지 뿌리부터
        정확하게 타겟하여 제거합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-custom-skin-clinic03.jpg',
    tit: '재발을 막는 진피 환경 강화 케어',
    txt: (
      <>
        색소 재발의 근본 원인인 진피층의 환경을 개선하고 멜라닌 생성을 억제하는 명품 DMS 앰플 및
        맞춤 기기 관리를 병행합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-custom-skin-clinic04.jpg',
    tit: '숙련도 차이, 섬세함으로 완성되는 결과',
    txt: (
      <>
        수많은 임상 경험을 가진 숙련된 의료진이 시술 강도와 파장을 개인의 피부 반응에 맞춰 조절하여,
        높은 완성도와 안전성을 약속합니다.
      </>
    ),
  },
];

const colorTabs = [
  {
    btn: '표피형',
    img: '/images/sub/img-color-tab01.png',
    bg: '/images/sub/img-color-bg1.png',
    info: (
      <>'피부의 가장 바깥층(표피)에 멜라닌 색소가 침착되어 발생하며 비교적 치료가 용이합니다.'</>
    ),
    items: [
      { title: '점', txt: '표피와 진피 경계 부위에 멜라닌 세포가 모여 증식한 것' },
      { title: '검버섯', txt: '나이가 들며 생기는 갈색 또는 검은색의 반점' },
      { title: '주근깨', txt: '표피에 멜라닌 색소가 증가하여 발생하는 작은 갈색 반점' },
    ],
  },

  {
    btn: '진피형',
    img: '/images/sub/img-color-tab01.png',
    bg: '/images/sub/img-color-bg2.png',
    info: <>'진피층 깊은 곳에 색소가 위치하여 치료 기간이 더 길고 난이도가 증가할 수 있습니다.'</>,
    items: [
      {
        title: '오타모반',
        txt: '주로 한쪽 얼굴의 눈 주변과 이마에 푸르스름하거나 흑갈색으로 나타나는 선천성 색소 질환',
      },
      {
        title: 'A-B-N-O-M',
        txt: '오타모반과 비슷하지만 후천적으로 양쪽 광대, 이마 등에 발생하는 진한 갈색 반점',
      },
    ],
  },

  {
    btn: '복합형',
    img: '/images/sub/img-color-tab01.png',
    bg: '/images/sub/img-color-bg3.png',
    info: (
      <>
        '피부의 가장 바깥층인 표피와 깊은 층인 진피 모두에 멜라닌 색소가 걸쳐 있어 발생하는
        질환입니다. 색소의 깊이와 분포가 불규칙하여 가장 까다로운 치료가 필요합니다.'
      </>
    ),
    items: [
      {
        title: '기미',
        txt: '얼굴의 양쪽 광대, 이마 등에 넓게 퍼지는 불규칙한 갈색 색소. 표피와 진피에 색소가 혼재된 경우가 많아 치료가 까다로움',
      },
      {
        title: '염증 후 색소 침착',
        txt: '여드름, 상처, 피부염 등의 염증 반응 후 그 자리에 멜라닌 색소가 남은 경우',
      },
    ],
  },
];

export default function AcneScarsPage() {
  const isDevice = useDevice();
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<any>(null);
  const btnWrapRef = useRef<HTMLDivElement | null>(null);

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = document.querySelector('.skin-pin-section') as HTMLElement | null;
    if (!section) return;

    const bgList = gsap.utils.toArray('.skin-pin-section .bg') as HTMLElement[];
    const itemList = gsap.utils.toArray('.skin-pin-section .item-list') as HTMLElement[];

    ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const total = bgList.length;
        const index = Math.min(total - 1, Math.floor(progress * total));

        bgList.forEach((bg, i) => {
          bg.style.opacity = i === index ? '1' : '0';
        });

        itemList.forEach((item, i) => {
          if (i === index) item.classList.add('active');
          else item.classList.remove('active');
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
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

  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const circleClassMap = [
      'small opa-half',
      'middle opa',
      'small opa-half',
      'large opa',
      'middle opa',
      'large opa',
      'small opa-half',
      'middle opa',
      'small opa-half',
    ];

    const txtClassMap = [
      'opa-2 active', // 검버섯
      'opa active', // 기미
      'opa active', // 주근깨
      'opa active', // 잡티
      'opa-2 active', // 점
      'opa-2 active', // 색소침착
    ];

    const circles = document.querySelectorAll<HTMLDivElement>('.bubble.circle');
    const texts = document.querySelectorAll<HTMLDivElement>('.bubble.txt');

    ScrollTrigger.create({
      trigger: '.bubble-section',
      start: 'top top',
      once: true,
      onEnter: () => {
        //circle
        circles.forEach((el, index) => {
          const cls = circleClassMap[index]?.split(' ');
          if (!cls) return;

          setTimeout(() => {
            el.classList.add(...cls);
          }, index * 200);
        });
        //txt
        texts.forEach((el, index) => {
          const cls = txtClassMap[index]?.split(' ');
          if (!cls) return;

          setTimeout(() => {
            el.classList.add(...cls);
          }, index * 150);
        });
      },
    });
  }, []);

  return (
    <>
      {/* sub hero section start */}
      <div className={`tit-sec sub-hero-section`}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit small-ko">여드름의 근원 : 피지선 활성화</div>
          <div className="tit">여드름, 왜 계속 재발할까요?</div>
          <p className="txt">
            겉으로 보이는 염증만 치료하면 피지선은 그대로 남아있어 언제든 재발의 씨앗이 됩니다. <br />
            근본적인 치료는 염증 제거와 동시에 과활성화된 피지선을 타겟하고, 피부 장벽을 강화해야만 가능합니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-acne-scars01.png'}
            alt=""
            width={942}
            height={520}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-scan-ulthera01-mob.png'}
            alt=""
            width={332}
            height={183}
          />
        </div>
      </div>
      {/* sub here section end */}
      {/* skin mark view section start */}
      <div className="skin-mark-vu">
        <div className="content">
          <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="sub-tit">재발 방지 치료의 시작은 ‘정확한 진단’</div>
              <div className="tit">마크뷰(Mark-Vu) 촬영 시스템</div>
              <div className="info-txt">
                <p className="txt">
                  육안 진단의 한계를 넘어 마크뷰 정밀 피부 진단 시스템을 
                  활용하여 고객의 피부 속 환경을 과학적으로 분석합니다.
                  이 데이터를 바탕으로 염증 상태에 최적화된 레이저 강도와 
                  시술 부위를 결정하여 치료의 정확도를 높입니다.
                </p>
              </div>
            </div>
            <div className="img-box">
              <Image src={'/images/sub/img-mark-vu-process2.png'} alt="" width={588} height={212} />
            </div>
          </div>
          <div className="right-box" data-aos="fade-up">
            <div className="img-box">
              <Image src={'/images/sub/img-mark-vu.png'} alt="" width={710} height={408} />
            </div>
          </div>
        </div>
      </div>
      {/* skin mark view section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="tit">골드제이 여드름 재발 방지 3단계 치료</div>
          <p className="txt mg-small">골드제이는 염증 진압, 피지선 타겟, 장벽 강화의 체계적인 3단계 프로토콜을 통해 재발률을 낮춥니다.</p>
        </div>
        <div className={`card-wrap col-${cards.length}`} data-aos="fade-up">
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
      {/* card section end */}
      {/* color tab section start */}
      <div className="color-tab-section tit-sec con-1440">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="tit">심층적 원인 분석 & 골드제이 커스텀 색소 치료</div>
          <p className="txt-box">
            <span>
              모든 색소는 같지 않습니다. 색소의 위치와 동반된 혈관 문제를 정확히 알아야 올바른
              치료가 가능합니다.
            </span>
          </p>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="left-box">
            <div className="tab-img-box">
              {colorTabs.map((tab, i) => (
                <div key={i} className={`img-box ${activeIndex === i ? 'active' : ''}`}>
                  <Image src={tab.img} alt="" width={250} height={300} />
                </div>
              ))}
            </div>
            <div className="tab-btn-wrap">
              {colorTabs.map((tab, i) => (
                <button
                  key={i}
                  className={`tab-btn ${activeIndex === i ? 'active' : ''}`}
                  onClick={() => setActiveIndex(i)}
                >
                  {tab.btn}
                </button>
              ))}
            </div>
            <div className="info-txt-wrap">
              {colorTabs.map((tab, i) => (
                <div key={i} className={`info-txt ${activeIndex === i ? 'active' : ''}`}>
                  <p className="txt">{tab.info}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="right-box">
            <div className="bg-wrap">
              {colorTabs.map((tab, i) => (
                <div className={`bg ${activeIndex === i ? 'active' : ''}`} key={i}>
                  <Image src={tab.bg} alt="" width={435} height={620} />
                </div>
              ))}
            </div>
            <div className="tab-arrow-wrap">
              {colorTabs.map((tab, i) => (
                <div key={i} className={`item-list ${activeIndex === i ? 'active' : ''}`}>
                  {tab.items.map((item, j) => (
                    <div className="tab-arrow" key={j}>
                      <div className="arrow">
                        <div className="circle"></div>
                        <div className="line"></div>
                      </div>
                      <div className="info-txt">
                        <div className="tit">{item.title}</div>
                        <p className="txt">{item.txt}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="hide-box">
              <div className="item-wrap">
                {colorTabs.map((tab, i) => (
                  <div key={i} className={`item-list ${activeIndex === i ? 'active' : ''}`}>
                    {tab.items.map((item, j) => (
                      <div className={`item`} key={j}>
                        <dl>
                          <dt>{item.title}</dt>
                          <dd>{item.txt}</dd>
                        </dl>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* color tab section end */}
      {/* color process section start */}
      <div className="color-process-section">
        <div className="content">
          <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="tit">
                <span>획일적인 치료는 NO!</span>
                <br />
                색소의 깊이까지 진단하고
                <br /> 뿌리부터 지웁니다.
              </div>
              <p className="txt">
                골드제이는 표피, 진피, 복합형 색소병변 모두를 타겟하는 복합 솔루션으로 난치성
                색소까지 빠르고 정확하게 제거합니다.
              </p>
            </div>
          </div>
          <div className="right-box" data-aos="fade-up">
            <div className="img-box">
              <Image src={'/images/sub/img-color-process01.png'} alt="" width={344} height={344} />
            </div>
            <div className="txt">
              {' '}
              After
              <br />
              some time
            </div>
            <div className="img-box">
              <Image src={'/images/sub/img-color-process02.png'} alt="" width={344} height={344} />
            </div>
          </div>
        </div>
      </div>
      {/* color process section end */}
      {/* color eqip section start */}
      <div className="color-eqip-section">
        <div className="content">
          <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="tit">
                골드제이의 다각적인 멀티 장비 시스템
                <br />단 하나의 레이저로는 충분하지 않습니다.
              </div>
              <div className="txt-box">
                <span>
                  색소의 '층'과 '원인'에 맞춰 여러 파장대의 레이저와 관리 장비를 갖추고 있습니다.
                </span>
              </div>
            </div>
            <div
              className="swiper-btn-wrap"
              ref={btnWrapRef}
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
            >
              {equipData.map((item, idx) => (
                <button
                  key={idx}
                  className={`btn ${activeIndex === idx ? 'active' : ''}`}
                  onClick={() => {
                    swiperRef.current?.slideTo(idx);
                    setActiveIndex(idx);
                  }}
                >
                  {item.btn}
                </button>
              ))}
            </div>
          </div>
          <div className="right-box" data-aos="fade-up">
            <Swiper
              className="color-eqip-swiper"
              slidesPerView={'auto'}
              centeredSlides={true}
              modules={[Navigation]}
              navigation={{
                nextEl: '.next',
                prevEl: '.prev',
              }}
              loop={isDevice !== 'pc'}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.realIndex);
              }}
            >
              {equipData.map((item, idx) => (
                <SwiperSlide key={idx}>
                  <div className="img-box">
                    <Image src={item.img} alt={item.btn} width={400} height={310} />
                  </div>
                  <div className="info-box">
                    <div className="tit">{item.btn}</div>
                    <p className="txt">{item.desc}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="btn-wrap">
              <button className="prev"></button>
              <button className="next"></button>
            </div>
          </div>
        </div>
      </div>
      {/* color eqip section end */}
      {/* hands section start */}
      <div className="tit-sec hands-section" ref={handsSec}>
        <div className="tit-wrap small" data-aos="fade-up">
          <div className="sub-tit">Gold J Pigmentation Treatment Speciality</div>
          <div className="tit">
            골드제이 <br />
            커스텀 색소 치료의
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
