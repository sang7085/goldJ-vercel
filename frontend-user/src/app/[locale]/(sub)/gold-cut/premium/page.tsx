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
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

// cert section data
const certData = [
  {
    bgImage: '/images/sub/img-cert-gold-cut.jpg',
    tit: '골드컷 주사',
    txt: (
      <>
        골드제이의원은 안전하고 효과적인 프리미엄 지방분해솔루션을 위해 지속적인 연구활동과 체계적인
        시스템을 제공하기 위해 끊임없이 노력하고 있습니다.
      </>
    ),
    certTxt: (
      <>
        미국 FDA 승인 받은
        <br />
        지방분해물질
      </>
    ),
    certTxt2: (
      <>
        골드컷, 골드핏
        <br />
        특허 상표권 등록
      </>
    ),
    certImg: '/images/sub/img-cert-gold-cut-mob.jpg',
  },
];

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-gold-cut01.jpg',
    tit: '고농축 지방분해 성분',
    txt: (
      <>
        집중 작용으로 불필요한 지방을 효과적으로 분해 · 배출해 매끄러운 라인을 완성합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-gold-cut02.jpg',
    tit: '안전한 성분으로 부작용 DOWN',
    txt: (
      <>스테로이드·PPC 없이 안전한 성분만 사용해 피부 자극과 부작용을 최소화했습니다.</>
    ),
  },
  {
    img: '/images/sub/img-hand-gold-cut03.jpg',
    tit: '짧은 시술시간, 빠른 회복',
    txt: (
      <>시술이 간단하고 회복이 빨라, 시술 후 바로 일상생활이 가능합니다.</>
    ),
  },
  {
    img: '/images/sub/img-hand-gold-cut04.jpg',
    tit: '첨단 멀티포커스 테크놀로지',
    txt: (
      <>집중형 · 방사형 체외충격파를 동시에 조사해 지방세포 파괴와 탄력 개선 효과를 극대화합니다.</>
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

export default function PremiumPage() {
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

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: '.gold-intro-section',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const sticky = document.querySelector('.sticky-wrap');
        const lists = document.querySelectorAll('.trans-list');

        if (self.progress >= 0.5) {
          sticky?.classList.add('active');

          lists.forEach((el) => el.classList.remove('active'));
          lists[1]?.classList.add('active');
        } else {
          sticky?.classList.remove('active');

          lists.forEach((el) => el.classList.remove('active'));
          lists[0]?.classList.add('active');
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <>
      {/* gold cut intro section start */}
      <div className="gold-intro-section">
        <div className="sticky-wrap">
          <div className="trans-wrap">
            <div className="trans-list active">
              <div className="content" data-aos="fade-up">
                <div className="tit-wrap">
                  <div className="sub-tit">골드제이 금손 의료진, </div>
                  <div className="tit">세심하게 나의 몸을 디자인하다</div>
                  <p className="txt">
                    아무리 노력해도 빠지지 않는 정체된 체형과 무너진 라인으로 고민이신가요?
                    <br className="only-pc" />
                    식단과 운동으로도 해결되지 않는 특정 부위의 군살(지방)과 떨어진 탄력은
                    <br className="only-pc" />
                    전문적인 솔루션이 필요합니다.
                  </p>
                </div>
                <div className="info-box">
                  <div className="img-box">
                    <Image
                      src={'/images/sub/img-gold-intro01.png'}
                      alt=""
                      width={488}
                      height={300}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="trans-list type2">
              <div className="content">
                <div className="tit-wrap">
                  <div className="sub-tit">골드제이만의 독자적인 기술력</div>
                  <div className="tit">골드컷 주사를 선택하는 이유</div>
                  <p className="txt">
                    스테로이드 성분 없이 안전하게 완성된 골드제이의 골드컷 주사는 단순한 체중 감소가{' '}
                    <br className="only-pc" />
                    아닌 고객이 가장 원하는 특정 부위의 지방 세포만을 정교하게 타겟하여 매끄러운{' '}
                    <br className="only-pc" />
                    바디 라인을 디자인하는 프리미엄 지방분해 솔루션입니다.
                  </p>
                </div>
                <div className="info-box">
                  <div className="card-list">
                    <div className="img-box">
                      <Image
                        src={'/images/sub/icon-gold-cut01.svg'}
                        alt=""
                        width={60}
                        height={60}
                      />
                    </div>
                    <p className="txt">
                      1:1 맞춤 상담으로
                      <br /> 내 얼굴과 체형에
                      <br /> 맞는 시술 디자인
                    </p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image
                        src={'/images/sub/icon-gold-cut02.svg'}
                        alt=""
                        width={60}
                        height={60}
                      />
                    </div>
                    <p className="txt">
                      No 스테로이드,
                      <br /> No PPC로 우수한
                      <br /> 안전성
                    </p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image
                        src={'/images/sub/icon-gold-cut03.svg'}
                        alt=""
                        width={60}
                        height={60}
                      />
                    </div>
                    <p className="txt">
                      수술없이
                      <br /> 반영구적인
                      <br /> 지방세포 파괴
                    </p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image
                        src={'/images/sub/icon-gold-cut04.svg'}
                        alt=""
                        width={60}
                        height={60}
                      />
                    </div>
                    <p className="txt">
                      시술 후<br /> 붓기, 통증
                      <br /> 최소화
                    </p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image
                        src={'/images/sub/icon-gold-cut05.svg'}
                        alt=""
                        width={60}
                        height={60}
                      />
                    </div>
                    <p className="txt">
                      지방 사이즈
                      <br />
                      감소
                    </p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image
                        src={'/images/sub/icon-gold-cut06.svg'}
                        alt=""
                        width={60}
                        height={60}
                      />
                    </div>
                    <p className="txt">
                      피부 탄력,
                      <br />
                      리프팅 효과
                    </p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image
                        src={'/images/sub/icon-gold-cut07.svg'}
                        alt=""
                        width={60}
                        height={60}
                      />
                    </div>
                    <p className="txt">
                      얼굴 바디
                      <br />
                      전체 시술 가능
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="float-item">
            <div className="img-box">
              <Image src={'/images/sub/img-gold-float02.jpg'} alt="" width={460} height={600} />
            </div>
            <div className="img-box">
              <Image src={'/images/sub/img-gold-float01.jpg'} alt="" width={460} height={600} />
            </div>
          </div>
        </div>
      </div>
      {/* gold cut intro section start */}
      <div className="gold-cut-process con-1440 tit-sec">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="tit">지방분해 주사의 원리</div>
          <div className="txt-box">
            <span>지방세포만 정확하게 타겟, 반영구적인 지속효과</span>
          </div>
          <p className="txt">
            골드제이 지방분해주사는 약물을 지방층에 직접 주입해 지방세포만을 선택적으로 분해합니다.
            <br />
            분해된 지방은 림프 순환을 통해 자연스럽게 체외로 배출되며 세포 자체가 제거되기 때문에
            요요 현상이 적습니다
          </p>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="item-list">
            <div className="img-box">
              <Image
                src={'/images/sub/img-gold-cut-process01.png'}
                alt=""
                width={300}
                height={300}
              />
            </div>
            <p className="txt">1. 지방층 주사 주입</p>
          </div>
          <div className="item-list">
            <div className="img-box">
              <Image
                src={'/images/sub/img-gold-cut-process02.png'}
                alt=""
                width={300}
                height={300}
              />
            </div>
            <p className="txt">2. 지방세포 분해</p>
          </div>
          <div className="item-list">
            <div className="img-box">
              <Image
                src={'/images/sub/img-gold-cut-process03.png'}
                alt=""
                width={300}
                height={300}
              />
            </div>
            <p className="txt">3. 체외 배출</p>
          </div>
          <div className="item-list">
            <div className="img-box">
              <Image
                src={'/images/sub/img-gold-cut-process04.png'}
                alt=""
                width={300}
                height={300}
              />
            </div>
            <p className="txt">4. 슬림해진 라인</p>
          </div>
        </div>
      </div>
      <div className="gold-cut-syringe">
        <div className="content" data-aos="fade-up">
          <div className="left-box">
            <div className="tit-wrap">
              <div className="tit">스테로이드, PPC성분을 뺀</div>
              <p className="txt strong">스테로이드</p>
              <p className="txt">지방세포 크기만 일시적으로 감소 요요 및 부정출혈 우려</p>
              <p className="txt strong">PPC 성분</p>
              <p className="txt">통증, 붓기 심화로 일상생활에 지장 초래 가능</p>
            </div>
          </div>
          <div className="img-box">
            <Image src={'/images/sub/img-gold-cut-syringe.png'} alt="" width={236} height={480} />
          </div>
          <div className="right-box">
            <div className="tit-wrap">
              <div className="tit">골드제이 골드컷 주사</div>
              <p className="txt">
                골드제이 골드컷 프리미엄 주사는 부작용 유발 가능성이 <br />
                있는 스테로이드와 PPC 성분을 함유하고 있지 않습니다.
                <br />
                특허받은 기술력으로 안전하고 요요 현상을 최소화하는
                <br />
                반영구적인 효과가 있습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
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
            <div className="img-box">
              <p className="txt">{certData[0]?.certTxt2}</p>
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
      <div className="gold-cut-template-section tit-sec con-1440">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Gold Cut Treatment</div>
          <div className="tit">골드컷 주사 시술 부위</div>
          <p className="txt">
            부위별로 다른 지방층과 피부 탄력에 맞춰 다양한 지방분해주사 종류를 제공합니다.
          </p>
        </div>
        <div className="content" data-aos="fade-up">
          <div className="item">
            <div className="flex-wrap">
              <div className="tag">얼굴 지방분해주사</div>
              <div className="icon-box">
                <div className="icon-list">
                  <div className="img-box">
                    <Image
                      src={'/images/sub/icon-gold-cut-template01.svg'}
                      alt=""
                      width={80}
                      height={80}
                    />
                  </div>
                  <p className="txt">옆광대</p>
                </div>
                <div className="icon-list">
                  <div className="img-box">
                    <Image
                      src={'/images/sub/icon-gold-cut-template02.svg'}
                      alt=""
                      width={80}
                      height={80}
                    />
                  </div>
                  <p className="txt">심부볼</p>
                </div>
              </div>
              <div className="icon-box">
                <div className="icon-list">
                  <div className="img-box">
                    <Image
                      src={'/images/sub/icon-gold-cut-template03.svg'}
                      alt=""
                      width={80}
                      height={80}
                    />
                  </div>
                  <p className="txt">턱라인</p>
                </div>
                <div className="icon-list">
                  <div className="img-box">
                    <Image
                      src={'/images/sub/icon-gold-cut-template04.svg'}
                      alt=""
                      width={80}
                      height={80}
                    />
                  </div>
                  <p className="txt">이중턱</p>
                </div>
              </div>
            </div>
          </div>
          <div className="item">
            <div className="flex-wrap">
              <div className="tag">바디 지방분해주사</div>
              <div className="icon-box">
                <div className="icon-list">
                  <div className="img-box">
                    <Image
                      src={'/images/sub/icon-gold-cut-template05.svg'}
                      alt=""
                      width={80}
                      height={80}
                    />
                  </div>
                  <p className="txt">부유방, 팔뚝</p>
                </div>
                <div className="icon-list">
                  <div className="img-box">
                    <Image
                      src={'/images/sub/icon-gold-cut-template06.svg'}
                      alt=""
                      width={80}
                      height={80}
                    />
                  </div>
                  <p className="txt">옆구리</p>
                </div>
              </div>
              <div className="icon-box">
                <div className="icon-list">
                  <div className="img-box">
                    <Image
                      src={'/images/sub/icon-gold-cut-template07.svg'}
                      alt=""
                      width={80}
                      height={80}
                    />
                  </div>
                  <p className="txt">복부</p>
                </div>
                <div className="icon-list">
                  <div className="img-box">
                    <Image
                      src={'/images/sub/icon-gold-cut-template08.svg'}
                      alt=""
                      width={80}
                      height={80}
                    />
                  </div>
                  <p className="txt">허벅지, 종아리</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* sub hero section start */}
      <div className={`tit-sec sub-hero-section`}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">골드제이 골드핏 프로그램</div>
          <div className="tit">빼고 조이고! 2 in 1 완성형 디자인</div>
          <p className="txt">
            스테로이드 없는 안전한 지방분해 골드컷 주사와 프리미엄 3D 리프팅 레비나스의 결합!<br/>
            슬림함과 탄력을 동시에 잡는 골드제이만의 완성형 복합 솔루션입니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-premium01.png'}
            alt=""
            width={1440}
            height={500}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-premium01-mob.png'}
            alt=""
            width={335}
            height={173}
          />
        </div>
      </div>
      {/* sub here section end */}
      <div className="gold-card-info-section">
        <div className="content">
        <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="tit">
                <span>지방흡입 수술 vs 지방흡입 주사</span><br/>
                지방흡입 주사로 수술보다<br/>
                간편하게 효과는 확실하게
              </div>
              <p className="txt">
                지방흡입은 숫자를 줄이지만 골드컷 주사는 눈바디를 바꿉니다.<br className="only-pc" />
                지방흡입주사는 체중보다 라인과 탄력을 중시하는 분께 추천드립니다.
              </p>
            </div>
          </div>
          <div className="right-box" data-aos="fade-up">
            <div className="white-box">
              <div className="tit-box"> 
                <div className="img-box">
                  <Image
                    src={'/images/sub/icon-gold-card-info01.svg'}
                    alt=""
                    width={60}
                    height={60}
                  />
                </div>
                <div className="tit">지방흡입 수술</div>
              </div>
              <div className="item-box">
                <div className="item-list">
                  <p className="txt">방법</p>
                  <div className="tit">절개를 동반한 수술</div>
                </div>
                <div className="item-list">
                  <p className="txt">효과</p>
                  <div className="tit">대량 지방 제거</div>
                </div>
                <div className="item-list">
                  <p className="txt">회복기간</p>
                  <div className="tit">수일~수주 회복 필요</div>
                </div>
                <div className="item-list">
                  <p className="txt">통증</p>
                  <div className="tit">마취·흉터·회복 부담 존재</div>
                </div>
              </div>
            </div>
            <div className="bg-box">
            <div className="tit-box"> 
                <div className="img-box">
                  <Image
                    src={'/images/sub/icon-gold-card-info02.svg'}
                    alt=""
                    width={60}
                    height={60}
                  />
                </div>
                <div className="tit">지방흡입 주사</div>
              </div>
              <div className="item-box">
                <div className="item-list">
                  <p className="txt">방법</p>
                  <div className="tit">비수술 주사 시술</div>
                </div>
                <div className="item-list">
                  <p className="txt">효과</p>
                  <div className="tit">국소 부위 군살 정리, 탄력 개선</div>
                </div>
                <div className="item-list">
                  <p className="txt">회복기간</p>
                  <div className="tit">짧음, 바로 일상 복귀 가능</div>
                </div>
                <div className="item-list">
                  <p className="txt">통증</p>
                  <div className="tit">낮음, 통증 적음</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* hands section start */}
      <div className="tit-sec hands-section" ref={handsSec}>
        <div className="tit-wrap small" data-aos="fade-up">
          <div className="sub-tit">Gold J Fat-Dissolving Solution Speciality</div>
          <div className="tit">
            골드제이 <br/>
            지방분해 솔루션의<br/>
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
      {/* skin recommended start */}
      <div className="con-1440 tit-sec skin-recommended-section">
        <div className="left-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Gold J Fat-Dissolving Solution</div>
            <div className="tit">골드컷 주사 이런 분들께 권장합니다.</div>
          </div>
          <div className="info-txt">
            <dl className="info-list">
              <dt className="num">1</dt>
              <dd className="txt">스테로이드 부작용으로 고생하신 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">2</dt>
              <dd className="txt">슬림한 얼굴 & 바디라인을 원하시는 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">3</dt>
              <dd className="txt">다이어트를 해도 특정 부위 살이 빠지지 않는 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">4</dt>
              <dd className="txt">수술 없이 간단한 시술로 개선하고 싶으신 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">5</dt>
              <dd className="txt">탄력 없이 늘어진 살이 고민이신 분</dd>
            </dl>
            <dl className="info-list">
              <dt className="num">6</dt>
              <dd className="txt">셀룰라이트가 고민이신 분</dd>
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
