'use client';

// component
import SubCardSection from '@/components/sub/SubCardSection/page';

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
    title: '수술 없이 자연스러운 눈가 교정',
    txt: (
      <>
        절개나 지방 재배치 없이 필러만으로 눈밑 꺼짐 · 그늘을 <br />
        개선하여 피곤했던 인상을 밝게 변화시킵니다.
      </>
    ),
    img: '/images/sub/img-bright-eyes-card01.jpg',
  },
  {
    title: '얇은 눈가 피부에 최적화된 정밀 시술',
    txt: (
      <>
        피부 두께, 혈관 위치, 지방층 구조를 고려한 섬세한 시술 <br />
        디자인으로 멍과 붓기를 최소화하고 빠른 일상 복귀를 <br />
        돕습니다.
      </>
    ),
    img: '/images/sub/img-bright-eyes-card02.jpg',
  },
  {
    title: '즉각적이고 자연스러운 밝기 개선 효과',
    txt: (
      <>
        시술 직후부터 눈가의 그늘이 옅어지고 <br />
        피부결이 정돈된 듯한 자연스러운 환함이 나타납니다.
      </>
    ),
    img: '/images/sub/img-bright-eyes-card03.jpg',
  },
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    txt: <>눈 구조, 지방층, 피부 두께를 분석해 필러 주입 부위와 깊이를 설계합니다.</>,
    tab: '맞춤 진단 및 디자인',
  },
  {
    num: '2',
    txt: <>리도카인이 포함된 레스틸렌 필러를 얇은 캐뉼라를 이용해 안전하게 주입합니다. </>,
    tab: '마취 크림 도포 및 정밀 주입',
  },
  {
    num: '3',
    txt: <>눈 밑 라인이 자연스럽게 이어지도록 손끝으로 미세하게 정돈합니다.</>,
    tab: '형태 정리 및 라인 조정',
  },
  {
    num: '4',
    txt: <>열감과 부기를 완화해 필러가 안정적으로 자리 잡도록 합니다.</>,
    tab: '쿨링 및 진정 관리',
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '다크서클로 인해 피곤해 보인다는 말을 자주 듣는 분',
    txt: <>눈 밑 그늘을 자연스럽게 완화하고 싶으신 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '눈가 꺼짐이나 잔주름이 고민인 분',
    txt: <>필러로 매끄럽고 밝은 눈가를 되찾고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '절개 없이 빠르게 인상 개선을 원하시는 분',
    txt: <>비수술 방식으로 자연스러운 변화와 짧은 회복을 원하시는 분께 알맞습니다.</>,
  },
  {
    num: '4',
    tit: '자연스럽고 밝은 눈가를 유지하고 싶은 분',
    txt: <>레스틸렌 필러의 부드러운 질감으로 환한 눈빛을 원하는 분께 추천됩니다.</>,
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
          <div className="sub-tit">About Bright Eyes</div>
          <div className="tit">브라이트 아이즈란?</div>
          <p className="txt">
            브라이트 아이즈(Bright Eyes)는 눈가 꺼짐, 눈밑 다크서클, 잔선 등을 개선하기 위해
            레스틸렌(Restylane) 필러를
            <br /> 정밀하게 주입하는 비수술 눈가 교정 프로그램입니다. 눈밑의 '꺼짐으로 인한
            그림자(음영)'를 제거하여 맑고 환한 눈매를 완성합니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-bright-eyes01.png'}
            alt=""
            width={1440}
            height={500}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-bright-eyes01.png'}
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
          <div className="sub-tit">Advantages of Bright Eyes</div>
          <div className="tit">브라이트 아이즈의 장점</div>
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
          <div className="sub-tit">The Authority in Periorbital Correction</div>
          <div className="tit">눈가 교정 프로그램의 표준을 만들다.</div>
          <p className="txt">
            눈가 부위는 피부가 얇고 혈관이 촘촘하여 단순한 필러 시술보다 훨씬 높은 정밀도와 해부학적
            이해가 필요합니다. <br className="only-pc" />
            골드제이는 갈더마(Galderma) 레스틸렌 공식 LMT(Local Mentor Trainer) 멤버이자 브라이트
            아이즈 공식 개발 센터로
            <br className="only-pc" /> 안전하고 자연스러운 눈가 개선을 위한 표준 시술법을 직접
            연구·개발하고 있습니다.
          </p>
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
      {/* currection section start */}
      <div className="tit-sec currection-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">The Core of Under-Eye Correction</div>
          <div className="tit">눈밑 교정의 핵심, 다크서클이 생기는 원인 파악</div>
          <p className="txt-bold">눈밑 지방 재배치 VS 필러: 내 다크서클은 필러만으로 충분할까?</p>
          <p className="txt">
            대부분이 해당하는 유형인 '눈밑 꺼짐'으로 인해 발생하는 다크서클은 간단한 필러시술로
            즉각적인 개선이 가능합니다.
          </p>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="img-box">
            <Image
              className="only-pc"
              src={'/images/sub/img-correction.jpg'}
              alt=""
              width={1440}
              height={600}
            />
            <Image
              className="only-mob"
              src={'/images/sub/img-correction-mob.jpg'}
              alt=""
              width={333}
              height={200}
            />
          </div>
          <div className="info-box">
            <div className="info-list left">
              <div className="tit">정맥 울혈</div>
              <p className="txt">
                정맥 울혈, 근육 비침, 또는 심한 색소침착으로 인한 다크서클은 필러만으로 완전히
                해결하기 어렵습니다.
                <br />이 경우 복합 치료가 필요할 수 있습니다.
              </p>
            </div>
            <div className="info-list right">
              <div className="tit">눈 밑 꺼짐</div>
              <p className="txt">
                눈밑 꺼짐의 정확한 깊이와 정도를 파악하여 필러를 주입하고 매끈하게 만드는 것이 경험
                많은 의료진의 핵심 역량입니다.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* currection section end */}
      {/* beneath section start */}
      <div className="tit-sec beneath-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">A Closer Look Beneath Your Eyes</div>
          <div className="tit">눈밑 꺼짐 유형별 정밀 진단 시스템</div>
          <p className="txt">
            단순히 다크서클이 아닌 고객님의 눈밑 꺼짐 형태(눈물 고랑)를 해부학적 구조에 따라
            정확하게 진단하고, <br />
            이에 맞춰 시술 깊이와 디자인을 다르게 적용합니다.
          </p>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="process-box">
            <div className="process-list">
              <div className="img-box">
                <Image src={'/images/sub/img-beneath01.jpg'} alt="" width={400} height={180} />
              </div>
              <div className="info-box">
                <div className="tit">눈밑 꺼짐 1단계</div>
                <p className="txt">
                  내안각(눈물 고랑 시작점)만
                  <br /> 살짝 꺼진 형태(몽고주름 형태)
                </p>
              </div>
            </div>
            <div className="process-list">
              <div className="img-box">
                <Image src={'/images/sub/img-beneath01.jpg'} alt="" width={400} height={180} />
              </div>
              <div className="info-box">
                <div className="tit">눈밑 꺼짐 2단계</div>
                <p className="txt">
                  동공 중앙까지 깊게 꺼져 중심부까지 <br /> 그림자가 드리워진 형태
                </p>
              </div>
            </div>
            <div className="process-list">
              <div className="img-box">
                <Image src={'/images/sub/img-beneath01.jpg'} alt="" width={400} height={180} />
              </div>
              <div className="info-box">
                <div className="tit">눈밑 꺼짐 3단계</div>
                <p className="txt">
                  외안각까지 전체적으로 꺼져 뼈 라인을 따라
                  <br /> 음영이 짙게 보이는 형태
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* beneath section end */}
      {/* expertise section start */}
      <div className="tit-sec expertise-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Unmatched Results from Vast Clinical Expertise</div>
          <div className="tit">수만 건의 임상 경험이 만드는 결과의 차이</div>
          <p className="txt">
            골드제이 의료진은 수만 건의 임상 경험을 기반으로 눈밑 지방, 다크서클, 눈가 꺼짐 등을
            복합적으로 진단하여
            <br /> 개인의 눈 구조에 맞는 맞춤형 주입 깊이와 볼륨으로 수술 없이도 환하고 생기 있는
            눈매를 완성합니다.
          </p>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="float-item">
            <div className="left-box">
              <Image src={'/images/sub/img-expertise2.jpg'} alt="" width={410} height={280} />
              <p className="txt">레스틸렌 LMT 선정 | 브라이트 아이즈 공식 자문위원</p>
            </div>
            <div className="right-box">
              <p className="txt">
                <span>G</span>alderma
              </p>
              <p className="txt">
                <span>A</span>esthetic
              </p>
              <p className="txt">
                <span>I</span>njecter
              </p>
              <p className="txt">
                <span>N</span>etwork
              </p>
            </div>
          </div>
          <div className="img-box">
            <Image src={'/images/sub/img-expertise.png'} alt="" width={500} height={600} />
          </div>
        </div>
      </div>
      {/* expertise section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Bright Eyes Treatment Process</div>
          <div className="tit">브라이트 아이즈 시술 과정</div>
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
      {/* recommend section start */}
      <div className="tit-sec recommend-section">
        <div className="content" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Gold J Bright Eyes</div>
            <div className="tit">브라이트 아이즈 이런 분들께 권장합니다.</div>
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
                  브라이트아이즈에 터치업키스를 더하면눈가의 밝기와 입술의 입체감이 조화롭게 연결되며 전체적인 인상이 한층 더 선명하고 부드럽게 완성됩니다.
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
                  브라이트아이즈에 커스텀 이마필러를 더하면 눈밑 꺼짐과 이마 볼륨을 동시에 보완해 정면·측면 모두에서 부드럽고 조화로운 라인이 살아납니다.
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
