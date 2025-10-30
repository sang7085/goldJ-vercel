'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';

export default function HandsSec({ isMobile }) {
  const once = useRef(false);
  const sectionRef = useRef([]);
  const promoTit = useRef();
  const promoTxt = useRef();

  const listData = [
    {
      img: '/images/common/img-promo01.jpg',
      tit: '에이지 리셋 솔루션',
      date: '2025.090.1~',
    },
    {
      img: '/images/common/img-promo02.jpg',
      tit: '에이지 리셋 솔루션',
      date: '2025.090.1~',
    },
    {
      img: '/images/common/img-promo03.jpg',
      tit: '에이지 리셋 솔루션',
      date: '2025.090.1~',
    },
  ];

  useEffect(() => {
    if (isMobile === null || once.current) return;
    once.current = true;

    const tl = gsap.timeline({ paused: true });
    const slides = document.querySelectorAll('.promo-list');
    
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (self.progress >= 0.5 && !tl.isActive()) {
          tl.play();
        } else if (self.progress < 0.5 && tl.progress() > 0) {
          tl.reverse();
        }
      },
    });
    
    if(isMobile) {
      console.log("mobile")

    } else {
      console.log("pc")
      gsap.set(slides, { xPercent: -50, yPercent: -50 });
      gsap.set(slides[0], { rotate: -10 });
      gsap.set(slides[2], { rotate: 10 });
    
      tl.to(slides[0], {
        rotate: 0,
        left: '0',
        top: '60%',
        xPercent: 0,
        ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
      });
      tl.to(slides[1],{
          left: '50%',
          top: '60%',
          ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
        },'<');
      tl.to(slides[2],{
          rotate: 0,
          left: 'unset',
          top: '60%',
          right: '0',
          xPercent: 0,
          ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
        },'<');
      tl.to(
        promoTxt.current,
        {
          opacity: 0,
          ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
        },
        '<'
      );
      tl.to(
        promoTxt.current,
        {
          opacity: 0,
          ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
        },
        '<'
      );
      tl.to(
        promoTit.current,
        {
          opacity: 1,
          ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
        },
        '<'
      );
    }

  }, [isMobile]);

  return (
    <section className="promotion-sec" ref={sectionRef}>
      <div className="promo-info">
        <div className="promo-tit-wrap" ref={promoTit}>
          <h2 className="promo-tit">Gold J Promotion</h2>
          <h3 className="promo-sub-tit">골드제이가 엄선한 특별한 프로그램을 소개합니다</h3>
        </div>
        <div className="promo-list-wrap">
          <Swiper
            key={isMobile ? 'mobile' : 'pc'}
            modules={[Navigation, Autoplay]}
            spaceBetween={10}
            slidesPerView="auto"
            // loop={isMobile}
            // autoplay={isMobile ? { delay: 2500, disableOnInteraction: false } : false}
            allowTouchMove={isMobile}
            navigation={isMobile ? { prevEl: '.swiper-prev', nextEl: '.swiper-next' } : false}
          >
            {listData.map((list, i) => (
              <SwiperSlide className="promo-list" key={i}>
                <Link href="#">
                  <div className="img-box">
                    <img src={list.img} alt="" />
                  </div>
                  <div className="hover-info">
                    <h3 className="tit">{list.tit}</h3>
                    <p className="date">{list.date}</p>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="promo-txt" ref={promoTxt}>
          <img src="/images/common/img-promo-section-tit.svg" alt="" />
        </div>
      </div>
    </section>
  );
}
