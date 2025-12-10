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

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-touchup-kiss01.jpg',
    tit: '당겨주는 리프팅',
    txt: (
      <>
        노화로 인해 처진 얼굴의 SMAS(근막)층을 3단계로 나누어 리프팅함으로써 피부 속 깊은 곳까지
        탄력을 되살려줍니다. 단순한 겉 피부 개선이 아닌 근본적인 리프팅 효과를 기대할 수 있습니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-touchup-kiss02.jpg',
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
    img: '/images/sub/img-hand-touchup-kiss03.jpg',
    tit: '빠르고 간편한 시술',
    txt: (
      <>
        강력한 초음파 에너지를 활용해 짧은 시간 안에 시술이 가능하며, 통증과 불편감이 적습니다. 시술
        직후에도 일상생활이 가능할 정도로 회복이 빠른 것이 큰 장점입니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-touchup-kiss04.jpg',
    tit: '다양한 카트리지 적용',
    txt: (
      <>
        피부 두께, 피부 타입, 노화 정도에 따라 맞춤 선택이 가능한 다양한 카트리지를 보유하고
        있습니다. 개인별 특성을 고려한 세밀한 설계로 보다 안전하고 효과적인 시술이 가능합니다.
      </>
    ),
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

export default function TripleGlowPage() {
  const isDevice = useDevice();
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = document.querySelector('.triple-pin-section') as HTMLElement | null;
    if (!section) return;

    const bgList = gsap.utils.toArray('.bg') as HTMLElement[];
    const itemList = gsap.utils.toArray('.item-list') as HTMLElement[];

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

  return (
    <>
      {/* triple intro start */}
      <div className="con-1440 tit-sec triple-intro-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">골드제이 시그니쳐</div>
          <div className="tit">
            트리플 글로우 : <span>Triple Glow</span>
          </div>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="left-box">
            <div className="img-box person">
              <Image
                src={'/images/sub/img-sub-triple-glow01.png'}
                alt=""
                width={511}
                height={638}
              />
            </div>
            <div className="img-box gall">
              <Image
                src={'/images/sub/img-sub-triple-glow02.png'}
                alt=""
                width={511}
                height={638}
              />
            </div>
          </div>
          <div className="right-box">
            <div className="tit-wrap">
              <div className="tit">
                시술 직후는 항상 예쁘다.
                <br />
                그런데 왜 그 광채는 금방 사라질까?
              </div>
              <p className="txt">
                지속되지 않는 효과에 대한 아쉬움, 골드제이의원은 여기서 출발했습니다. 일시적인
                반짝임이 아닌 피부 안에서부터 오래 빛나는 진짜 광채. 골드제이는 그 해답을 3단계
                시술의 전략적 결합에서 찾았습니다.
              </p>
              <p className="txt txt-shadow">
                반짝이는 아름다움이 아닌 지속가능한 광채, 그것이 골드제이의 약속입니다.
              </p>
              <div className="sign-wrap">
                <p className="sign">HyunJoo</p>
                <p className="sign-enter">(임시 자필서명)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* triple intro end */}
      {/* triple signature start */}
      <div className="tit-sec con-1440 triple-signature-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="tit">골드제이 트리플 글로우 시그니처</div>
          <div className="txt-box">
            <span>
              단순한 레이어링이 아닌,
              <br className="only-mob" /> 경험에 의한 논리적 결합입니다.
            </span>
          </div>
          <p className="txt">
            각기 다른 기술을 하나의 흐름으로 연결해 만들고, 채우고, 봉인하는 골드제이만의 광채 지속
            공식을 완성했습니다.
          </p>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="img-box">
            <Image
              className="only-pc"
              src={'/images/sub/img-sub-signature.png'}
              alt=""
              width={1440}
              height={344}
            />
            <Image
              className="only-mob"
              src={'/images/sub/img-sub-signature-mob.png'}
              alt=""
              width={240}
              height={666}
            />
          </div>
        </div>
      </div>
      {/* triple signature end */}
      {/* triple pin section start */}
      <div className="triple-pin-section">
        <div className="content">
          <div className="bg-wrap">
            <div className="bg bg1 active"></div>
            <div className="bg bg2"></div>
            <div className="bg bg3"></div>
          </div>
          <div className="item">
            <div className="item-list active">
              <div className="tit-wrap">
                <div className="tit">하이드라페이셜</div>
                <div className="sub-tit">맑은 피부는 깨끗한 바탕에서 시작됩니다</div>
                <p className="txt">
                  광채를 만들기 위한 그 어떤 성분도 피부 표면을
                  <br /> 깨끗하게 정돈하지 않으면 제대로 작용할 수 없습니다.
                  <br /> 바로 이 이유 때문에 하이드라페이셜로 시작됩니다.
                </p>
              </div>
              <div className="num">01</div>
            </div>
            <div className="item-list">
              <div className="tit-wrap">
                <div className="tit">바이리즌</div>
                <div className="sub-tit">광채 에너지를 깊이 채우다</div>
                <p className="txt">
                  트리플 글로우의 핵심 시술인 바이리즌은 <br />
                  피부에 수분을 충전하고, <br />
                  히알루론산이 진피층에서 광채의 토대를 구축해줍니다.
                </p>
              </div>
              <div className="num">02</div>
            </div>
            <div className="item-list">
              <div className="tit-wrap">
                <div className="tit">LDM 물방울 리프팅</div>
                <div className="sub-tit">피부 광채를 피부 안에, 오래도록</div>
                <p className="txt">
                  LDM(Low Density Modulation) 물방울 리프팅은
                  <br /> 피부 속 수분과 재생 기능을 자극하고,
                  <br /> 광채 효과를 고정하는 역할을 담당합니다.
                </p>
              </div>
              <div className="num">03</div>
            </div>
          </div>
        </div>
      </div>
      {/* triple pin section end */}
      {/* skin change section start */}
      <div className="skin-change-section con-1440">
        <div className="left-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Visible Grace, Lasting Glow</div>
            <div className="tit">
              눈에 보이는 변화,
              <br />
              피부가 기억하는 지속력
            </div>
            <p className="txt">
              피부톤이 환해지고, 수분이 속부터 차오르며, 메이크업이 밀착되기 시작합니다.
              <br /> 단순한 겉광이 아닌 속부터 채워지는 진짜 광채를 직접 경험해보세요.
            </p>
          </div>
        </div>
        <div className="right-box" data-aos="fade-up">
          <div className="item-wrap">
            <div className="item">
              <div className="img-box">
                <Image
                  src={'/images/sub/img-sub-skin-change-before.jpg'}
                  alt=""
                  width={362}
                  height={241}
                />
              </div>
              <div className="info-box">
                <div className="upper">
                  <div className="tit">SUMMARY</div>
                  <p className="txt">
                    피부타입: <span>지성</span>
                  </p>
                  <p className="txt">
                    피부나이: <span>26</span>
                  </p>
                  <p className="txt">
                    피부문제점: <span>미래주름 붉은기</span>
                  </p>
                  <p className="txt">
                    자외선 차단제 선택기준 : <span>PA &lt;&lt; SPF</span>
                  </p>
                </div>
                <div className="hr"></div>
                <div className="rower">
                  <div className="tit">수분</div>
                  <div className="bar">
                    <div className="txt">Total</div>
                    <div className="progress">
                      <div className="gauge gauge1"></div>
                    </div>
                    <div className="per">35/30%</div>
                  </div>
                  <div className="bar">
                    <div className="txt">T-Zone</div>
                    <div className="progress">
                      <div className="gauge gauge2"></div>
                    </div>
                    <div className="per">41/30%</div>
                  </div>
                  <div className="bar">
                    <div className="txt">U-Zone</div>
                    <div className="progress">
                      <div className="gauge gauge3"></div>
                    </div>
                    <div className="per">29/30%</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="img-box">
                <Image
                  src={'/images/sub/img-sub-skin-change-after.jpg'}
                  alt=""
                  width={362}
                  height={241}
                />
              </div>
              <div className="info-box">
                <div className="upper">
                  <div className="tit">SUMMARY</div>
                  <p className="txt">
                    피부타입: <span>지성</span>
                  </p>
                  <p className="txt highlight">
                    피부나이: <span>25</span>
                  </p>
                  <p className="txt">
                    피부문제점: <span>미래주름 붉은기</span>
                  </p>
                  <p className="txt">
                    자외선 차단제 선택기준 : <span>PA &lt;&lt; SPF</span>
                  </p>
                </div>
                <div className="hr"></div>
                <div className="rower">
                  <div className="tit">수분</div>
                  <div className="bar">
                    <div className="txt">Total</div>
                    <div className="progress">
                      <div className="gauge gauge4"></div>
                    </div>
                    <div className="per">35/30%</div>
                  </div>
                  <div className="bar">
                    <div className="txt">T-Zone</div>
                    <div className="progress">
                      <div className="gauge gauge5"></div>
                    </div>
                    <div className="per">41/30%</div>
                  </div>
                  <div className="bar">
                    <div className="txt">U-Zone</div>
                    <div className="progress">
                      <div className="gauge gauge6"></div>
                    </div>
                    <div className="per highlight">29/30%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* skin change section end */}
      {/* hands section start */}
      <div className="tit-sec hands-section" ref={handsSec}>
        <div className="tit-wrap small" data-aos="fade-up">
          <div className="sub-tit">Gold J Touchup Kiss Speciality</div>
          <div className="tit">
            골드제이 시그니처 라인은<br/>
            잠깐의 트렌드가 아닌<br/>
            기준이 되는 기술력입니다.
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
      {/* triple recommended start */}
      <div className="con-1440 tit-sec triple-recommended-section">
        <div className="left-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Gold J Triple Glow</div>
            <div className="tit">트리플 글로우 이런 분들께 권장합니다.</div>
          </div>
          <div className="info-txt">
            <dl className="info-list">
              <dt className="num">1</dt>
              <dd className="txt">빛나는 피부를 소유하고 싶으신 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">2</dt>
              <dd className="txt">즉각적인 광채효과를 원하시는 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">3</dt>
              <dd className="txt">피부 속부터 차오르는 수분 광채감을 원하시는 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">4</dt>
              <dd className="txt">매일 메이크업으로 피부가 지치고 화장이 잘 안 받는 분</dd>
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
      {/* triple recommended end */}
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
