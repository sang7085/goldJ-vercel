'use client';

// component
import HandsSwiper from '@/components/sub/HandsSwiper/page';
import CoreValueSection from '@/components/sub/CoreValueSection/page';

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
    img: '/images/sub/img-hand-triple-glow01.jpg',
    tit: '바이리즌 스킨부스터 키닥터',
    txt: (
      <>
        정형화된 시술이 아닌 피부 타입, 노화 정도, 라이프 스타일에 맞춘 '최적의 조합’을 설계합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-triple-glow02.jpg',
    tit: '하이드라페이셜 키닥터',
    txt: (
      <>
        통증을 최소화하는 특화 장비와 숙련된 테크닉을 적용하여 편안한 시술 경험을 선사합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-triple-glow03.jpg',
    tit: '하이드라페이셜 블랙 다이아몬드 센터 지정',
    txt: (
      <>
        정품 인증 제품만을 정량 사용하여 안전하고 신뢰할 수 있는 결과를 약속합니다.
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

  return (
    <>
      {/* skin intro start */}
      <div className="con-1440 tit-sec skin-intro-section">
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
                <p className="sign">
                  <Image src={"/images/sub/img-sign.svg"} alt='' width={123} height={60} />
                </p>
                <p className="sign-enter">이현주 대표원장 자필 서명</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* skin intro end */}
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
      {/* skin pin section start */}
      <div className="skin-pin-section">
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
      {/* skin pin section end */}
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
                    <div className="per">45/30%</div>
                  </div>
                  <div className="bar">
                    <div className="txt">T-Zone</div>
                    <div className="progress">
                      <div className="gauge gauge2"></div>
                    </div>
                    <div className="per">42/30%</div>
                  </div>
                  <div className="bar">
                    <div className="txt">U-Zone</div>
                    <div className="progress">
                      <div className="gauge gauge3"></div>
                    </div>
                    <div className="per">47/30%</div>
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
                    <div className="per">45/30%</div>
                  </div>
                  <div className="bar">
                    <div className="txt">T-Zone</div>
                    <div className="progress">
                      <div className="gauge gauge5"></div>
                    </div>
                    <div className="per">42/30%</div>
                  </div>
                  <div className="bar">
                    <div className="txt">U-Zone</div>
                    <div className="progress">
                      <div className="gauge gauge6"></div>
                    </div>
                    <div className="per highlight">47/30%</div>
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
          <div className="sub-tit">Gold J Triple Glow Speciality</div>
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
      {/* skin recommended start */}
      <div className="con-1440 tit-sec skin-recommended-section">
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
      {/* skin recommended end */}
      {/* coreValue section start */}
      <div className="tit-sec core-value-section" data-aos="fade-up">
        <div className="tit-wrap only-mob">
          <div className="sub-tit">Core Values of Gold J Clinic</div>
          <div className="tit">골드제이의원의 핵심가치</div>
        </div>
        <div className="content">
          <CoreValueSection />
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
