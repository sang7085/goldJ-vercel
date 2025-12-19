'use client';

// component
import HandsSwiper from '@/components/sub/HandsSwiper/page';
import SubCardSection from '@/components/sub/SubCardSection/page';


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
    title: '근본적인 피부 개선',
    txt: (
      <>
        단순히 겉모습을 일시적으로 좋게 하는 것이 아닌 <br/>
        피부의 건강함과 탄력을 근본적으로 되돌려줍니다.
      </>
    ),
    img: '/images/sub/img-custom-skinbooster-card01.jpg',
  },
  {
    title: '복합적인 피부 고민 해결',
    txt: (
      <>
        잔주름, 탄력 저하, 건조함, 칙칙한 피부톤, 넓어진 모공 등<br/> 여러 가지 피부 문제를 동시에 개선하는 데 효과적입니다.
      </>
    ),
    img: '/images/sub/img-custom-skinbooster-card02.jpg',
  },
  {
    title: '안티에이징 트렌드',
    txt: (
      <>
        필러나 보톡스처럼 외형을 바꾸기보다는 <br/>
        피부 본연의 질을 자연스럽고 좋게 만듭니다.
      </>
    ),
    img: '/images/sub/img-custom-skinbooster-card03.jpg',
  },
];

const equipData = [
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
];

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-custom-skinbooster01.jpg',
    tit: '1:1 맞춤 블렌딩 설계',
    txt: (
      <>
        정형화된 시술이 아닌 피부 타입, 노화 정도, 라이프 스타일에 맞춘 '최적의 조합’을 설계합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-custom-skinbooster02.jpg',
    tit: '통증 최소화 노하우',
    txt: (
      <>통증을 최소화하는 특화 장비와 숙련된 테크닉을 적용하여 편안한 시술 경험을 선사합니다.</>
    ),
  },
  {
    img: '/images/sub/img-hand-custom-skinbooster03.jpg',
    tit: '정품 / 정량 사용 원칙',
    txt: (
      <>정품 인증 제품만을 정량 사용하여 안전하고 신뢰할 수 있는 결과를 약속합니다.</>
    ),
  }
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

export default function CustomSkinBoosterPage() {
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<any>(null);
  const btnWrapRef = useRef<HTMLDivElement | null>(null);
  const isDevice = useDevice();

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
    {/* skin intro start */}
    <div className="con-1440 tit-sec skin-intro-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">About Skinbooster</div>
          <div className="tit">스킨부스터란 무엇인가요?</div>
          <p className="txt">
          피부 겉이 아닌 진짜 속 싶은 탄력을 깨우다.<br/>
          스킨부스터는 피부 깊숙한 진피층에 유효 성분을 직접 주입하여 피부 자체의 환경을 개선하는 근본적인 시술입니다
          </p>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="img-box">
            <Image className="only-pc" src={'/images/sub/img-sub-intro-custom-skinbooster01.png'} alt="" width={1440} height={360}/>
            <Image className="only-mob" src={'/images/sub/img-sub-intro-custom-skinbooster01-mob.png'} alt="" width={332} height={414}/>
          </div>
        </div>
      </div>
      {/* skin intro end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Skinbooster</div>
          <div className="tit">스킨부스터의 장점</div>
          <p className="txt">단순한 물광 표현을 넘어 피부 자체 환경을 개선합니다.</p>
        </div>
        <div className={`card-wrap col-${cards.length}`} data-aos="fade-up">
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
      {/* card section end */}
      {/* color eqip section start */}
      <div className="color-eqip-section type2">
        <div className="content">
          <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="sub-tit">GJ Custom Skinbooster</div>
              <div className="tit">골드제이 커스텀 스킨부스터</div>
              <div className="txt">
                우리의 피부 고민은 복합적이므로 정교한 맞춤 솔루션이 필요합니다.<br/>
                골드제이는 개인의 피부 고민에 최적화된 프리미엄 스킨부스터 제품을 사용합니다.
              </div>
            </div>
            <div className="pentagon-wrap">
              <div className="img-box">
                <Image src={'/images/sub/img-pentagon.png'} alt="" width={396} height={360}/>
              </div>
              <div className="path-wrap">
                <div className="path"></div>
              </div>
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
      {/* custom skin banner start */}
      <div className="custom-skin-banner">
        <div className="content" data-aos="fade-up">
          <div className="img-box">
            <Image src={'/images/sub/img-skin-booster-dropper.png'} alt="" width={375} height={272}/>  
          </div>
          <div className="left-box">
            <div className="tit-wrap">
              <div className="tit">Gold J Custom Skin Booster</div>
            </div>
          </div>
          <div className="right-box">
            <div className="tit-wrap">
              <div className="tit ko">오늘 당신만을 위한 정교한 한 방울</div>
              <p className="txt">피부 고민을 ( 나열 )하지 않고 ( 조합 )합니다.</p>
            </div>
          </div>
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Ear Filler Ear Filler Ear Filler Ear Filler</div>
            <div className="item">Ear Filler Ear Filler Ear Filler Ear Filler</div>
          </div>
        </div>
      </div>
      {/* custom skin banner end */}
      {/* skin step section start */}
      <div className="skin-step-section con-1440 tit-sec">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Premium 3-Step System</div>
          <div className="tit">골드제이 프리미엄 시스템</div>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="step-list">
            <div className="img-box">
              <Image src={'/images/sub/icon-skin-step01.svg'} alt="" width={150} height={150}/>  
            </div>
            <div className="tit-wrap">
              <div className="tit">Precision Layer</div>
              <div className="sub-tit">정밀 레이어 분석</div>
              <p className="txt">
                전문 피부 측정 장비를 활용하여피부 속 <br/>
                진피층의 탄력도, 색소 침착 정도, 유수분 밸런스, <br/>
                모공 크기를 과학적으로 측정 및 기록
              </p>
            </div>
          </div>
          <div className="step-list">
            <div className="img-box">
              <Image src={'/images/sub/icon-skin-step02.svg'} alt="" width={150} height={150}/>  
            </div>
            <div className="tit-wrap">
              <div className="tit">Solution Mapping</div>
              <div className="sub-tit">솔루션 맵핑</div>
              <p className="txt">
                원장님의 노하우로 가장 시급하고 효과적인 <br />
                개선이 필요한 부위와 깊이를 판별하고, <br />
                시술의 우선순위와 횟수를 설계
              </p>
            </div>
          </div>
          <div className="step-list">
            <div className="img-box">
              <Image src={'/images/sub/icon-skin-step03.svg'} alt="" width={150} height={150}/>  
            </div>
            <div className="tit-wrap">
              <div className="tit">Optimal Blending</div>
              <div className="sub-tit">최적 배합 설계</div>
              <p className="txt">
                맵핑 결과를 바탕으로 리쥬란, 쥬베룩, 엑소좀 등 <br/>
                10여 종 이상의 프리미엄 부스터 중 <br/>
                핵심 부스터를 선정
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* skin step section end */}
      {/* hands section start */}
      <div className="tit-sec hands-section" ref={handsSec}>
        <div className="tit-wrap small" data-aos="fade-up">
          <div className="sub-tit">Gold J Skinbooster Speciality</div>
          <div className="tit">
            골드제이 <br />
            커스텀 스킨부스터의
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
          <Link href={"/ko/review"} className="primary-btn big center">
            <span>비포 & 애프터 전체보기</span>
          </Link>
        </div>
      </div>
      {/* review section end */}
    </>
  );
}
