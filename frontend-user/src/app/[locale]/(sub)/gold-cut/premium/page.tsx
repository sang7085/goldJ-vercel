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

export default function PremiumPage() {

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
  
          lists.forEach(el => el.classList.remove('active'));
          lists[1]?.classList.add('active');
        } else {
          sticky?.classList.remove('active');
  
          lists.forEach(el => el.classList.remove('active'));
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
              <div className="content">
                <div className="tit-wrap">
                  <div className="sub-tit">골드제이 금손 의료진, </div>
                  <div className="tit">세심하게 나의 몸을 디자인하다</div>
                  <p className="txt">
                    아무리 노력해도 빠지지 않는 정체된 체형과 무너진 라인으로 고민이신가요?<br className="only-pc" />
                    식단과 운동으로도 해결되지 않는 특정 부위의 군살(지방)과 떨어진 탄력은 <br className="only-pc" />
                    전문적인 솔루션이 필요합니다.
                  </p>
                </div>
                <div className="info-box">
                  <div className="img-box">
                    <Image src={'/images/sub/img-gold-intro01.png'} alt="" width={488} height={300} />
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
                    스테로이드 성분 없이 안전하게 완성된 골드제이의 골드컷 주사는 단순한 체중 감소가 <br className="only-pc" /> 
                    아닌 고객이 가장 원하는 특정 부위의 지방 세포만을 정교하게 타겟하여 매끄러운 <br className="only-pc" />
                    바디 라인을 디자인하는 프리미엄 지방분해 솔루션입니다.
                  </p>
                </div>
                <div className="info-box">
                  <div className="card-list">
                    <div className="img-box">
                      <Image src={'/images/sub/icon-gold-cut01.svg'} alt="" width={60} height={60} />
                    </div>
                    <p className="txt">1:1 맞춤 상담으로<br/> 내 얼굴과 체형에<br/> 맞는 시술 디자인</p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image src={'/images/sub/icon-gold-cut02.svg'} alt="" width={60} height={60} />
                    </div>
                    <p className="txt">No 스테로이드,<br/> No PPC로 우수한<br/> 안전성</p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image src={'/images/sub/icon-gold-cut03.svg'} alt="" width={60} height={60} />
                    </div>
                    <p className="txt">수술없이<br/> 반영구적인<br/> 지방세포 파괴</p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image src={'/images/sub/icon-gold-cut04.svg'} alt="" width={60} height={60} />
                    </div>
                    <p className="txt">시술 후<br/> 붓기, 통증<br/> 최소화</p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image src={'/images/sub/icon-gold-cut05.svg'} alt="" width={60} height={60} />
                    </div>
                    <p className="txt">지방 사이즈<br />감소</p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image src={'/images/sub/icon-gold-cut06.svg'} alt="" width={60} height={60} />
                    </div>
                    <p className="txt">피부 탄력,<br />리프팅 효과</p>
                  </div>
                  <div className="card-list">
                    <div className="img-box">
                      <Image src={'/images/sub/icon-gold-cut07.svg'} alt="" width={60} height={60} />
                    </div>
                    <p className="txt">얼굴 바디<br />전체 시술 가능</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="float-item">
            <div className="img-box">
              <Image src={"/images/sub/img-gold-float02.jpg"} alt="" width={460} height={600} />
            </div>
            <div className="img-box">
              <Image src={"/images/sub/img-gold-float01.jpg"} alt="" width={460} height={600} />
            </div>
          </div>
        </div>
      </div>
      {/* gold cut intro section start */}
    </>
  );
}
