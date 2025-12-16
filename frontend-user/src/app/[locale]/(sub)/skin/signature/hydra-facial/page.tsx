'use client';

// component
import SubCardSection from '@/components/sub/SubCardSection/page';
import HandsSwiper from '@/components/sub/HandsSwiper/page';
import SynergySwiper from '@/components/sub/SynergySwiper/page';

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

const skinTabs = [
  {
    btnImgOn: '/images/sub/img-hydra-tab-on01.png',
    btnImgOff: '/images/sub/img-hydra-tab-off01.png',
    info: {
      tit: '1단계 클렌징 + 필링',
      txt: (
        <>
          자극받은 피부와 환경 스트레스 요인에
          <br />
          정기적으로 노출되는 피부 치료
        </>
      ),
    },
    video: "/videos/sub-hydra-video01.mp4"
  },
  {
    btnImgOn: '/images/sub/img-hydra-tab-on02.png',
    btnImgOff: '/images/sub/img-hydra-tab-off02.png',
    info: {
      tit: '2단계 노폐물 추출 + 수분 공급',
      txt: (
        <>
          히알루론산 함유로<br/> 건조하고 칙칙한 피부 케어
        </>
      ),
    },
    video: "/videos/sub-hydra-video02.mp4"
  },
  {
    btnImgOn: '/images/sub/img-hydra-tab-on03.png',
    btnImgOff: '/images/sub/img-hydra-tab-off03.png',
    info: {
      tit: ' 3단계 침투 + 보호',
      txt: (
        <>
          금, 실크 아미노산, 로즈힙 오일 함유로<br/> 노화의 초기 징후 예방
        </>
      ),
    },
    video: "/videos/sub-hydra-video03.mp4"
  },
];

