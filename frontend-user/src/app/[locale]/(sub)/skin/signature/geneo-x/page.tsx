'use client';

// component
import SubCardSection from '@/components/sub/SubCardSection/page';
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

// card section data
const cards = [
  {
    title: '1. OXYGENEO | 각질제거+산소공급',
    txt: (
      <>
        피부 표면의 각질을 부드럽게 제거하고 <br />
        피부 속 산소를 증가시킵니다. 피부가 옥시팟의 천연 <br />
        활성 성분을 좀 더 쉽게 흡수할 수 있는 환경을 만듭니다.
      </>
    ),
    img: '/images/sub/img-geneo-x-card01.jpg',
  },
  {
    title: '2. LUX | 영양공급',
    txt: (
      <>
        초음파가 미세한 진동을 발생시켜 피부를 즉각적으로 <br />
        매끈하게 해주고 피부 보호층의 투과성을 높여주어 <br />
        영상성분의 흡수를 돕습니다.
      </>
    ),
    img: '/images/sub/img-geneo-x-card02.jpg',
  },
  {
    title: '3. LIFT | 디톡스 및 리프팅',
    txt: (
      <>
        림프 마사지로 노폐물 배출을 도우며, 페이셜 컨투어링 <br />
        효과를 내는 동시에 홍조와 붓기를 즉각적으로 감소시키고 <br />
        피부의 영양성분 흡수를 도와줍니다.
      </>
    ),
    img: '/images/sub/img-geneo-x-card03.jpg',
  },
];

const skinTabs = [
  {
    btnImg: '/images/sub/img-oxy-tab01.png',
    info: {
      tit: 'DETOX',
      subTit: '민감성피부',
      txt: (
        <>
          자극받은 피부와 환경 스트레스 요인에
          <br />
          정기적으로 노출되는 피부 치료
        </>
      ),
    },
    panelImg: '/images/sub/img-oxy-tab-img01.jpg',
  },
  {
    btnImg: '/images/sub/img-oxy-tab02.png',
    info: {
      tit: 'HYDRATE',
      subTit: '건성피부',
      txt: (
        <>
          히알루론산 함유로
          <br /> 건조하고 칙칙한 피부 케어
        </>
      ),
    },
    panelImg: '/images/sub/img-oxy-tab-img02.jpg',
  },
  {
    btnImg: '/images/sub/img-oxy-tab03.png',
    info: {
      tit: 'GLAM',
      subTit: '피부 탄력',
      txt: (
        <>
          금, 실크 아미노산, 로즈힙 오일 함유로
          <br /> 노화의 초기 징후 예방
        </>
      ),
    },
    panelImg: '/images/sub/img-oxy-tab-img03.jpg',
  },
  {
    btnImg: '/images/sub/img-oxy-tab04.png',
    info: {
      tit: 'REVIVE',
      subTit: '잔주름 개선',
      txt: (
        <>
          홍조류와 에델바이스 함유로
          <br /> 피부의 잔주름과 주름 최소화
        </>
      ),
    },
    panelImg: '/images/sub/img-oxy-tab-img04.jpg',
  },
  {
    btnImg: '/images/sub/img-oxy-tab05.png',
    info: {
      tit: 'BALANCE',
      subTit: '지성&여드름 피부',
      txt: (
        <>
          대나무 숲과 버드나무 껍질 함유로
          <br /> 여드름 나는 피부 치료
        </>
      ),
    },
    panelImg: '/images/sub/img-oxy-tab-img05.jpg',
  },
  {
    btnImg: '/images/sub/img-oxy-tab06.png',
    info: {
      tit: 'ILLUMINATE',
      subTit: '밝고 균일한 피부',
      txt: (
        <>
          피부를 환하게 밝히고 고르지 않은
          <br /> 피부 톤과 색소 침착을 개선
        </>
      ),
    },
    panelImg: '/images/sub/img-oxy-tab-img06.jpg',
  },
  {
    btnImg: '/images/sub/img-oxy-tab07.png',
    info: {
      tit: 'RETOUCH',
      subTit: '정돈된 피부결',
      txt: (
        <>
          고르지 못한 피부결, 여드름 흔적,
          <br /> 잡티 등을 개선하여 피부톤 균일화
        </>
      ),
    },
    panelImg: '/images/sub/img-oxy-tab-img07.jpg',
  },
];

