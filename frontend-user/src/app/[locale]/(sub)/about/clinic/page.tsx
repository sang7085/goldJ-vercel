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

const pencilTxt = [
  <>피부를 디자인하는 일은</>,
  <>단순히 주사나 장비를 다루는 것을 넘어섭니다.</>,
  <>환자 한 분 한 분의 개성과 가치를 읽어내고</>,
  <>모든 전문성을 헌신하여 가장 빛나는 순간을 설계합니다.</>,
];

const philImgs = [
  {
    img: "/images/sub/img-philsophy01.jpg",
    imgMob: "/images/sub/img-philsophy01-mob.jpg",
  },
  {
    img: "/images/sub/img-philsophy02.jpg",
    imgMob: "/images/sub/img-philsophy02-mob.jpg",
  },
  {
    img: "/images/sub/img-philsophy01.jpg",
    imgMob: "/images/sub/img-philsophy01-mob.jpg",
  },
  {
    img: "/images/sub/img-philsophy02.jpg",
    imgMob: "/images/sub/img-philsophy02-mob.jpg",
  },
];

const philTxt = [
  {
    num: "1",
    tit: "Gold Hyun Joo",
    hideTxt: <>골드제이는 빛나는 피부를 위해 이현주 원장님이<br className="only-pc" /> 직접 진단하고 노하우 기반의 맞춤 솔루션을 제공합니다.</> 
  },
  {
    num: "2",
    tit: "Give Joy",
    hideTxt: <>골드제이는 피부 변화를 통해 고객이 스스로를 사랑하고, <br className="only-pc" />행복한 삶을 누릴 수 있도록 돕습니다.</> 
  },
  {
    num: "3",
    tit: "Gift Justly",
    hideTxt: <>당신의 피부와 삶이 함께 빛나도록,<br className="only-pc" /> 골드제이는 아름다움의 진심을 선물합니다.</> 
  },
  {
    num: "4",
    tit: "Gold J Clinic",
    hideTxt: <>프리미엄 감각이 담긴 프라이빗 공간에서<br className="only-pc" /> 편안하고 안심할 수 있는 치료 환경을 제공합니다.</> 
  },
]