// card section data
const cards = [
  {
    title: '민감성 피부도 안심! 피부 타입 맞춤 솔루션',
    txt: (
      <>
        모든 피부 타입에 안전하며 잔주름, 색소침착, 지성피부 등 <br />
        구체적인 고민에 맞춘 맞춤형 시술을 제공합니다.
      </>
    ),
    img: '/images/sub/img-hydra-facial-card01.jpg',
  },
  {
    title: '단 30분, 일상 복귀 걱정 없는 빠른 효과',
    txt: (
      <>
        회복 기간이 필요 없어(No Downtime) 시술 직후 <br />
        붉어짐 없이 일상 복귀 가능하며 피부 톤, 결, 수분감이 <br />
        즉각적으로 개선됩니다.
      </>
    ),
    img: '/images/sub/img-hydra-facial-card02.jpg',
  },
  {
    title: '광채와 보습을 동시에, 피부 건강의 근본부터 개선',
    txt: (
      <>
        노폐물을 비운 후 히알루론산, 항산화 성분 등 <br />
        필수 영양을 집중 공급하여 오랫동안 지속되는 <br />
        건강한 광채 피부를 완성합니다.
      </>
    ),
    img: '/images/sub/img-hydra-facial-card03.jpg',
  },
];

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-hydra-facial01.jpg',
    tit: '볼텍스 팁',
    txt: (
      <>
        독자적인 디자인의 나선형 팁으로 피부 자극을 최소화하면서도 딥 클렌징 효과를 극대화합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-hydra-facial02.jpg',
    tit: '볼텍스 테크놀로지',
    txt: (
      <>
        피부 속 깊은 노폐물과 피지를 통증없이 부드럽고 깨끗하게 제거합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-hydra-facial03.jpg',
    tit: '세럼 동시 주입',
    txt: (
      <>
        노폐물을 제거하는 동시에 피부에 유익한 세럼과 수분을 
        피부 깊숙이 침투시킵니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-hydra-facial04.jpg',
    tit: '비침습적이고 통증 없는 시술',
    txt: (
      <>
        레이저나 주삿바늘을 사용하지 않고, 오직 특허받은 볼텍스 기술만으로 시술이 진행됩니다.
      </>
    ),
  },
];

// synergey section data
const synergyData = [
  {
    url: "/ko/lifting/standard/titanium",
    img: '/images/sub/img-synergy-titanium.jpg',
    tit: '광채 티타늄 리프팅드',
    txt: <>피부 고민별 맞춤시술로 통증없이 다운타임없이 즉각적인 효과</>,
  },
  {
    url: "/ko/lifting/signature/scan-ulthera",
    img: '/images/sub/img-synergy-ulthera.jpg',
    tit: '광채 수면 울쎄라 리프팅',
    txt: <>처진 지방은 태우고 콜라겐을 생성하여 무너진 얼굴라인 개선</>,
  },
  {
    url: "/ko/lifting/standard/revinas",
    img: '/images/sub/img-synergy-revinas.jpg',
    tit: '광채 레비나스 리프팅',
    txt: <>리프팅에 적합한 충격파강도를 사용하여 진피층의 콜라겐 생성을 도와 근막 리프팅 효과</>,
  },
  {
    url: "/ko/skin/standard/custom-skinbooster",
    img: '/images/sub/img-synergy-boosting-care.jpg',
    tit: '프리미엄 광채 부스팅케어',
    txt: <>개개인 피부 고민에 맞춰 디테일하고 안전하게 피부 볼륨을 채우는 효과</>,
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

export default function HydraFacialPage() {
  const isDevice = useDevice();
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);
  const [activeTab, setActiveTab] = useState(0);

  // tab section 관련 Ref
  const videoRefs = useRef<HTMLVideoElement[]>([]);
  const autoTabRef = useRef<NodeJS.Timeout | null>(null);

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // pin section
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = document.querySelector('.skin-pin-section') as HTMLElement | null;
    if (!section) return;

    const bgList = gsap.utils.toArray('.skin-pin-section .bg') as HTMLElement[];
    const itemList = gsap.utils.toArray('.skin-pin-section .item-list') as HTMLElement[];

    const st = ScrollTrigger.create({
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
      st.kill();
    };
  }, []);

  // tab video
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
  
      if (i === activeTab) {
        video.currentTime = 0;
        video.play();
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [activeTab]);


  // tab active 시간초
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  
    const st = ScrollTrigger.create({
      trigger: ".skin-tab-section",
      start: "top center",
      onEnter: () => {
        if (!autoTabRef.current) {
          autoTabRef.current = setInterval(() => {
            setActiveTab((prev) => (prev + 1) % skinTabs.length);
          }, 3000);
        }
      },
    });
  
    return () => {
      st.kill();
      if (autoTabRef.current) {
        clearInterval(autoTabRef.current);
        autoTabRef.current = null;
      }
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
      {/* skin intro start */}
      <div className="con-1440 tit-sec skin-intro-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">내게 가장 중요한 순간에</div>
          <div className="tit">
            수분·영양·광채를 동시에 : <span>Hydra Facial</span>
          </div>
          <p className="txt">
            과거에는 피부를 타고난다고 생각했지만, 이제는 관리에 따라 누구나 광채 피부를 가질 수
            있습니다.
            <br />
            하이드라페이셜은 30분 내외의 짧은 시간 안에 피부에 광채 효과를 주는 빠르고 효과적인 피부
            관리 시술입니다.
          </p>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="img-box">
            <Image
              src={'/images/sub/img-sub-intro-hydra-facial.jpg'}
              alt=""
              width={1440}
              height={600}
            />
          </div>
        </div>
      </div>
      {/* skin intro end */}
      {/* oxy tab section start */}
      <div className="skin-tab-section con-1440 type-video">
        <div className="left-box">
          <div className="tit-wrap">
            <div className="sub-tit">30분 만에 내 피부의 광채를 되찾다</div>
            <div className="tit">하이드라페이셜 <br/>시그니처 시술 단계</div>
          </div>

          {/* tab buttons */}
          <div className="tab-btn-wrap">
            {skinTabs.map((tab, i) => (
              <button
                key={i}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(i);
              
                  // 탭1번이라도 누르면 자동재생 멈추게
                  if (autoTabRef.current) {
                    clearInterval(autoTabRef.current);
                    autoTabRef.current = null;
                  }
                }}
              >
                <div className="img-box">
                  <Image className="on" src={tab.btnImgOn} alt="" width={120} height={120} />
                  <Image className="off" src={tab.btnImgOff} alt="" width={120} height={120} />
                </div>
              </button>
            ))}
          </div>

          {/* tab infos */}
          <div className="tab-info-wrap">
            {skinTabs.map((tab, i) => (
              <div className={`tab-info ${activeTab === i ? 'active' : ''}`} key={i}>
                <div className="tit-wrap">
                  <div className="tit">{tab.info.tit}</div>
                  <p className="txt">{tab.info.txt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* tab panels */}
        <div className="right-box">
          <div className="tab-panel">
            {skinTabs.map((tab, i) => (
              <div className={`tab-list ${activeTab === i ? 'active' : ''}`} key={i}>
                <div className="video-box">
                <video src={tab.video} muted playsInline ref={(el) => {if (el) videoRefs.current[i] = el; }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* oxy tab section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="tit">즉각적인 피부 개선을 위한 하이드라페이셜 3가지 강점</div>
        </div>
        <div className={`card-wrap col-${cards.length}`} data-aos="fade-up">
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
      {/* card section end */}
      {/* skin pin section start */}
      <div className="skin-pin-section col2">
        <div className="content">
          <div className="bg-wrap">
            <div className="bg bg4 active"></div>
            <div className="bg bg5"></div>
          </div>
          <div className="item">
            <div className="item-list white active">
              <div className="tit-wrap">
                <div className="sub-tit">하이드라페이셜 공식</div>
                <div className="tit">키닥터 병원</div>
                <p className="txt">
                  골드제이의 이현주 대표원장은 하이드라페이셜 코리아에서 <br className="only-pc" />
                  전문성을 공식적으로 인정받은 공식 키닥터입니다.
                </p>
                <p className="txt">
                  누구보다 시술에 대한 깊은 이해와 풍부한 노하우를 <br className="only-pc" />
                  보유하고 있으며, 환자의 피부 타입, 고민, 상태를 고려한 <br className="only-pc" />
                  가장 최적화된 맞춤 시술을 진행합니다.
                </p>
              </div>
              <div className="num">01</div>
            </div>
            <div className="item-list">
              <div className="tit-wrap">
                <div className="sub-tit">하이드라페이셜 공식</div>
                <div className="tit">블랙 다이아몬드 센터</div>
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-sub-triple-pin-img.jpg'}
                    alt=""
                    width={200}
                    height={200}
                  />
                </div>
                <p className="txt">
                  골드제이는 하이드라페이셜 공식 파트너 병원이자 <br className="only-pc" />
                  블랙다이아몬드 센터입니다. 모든 직원이 HFX를 <br className="only-pc" />
                  수료하며 전문성을 인정받고 있습니다.
                </p>
              </div>
              <div className="num">02</div>
            </div>
          </div>
        </div>
      </div>
      {/* skin pin section end */}
      {/* skin effect section start */}
      <div className="skin-effect-section con-1440">
        <div className="left-box aos-init aos-animate" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">HydraFacial Effect</div>
            <div className="tit">
              눈으로 확인하고 피부로 체감하는
              <br />
              하이드라페이셜 효과
            </div>
          </div>
          <div className="info-txt">
            <p className="txt">흡입된 노폐물을 ‘직접’ 눈으로 확인하세요.</p>
            <p className="txt">
              피부 깊숙이 박힌 피지, 노폐물, 각질 등을 부드럽게 용해하고 강력하게 흡입합니다. 시술
              직후 제거된 노폐물을 눈으로 확인할 수 있으며 즉각적인 수분 공급으로 피부의 유수분
              밸런스를 되찾아 환하고 깨끗해진 피부를 경험하게 됩니다.
            </p>
          </div>
        </div>
        <div className="right-box">
          <div className="img-box">
            <Image src={'/images/sub/img-skin-effect.jpg'} alt="" width={710} height={466} />
          </div>
        </div>
      </div>
      {/* skin effect section end */}
      {/* hands section start */}
      <div className="tit-sec hands-section" ref={handsSec}>
        <div className="tit-wrap small" data-aos="fade-up">
          <div className="sub-tit">Vortex-Fusion Technology</div>
          <div className="tit">
            하이드라페이셜 장비의 <br/>
            핵심적인 특허 기술 <br/>
            ‘볼텍스-퓨전 테크놀로지’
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
      {/* skin recommended start */}
      <div className="con-1440 tit-sec skin-recommended-section">
        <div className="left-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Gold J Hydrafacial</div>
            <div className="tit">하이드라페이셜 이런 분들께 권장합니다.</div>
          </div>
          <div className="info-txt">
            <dl className="info-list">
              <dt className="num">1</dt>
              <dd className="txt">칙칙하고 푸석푸석해 피부의 요철이 두드러지는 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">2</dt>
              <dd className="txt">메이크업이 들뜨고 피부 톤 개선을 원하는 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">3</dt>
              <dd className="txt">유수분 밸런스가 무너져 피부 장벽 강화가 시급한 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">4</dt>
              <dd className="txt">넓은 모공, 블랙헤드, 화이트헤드로 고민이신 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">5</dt>
              <dd className="txt">부드러운 피부결과 맑고 환한 피부를 원하는 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">6</dt>
              <dd className="txt">웨딩 케어, 면접 등 즉각적인 피부 개선 효과가 필요한 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">7</dt>
              <dd className="txt">강한 자극 없이 편안하게 피부 관리를 선호하는 분</dd>
            </dl>
          </div>
        </div>
        <div className="right-box" data-aos="fade-up">
          <Image
            src={'/images/sub/img-sub-triple-recomended01.jpg'}
            alt=""
            width={488}
            height={620}
          />
        </div>
      </div>
      {/* skin recommended end */}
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
          <Link href={"/ko/review"} className="primary-btn big center">
            <span>비포 & 애프터 전체보기</span>
          </Link>
        </div>
      </div>
      {/* review section end */}
    </>
  );
}
