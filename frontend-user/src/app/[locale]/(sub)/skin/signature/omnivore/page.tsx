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
    title: '정밀 진단',
    txt: <>오늘의 피부 상태를 세밀하게 분석합니다.</>,
    img: '/images/sub/img-omnivore-card01.jpg',
  },
  {
    title: '맞춤 상담',
    txt: (
      <>
        분석 결과와 의료진 경험을 바탕으로 <br />
        1:1 상담을 진행합니다.
      </>
    ),
    img: '/images/sub/img-omnivore-card02.jpg',
  },
  {
    title: '무제한 조합',
    txt: (
      <>
        레이저부터 관리까지 당신만을 위한 <br />
        새로운 조합으로 시술 합니다.
      </>
    ),
    img: '/images/sub/img-omnivore-card03.jpg',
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

export default function OmnivorePage() {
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
      {/* skin effect section start */}
      <div className="skin-effect-section type2 con-1440">
        <div className="left-box aos-init aos-animate" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">
              10회권 끊었는데
              <br /> 왜 매번 같은 시술 일까요?
            </div>
            <div className="tit">: 옴니보어(Omnivore)의 시작</div>
          </div>
          <div className="info-txt">
            <p className="txt">
              피부는 매일 변합니다. 어제는 유분이 많았고,
              <br className="only-pc" />
              오늘은 건조하며, 내일은 붉은 기가 올라올 수 있죠. <br className="only-pc" />
              그런데도 대부분의 피부 시술은 정해진 패키지 안에서 반복됩니다.
            </p>
            <p className="txt">
              하지만 골드제이 옴니보어는 다릅니다. 매 회차, 원장님이 직접 진단하고
              <br className="only-pc" />
              피부의 상태에 따라 레이저와 피부 관리를 새롭게 조합하고 설계하는
              <br className="only-pc" />
              ‘진짜 커스터마이징 솔루션’입니다.
            </p>
          </div>
        </div>
        <div className="right-box layer">
          <div className="img-box">
            <Image
              src={'/images/sub/img-sub-omnivore-intro01.jpg'}
              alt=""
              width={523}
              height={622}
            />
          </div>
          <div className="img-box">
            <Image
              src={'/images/sub/img-sub-omnivore-intro02.jpg'}
              alt=""
              width={523}
              height={622}
            />
          </div>
        </div>
      </div>
      {/* skin effect section end */}
      {/* skin condition start */}
      <div className="skin-condition">
        <div className="tit-wrap">
          <div className="sub-tit">매일매일 달라지는 피부컨디션</div>
          <div className="tit">내 피부는 계절, 호르몬, 컨디션에 따라 매일 다릅니다.</div>
        </div>
        <div className="float-item">
          <div className="float-box">
            <div className="item bg1">
              <div className="img-box">
                <Image
                  src={'/images/sub/icon-omnivore-condition01.svg'}
                  alt=""
                  width={60}
                  height={60}
                />
              </div>
              <p className="txt">겨울의 건조함</p>
            </div>
            <div className="item bg2">
              <div className="img-box">
                <Image
                  src={'/images/sub/icon-omnivore-condition02.svg'}
                  alt=""
                  width={60}
                  height={60}
                />
              </div>
              <p className="txt">
                스트레스로 인한
                <br /> 피지
              </p>
            </div>
          </div>
          <div className="float-box">
            <div className="item bg3">
              <div className="img-box">
                <Image
                  src={'/images/sub/icon-omnivore-condition03.svg'}
                  alt=""
                  width={60}
                  height={60}
                />
              </div>
              <p className="txt">
                월경 주기 전<br /> 붉은기
              </p>
            </div>
            <div className="item bg4">
              <div className="img-box">
                <Image
                  src={'/images/sub/icon-omnivore-condition04.svg'}
                  alt=""
                  width={60}
                  height={60}
                />
              </div>
              <p className="txt">
                탄력저하로 인한
                <br /> 칙칙함
              </p>
            </div>
          </div>
        </div>
        <div className="condition-bg">
          <Image src={'/images/sub/img-sub-condition-bg.png'} alt="" width={640} height={610} />
        </div>
      </div>
      {/* skin condition end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit ko">
            매일 달라지는 피부의 신호를 읽고 ‘오늘의 관리법’을 제시하는
          </div>
          <div className="tit">골드제이 옴니보어(Omnivore)</div>
        </div>
        <div className={`card-wrap col-${cards.length}`} data-aos="fade-up">
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
      {/* card section end */}
      {/* receipt section start */}
      <div className="receipt-section con-1440">
        <div className="receipt-list">
          <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="sub-tit">Acne Omnivore</div>
              <div className="tit">여드름 옴니보어 프로그램</div>
              <div className="hide-box">
                <Image src={'/images/sub/img-receipt-mob01.jpg'} alt="" width={220} height={245} />
              </div>
              <div className="info-txt">
                <div className="txt color-shadow">
                  여드름의 겉과 속을 모두 다루는
                  <br className="only-mob" /> 재발 없는 피부 관리 로드맵
                </div>
                <div className="txt">
                  여드름 옴니보어는 염증, 피지, 흉터, 붉은 자국까지 단계별로
                  <br className="only-pc" />
                  개선하며 재발의 고리를 근본적으로 끊는 데 집중합니다. <br className="only-pc" />
                  포텐자, 미라젯, 하이드라페이셜 등 그날그날 피부의 상태에 따라
                  <br className="only-pc" />
                  조합을 달리하며 염증, 피지, 흉터, 붉은 자국까지 단계별로
                  <br className="only-pc" />
                  개선합니다.
                </div>
              </div>
            </div>
            <div className="info-wrap">
              <div className="item-head">
                <p className="tit">주요 상태</p>
                <p className="txt">
                  솔루션 조합 <span className="tag">Recipe 예시</span>
                </p>
              </div>

              <div className="hr"></div>

              <div className="item-body">
                <div className="item-list">
                  <p className="tit">염증 / 피지 과다</p>
                  <div className="txt-wrap">
                    <p className="txt">하이드라페이셜 + 포텐자 + 크라이오</p>
                    <p className="txt">→ 염증 진정 및 피지선 파괴</p>
                  </div>
                </div>

                <div className="hr"></div>

                <div className="item-list">
                  <p className="tit">붉은 자국 / 초기흉터</p>
                  <div className="txt-wrap">
                    <p className="txt">복합파장레이저 + 포텐자 + 라라필</p>
                    <p className="txt">→ 붉은 자국 치료 및 피부 장벽 강화</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="right-box" data-aos="fade-up">
            <div className="img-box">
              <Image src={'/images/sub/img-receipt01.jpg'} alt="" width={588} height={656} />
            </div>
          </div>
        </div>
        <div className="receipt-list reverse">
          <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="sub-tit">Premium Omnivore</div>
              <div className="tit">프리미엄 옴니보어</div>
              <div className="hide-box">
                <Image src={'/images/sub/img-receipt-mob02.jpg'} alt="" width={220} height={245} />
              </div>
              <div className="info-txt">
                <div className="txt color-shadow">
                  복합 색소와 피부결을 동시에 잡는
                  <br className="only-mob" /> ‘광채 커스터마이징 케어’
                </div>
                <div className="txt">
                  색소와 혈관, 피부결과 수분까지 전반적인 피부 환경을 케어하여
                  <br className="only-pc" />
                  속부터 맑고 촉촉한, 빛이 도는 투명한 피부를 완성합니다. <br className="only-pc" />
                  원장님의 안목으로 '리프팅(탄력)'과 '톤/결(색소, 수분)' 케어를
                  <br className="only-pc" />
                  유기적으로 연결합니다.
                </div>
              </div>
            </div>
            <div className="info-wrap">
              <div className="item-head">
                <p className="tit">주요 상태</p>
                <p className="txt">
                  솔루션 조합 <span className="tag">Recipe 예시</span>
                </p>
              </div>

              <div className="hr"></div>

              <div className="item-body">
                <div className="item-list">
                  <p className="tit">탄력 저하 / 깊은 색소</p>
                  <div className="txt-wrap">
                    <p className="txt">포텐자(리프팅) + 색소지우개(색소 집중 파괴)</p>
                    <p className="txt">→ 콜라겐 재생 촉진 + 뿌리 깊은 색소 동시 개선</p>
                  </div>
                </div>

                <div className="hr"></div>

                <div className="item-list">
                  <p className="tit">건조 / 잔주름 / 칙칙한 톤</p>
                  <div className="txt-wrap">
                    <p className="txt">복합파장레이저 + LDM + 제네오엑스</p>
                    <p className="txt">→ 피부 장벽 강화, 잔주름 개선, 맑고 촉촉한 광채 완성</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="right-box" data-aos="fade-up">
            <div className="img-box">
              <Image src={'/images/sub/img-receipt02.jpg'} alt="" width={588} height={656} />
            </div>
          </div>
        </div>
      </div>
      {/* receipt section end */}
      {/* skin mark view section start */}
      <div className="skin-mark-vu">
        <div className="content">
          <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="sub-tit">객관적 데이터 기반 진단</div>
              <div className="tit">마크뷰(Mark-Vu) 촬영 시스템</div>
              <div className="info-txt">
                <p className="txt">
                  마크뷰(Mark-Vu)는 모공·피지·색소·주름·피부결·수분·탄력 등 8가지 피부 지표를
                  세밀하게 진단하여, 매 회차 피부의 변화를 데이터로 기록합니다. 이 데이터를 바탕으로
                  피부 타입, 컨디션, 생활습관까지 고려한 1:1 커스터마이징 설계가 이뤄집니다.
                </p>
              </div>
            </div>
            <div className="img-box">
              <Image src={'/images/sub/img-mark-vu-process.png'} alt="" width={588} height={212} />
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
      {/* skin pin section start */}
      <div className="skin-pin-section">
        <div className="content">
          <div className="bg-wrap">
            <div className="bg bg6 active"></div>
            <div className="bg bg2"></div>
            <div className="bg bg3"></div>
          </div>
          <div className="item">
            <div className="item-list active">
              <div className="tit-wrap">
                <div className="tit">옴니보어의 본질</div>
                <p className="txt">
                  시술을 설계하는 원장님의 안목입니다.<br />
                  피부의 상태, 시술 간의 밸런스, 회복 주기까지 고려해 <br />
                  매 회차마다 가장 합리적이고 효과적인 조합을 제시합니다.
                </p>
              </div>
              <div className="num">01</div>
            </div>
            <div className="item-list">
              <div className="tit-wrap">
                <div className="tit">시술 후 케어까지<br/>
                완벽한 마무리</div>
                <p className="txt">
                  시술 직후의 진정부터 다음 회차까지의 회복 관리까지<br/>
                  하나의 프로그램 안에 모두 포함되어 있습니다.<br/>
                  피부의 ‘순환’을 끊김 없이 이어주는 관리,<br/>
                  그것이 진짜 프리미엄입니다.
                </p>
              </div>
              <div className="num">02</div>
            </div>
            <div className="item-list">
              <div className="tit-wrap">
                <div className="tit">골드제이 옴니보어 프로그램</div>
                <p className="txt">
                  당신의 피부가 원하는 모든 것을 담은 단 하나의 솔루션<br/>
                  오늘의 피부에 가장 완벽한 조합으로,<br/>
                  당신만의 ‘최적의 피부’를 찾아드립니다.
                </p>
              </div>
              <div className="num">03</div>
            </div>
          </div>
        </div>
      </div>
      {/* skin pin section end */}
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