export default function ClinicPage() {
  const isDevice = useDevice();
  const swiperRef = useRef<any>(null);
  const hands = useRef<any>(null);

  // hands 관련
  const sectionRef = useRef<any>(null);
  const pin = useRef<any>(null);
  const liRefs = useRef<any>([]);
  const descRef = useRef<any>(null);

  // philsophy 관련
  const philsophySecRef = useRef<any>(null);
  const imgRefs = useRef<(HTMLElement | null)[]>([]);
  const infoRefs = useRef<(HTMLElement | null)[]>([]);

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // hands
  useEffect(() => {
    gsap.to(pin.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress * 100;
          const current = 100 - progress;
          pin.current.style.maskPosition = `${current}% 0%`;
          pin.current.style.webkitMaskPosition = `${current}% 0%`;
        },
      },
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    liRefs.current.forEach((el: HTMLLIElement | null, i: number) => {
      if (!el) return;
      tl.to(el,{
          duration: 1,
          maskPositionX: '0',
        }, i);
    });
  }, []);

  // philsophy 
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: philsophySecRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        // markers: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const total = imgRefs.current.length;
          const index = Math.floor(progress * total);
  
          infoRefs.current.forEach((el) => el?.classList.remove("active"));
          infoRefs.current[index]?.classList.add("active");
        }
      },
    });
    imgRefs.current.forEach((el, i) => {
      if (!el) return;
      tl.to(el, {
          duration: 1,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        }, i)
    });
  }, [])

  return (
    <>
      {/* sub intro section start */}
      <div className="tit-sec sub-intro-section">
        <div className="content" data-aos="fade-up">
          <div className="left-box">
            <div className="tit-wrap">
              <div className="sub-tit">Gold J Clinic</div>
              <div className="tit">금손의 섬세한 디자인을 더하다.</div>
              <p className="txt">
                아름다운은 기술이 아닌 ‘금손닥터의 섬세한 노하우'로 완성됩니다.
                <br className="only-pc" />
                골드제이는 ‘금손의료진'의 정교한 디자인으로 당신의 아름다움을{' '}
                <br className="only-pc" />
                다시 설계합니다.
              </p>
            </div>
          </div>
          <div className="right-box">
            <div className="img-box">
              <Image src={'/images/sub/img-clinic01.jpg'} alt="" width={976} height={600} priority />
            </div>
          </div>
        </div>
      </div>
      {/* sub intro section end */}
      {/* sub ability section start */}
      <div className="tit-sec ability-section">
        <div className="content">
          <div className="left-box">
            <div className="tit-wrap">
              <div className="tit">
                Gold J, 기술을 [ <span>사용</span> ]하는 곳이 아닌
                <br />
                기술을 [ <span>만드는</span> ] 닥터가 시술하는 곳입니다.
              </div>
            </div>
            <div className="swiper-con">
              <Swiper
                className="ability-swiper"
                slidesPerView={'auto'}
                loop={true}
                loopAdditionalSlides={2}
                modules={[Navigation]}
                navigation={{
                  nextEl: '.next-btn',
                  prevEl: '.prev-btn',
                }}
              >
                <SwiperSlide>
                  <div className="img-box">
                    <Image src={'/images/sub/img-ability01.jpg'} alt="" width={344} height={340} priority />
                  </div>
                  <div className="info-box">
                    <div className="tit">레스틸렌 선정 공식 자문위원</div>
                    <p className="txt">
                      국내 최신 경향을 선도합니다. 가장 정확하고 <br />
                      효과적인 시술법을 가장 먼저, 가장 정확하게 <br />
                      적용하는 기술 리더십을 보유합니다.
                    </p>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="img-box">
                    <Image src={'/images/sub/img-ability02.jpg'} alt="" width={344} height={340} priority />
                  </div>
                  <div className="info-box">
                    <div className="tit">하이드라페이셜 공식 키닥터</div>
                    <p className="txt">
                      세계적인 필러 브랜드로부터 기술력과 안전성을 <br />
                      공식적으로 인정받았습니다.
                      <br />
                      최고 권위의 자문 경험은 곧 환자에게 적용되는 <br />
                      최고 수준의 안전 기준입니다.
                    </p>
                  </div>
                </SwiperSlide>
              </Swiper>
              <div className="swiper-btn">
                <button className="next-btn ability-btn"></button>
                <button className="prev-btn ability-btn"></button>
              </div>
            </div>
          </div>
          <div className="right-box">
            <div className="img-box">
              <Image src={'/images/sub/img-ability-doctor.png'} alt="" width={508} height={818} priority />
            </div>
          </div>
        </div>
      </div>
      {/* sub ability section end */}
      {/* sub heritage section start */}
      <div className="tit-sec heritage-section">
        <div className="left-box">
          <div className="tit-wrap">
            <div className="sub-tit">The Heritage of Gold J Expertise</div>
            <div className="tit">Gold J 노하우의 원천</div>
            <p className="txt">
              전문성을 완성한 세 가지의 핵심 경력 <br />
              키닥터의 섬세함은 오랜 경험과 체계적인 <br />
              시스템 위에서 완성됩니다.
            </p>
          </div>
        </div>
        <div className="right-box">
          <Image
            className="only-pc"
            src={'/images/sub/img-heritage.png'}
            alt=""
            width={954}
            height={344}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-heritage-mob.png'}
            alt=""
            width={240}
            height={666}
          />
        </div>
      </div>
      {/* sub heritage section end */}
      {/* sub letter section start */}
      <div className="letter-section" ref={sectionRef}>
        <div className="content">
          <div className="letter-img-box">
            <Image src={'/images/sub/img-letter-bg.png'} alt="" width={1090} height={739} priority />
          </div>
          <div className="letter-wrap">
            <div className="img-box">
              <img src="/images/common/img-hands-on.png" alt="" className="path-out" ref={pin} />
              <img src="/images/common/img-hands-off.png" alt="" />
            </div>
            <div className="hr"></div>
            <ul className="path-txt">
              {pencilTxt.map((txt, i) => (
                <li key={i} ref={(el) => void (liRefs.current[i] = el)}>
                  {txt}
                </li>
              ))}
            </ul>
            <div className="desc" ref={descRef}>골드제이 의료진 일동</div>
          </div>
        </div>
      </div>
      {/* sub letter section end */}
      {/* sub Philsophy section start */}
      <div className="philsophy-section" ref={philsophySecRef}>
        <div className="content">
          <div className="left-box">
            <div className="img-scrub">
              {philImgs.map((item, i) => (
                <div className="img-box" key={i} ref={(el) => void (imgRefs.current[i] = el)}>
                  <Image className="only-pc" src={item.img} alt="" width={849} height={944}/>
                  <Image className="only-mob" src={item.imgMob} alt="" width={375} height={678}/>
                </div>
              ))}
            </div>
          </div>
          <div className="right-box">
            <div className="tit-wrap">
              <div className="sub-tit">Gold J’s Philsophy</div>
              <div className="tit">골드제이의 철학</div>
              <p className="txt">고객의 삶을 빛내는 네 가지 약속</p>
            </div>
            <ul className="info-wrap">
              {philTxt.map((item, i) => (
                <li className={`info-list ${i === 0 ? "active" : ""}`} key={i} ref={(el) => void (infoRefs.current[i] = el)}>
                  <div className="num-tit">
                    <div className="num">{item.num}</div>
                    <div className="tit">{item.tit}</div>
                  </div>
                  <div className="hide-txt">{item.hideTxt}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {/* sub Philsophy section end */}
    </>
  );
}