// synergey section data
const synergyData = [
  {
    url: '/ko/lifting/standard/titanium',
    img: '/images/sub/img-synergy-titanium.jpg',
    tit: '광채 티타늄 리프팅드',
    txt: <>피부 고민별 맞춤시술로 통증없이 다운타임없이 즉각적인 효과</>,
  },
  {
    url: '/ko/lifting/signature/scan-ulthera',
    img: '/images/sub/img-synergy-ulthera.jpg',
    tit: '광채 수면 울쎄라 리프팅',
    txt: <>처진 지방은 태우고 콜라겐을 생성하여 무너진 얼굴라인 개선</>,
  },
  {
    url: '/ko/skin/standard/custom-skinbooster',
    img: '/images/sub/img-synergy-custom-skin-booster.jpg',
    tit: '커스텀 스킨부스터',
    txt: <>개인별 피부고민에 맞춰 디테일하고 안전하게 피부 볼륨을 만들어주는 시술</>,
  },
  {
    url: '/ko/skin/standard/custom-skinbooster',
    img: '/images/sub/img-synergy-custom-skin-booster2.jpg',
    tit: '프리미엄 광채 부스팅케어',
    txt: <>속건조, 속당김이 심하신 분들에게 안전하고 오래가는 피부 광채시술</>,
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

export default function GeneoXPage() {
  const isDevice = useDevice();
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);
  const [activeTab, setActiveTab] = useState(0);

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
      {/* sub hero section start */}
      <div className={`tit-sec sub-hero-section`}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">About Geneo X</div>
          <div className="tit">처음 만나는 피부 산소케어, 제네오엑스</div>
          <p className="txt">
            GeneoX는 산소를 기반으로 작용하는 새로운 3단계 스킨케어 트리트먼트 장비입니다.
            <br />
            7가지 옥시팟을 통해 모든 환자의 피부 타입에 맞게 시술 가능하며 단 1회의 시술만으로
            즉각적인 효과를 확인할 수 있습니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-geneo-x.png'}
            alt=""
            width={871}
            height={460}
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
      {/* bohr section start */}
      <div className="bohr-section">
        <div className="content">
          <div className="tit-wrap" data-aos="fade-up">
            <div className="sub-tit">Q. 피부 속 ‘충분한 산소’의 중요성 알고 계셨나요?</div>
            <div className="tit">골드제이의 선택, 제네오엑스는 이 질문에서 시작되었습니다.</div>
          </div>
          <div className="info-box" data-aos="fade-up">
            <div className="left-box">
              <div className="img-box">
                <Image src={'/images/sub/img-bohr.png'} alt="" width={466} height={553} />
              </div>
              <p className="txt">Christian Harald Lauritz Peter Emil Bohr</p>
            </div>
            <div className="right-box">
              <div className="tit-wrap">
                <div className="sub-tit">제네오엑스에 적용된</div>
                <div className="tit">
                  보어 효과 <span>Bohr Effect</span>
                </div>
                <p className="txt">
                  낮은 pH(산도) 또는 이산화탄소 농도 증가 시, 혈액 속 헤모글로빈이 산소에 대한
                  <br className="only-pc" />
                  결합력을 약화시켜 조직에 산소를 더 많이 방출하도록 하는 자연적인 인체 반응입니다.
                  <br className="only-pc" />
                  이러한 보어효과를 적용한 제네오엑스는 피부 스스로 산소로 가득 찬 최적의 환경을
                  <br className="only-pc" />
                  조성하여 유효 성분이 더 깊고 빠르게 흡수될 수 있는 이상적인 환경을 완성합니다.
                </p>
              </div>
              <div className="process-box">
                <div className="tit-box">
                  <span>GeneO X의 산소 공급 원리</span>
                </div>
                <div className="process">
                  <div className="process-list">
                    <div className="img-box">
                      <Image src={'/images/sub/img-bohr01.jpg'} alt="" width={213} height={160} />
                    </div>
                    <p className="txt">이산화탄소 버블을 생성</p>
                  </div>
                  <div className="process-list">
                    <div className="img-box">
                      <Image src={'/images/sub/img-bohr02.jpg'} alt="" width={213} height={160} />
                    </div>
                    <p className="txt">
                      이산화탄소 증가에 대한 균형을 맞추기 위해 피부에 산소를 공급
                    </p>
                  </div>
                  <div className="process-list">
                    <div className="img-box">
                      <Image src={'/images/sub/img-bohr03.jpg'} alt="" width={213} height={160} />
                    </div>
                    <p className="txt">증가된 산소는 피부의 영양분 흡수를 도움</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* bohr section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit ko">프리미엄 커스텀 피부산소케어</div>
          <div className="tit">제네오엑스 3-in-1 Skincare Treatment</div>
        </div>
        <div className={`card-wrap col-${cards.length}`} data-aos="fade-up">
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
      {/* card section end */}
      {/* oxy tab section start */}
      <div className="skin-tab-section con-1440">
        <div className="left-box">
          <div className="tit-wrap">
            <div className="sub-tit">다양한 피부타입과 연령대에 맞는 맞춤형 관리</div>
            <div className="tit">내 피부에 맞는 옥시팟은?</div>
          </div>

          {/* tab buttons */}
          <div className="tab-btn-wrap">
            {skinTabs.map((tab, i) => (
              <button
                key={i}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                <div className="img-box">
                  <Image src={tab.btnImg} alt="" width={60} height={60} />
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
                  <div className="sub-tit">{tab.info.subTit}</div>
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
                <div className="img-box">
                  <Image src={tab.panelImg} alt="" width={710} height={480} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* oxy tab section end */}
      {/* skin recommended start */}
      <div className="con-1440 tit-sec skin-recommended-section">
        <div className="left-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Gold J Geneo x</div>
            <div className="tit">제네오엑스 이런 분들께 권장합니다.</div>
          </div>
          <div className="info-txt">
            <dl className="info-list">
              <dt className="num">1</dt>
              <dd className="txt">통증 없이 바로 일상생활 가능한 시술로 급한 일정을 앞둔 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">2</dt>
              <dd className="txt">
                피부결 정돈, 피부톤 개선, 리프팅 및 보습효과를 한번에 보고 싶은 분
              </dd>
            </dl>
            <dl className="info-list">
              <dt className="num">3</dt>
              <dd className="txt">
                멍, 붓기, 볼꺼짐 등 열에너지로 인한 피부손상 없는 시술을 원하는 분
              </dd>
            </dl>
            <dl className="info-list">
              <dt className="num">4</dt>
              <dd className="txt">
                산소를 기반으로 작용하는 특허 기술로 피부 고민을 해결하고 싶은 분
              </dd>
            </dl>
            <dl className="info-list">
              <dt className="num">5</dt>
              <dd className="txt">
                피부 고민에 따라, 상황에 따라 다양한 옥시팟을 경험해보고 싶은 분
              </dd>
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
            골드제이 제네오엑스과
            <br />
            함께하면 좋은 시술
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
