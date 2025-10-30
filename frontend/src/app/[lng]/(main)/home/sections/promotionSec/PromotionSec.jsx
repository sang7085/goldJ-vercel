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

export default function HandsSec({ isDevice }) {
  const swiperRef = useRef(null);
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
    if (!isDevice) return;
    const tl = gsap.timeline({ paused: true });
    const slides = document.querySelectorAll('.promo-list');
    
    if (isDevice === "pc" || isDevice === "tablet") {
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

      if(isDevice === "pc") {
        gsap.set(slides, { left: "50%", top: "50%", xPercent: -50, yPercent: -50 });
        gsap.set(slides[0], { rotate: -10 });
        tl.to(slides[0], {
          rotate: 0,
          left: '32.5rem',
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
            right: '32.5rem',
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
      } else if (isDevice === "tablet") {
        gsap.set(slides, { left: "50%", top: "50%", xPercent: -50, yPercent: -50 });
        gsap.set(slides[0], { rotate: -10 });
        gsap.set(slides[2], { rotate: 10 });
  
        tl.to(slides[0], {
          rotate: 0,
          left: '17%',
          top: '50%',
          xPercent: 0,
          ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
        });
        tl.to(slides[1],{
            left: '50%',
            top: '50%',
            ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
          },'<');
        tl.to(slides[2],{
            rotate: 0,
            left: 'unset',
            top: '50%',
            right: '17%',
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
    }

  }, [isDevice]);

  return (
    <section className="promotion-sec" ref={sectionRef}>
      <div className="promo-info">
        <div className="promo-tit-wrap" ref={promoTit}>
          <h2 className="promo-tit">Gold J Promotion</h2>
          <h3 className="promo-sub-tit">골드제이가 엄선한 특별한 프로그램을 소개합니다</h3>
        </div>
        <div className="promo-list-wrap">
          <Swiper
            key={isDevice}
            onSwiper={(swiper) => {
              // swiper.slideToLoop(1, 0);
            }}
            modules={[Navigation, Autoplay]}
            spaceBetween={isDevice === "mobile" ? 14 : 0}
            centeredSlides={isDevice === "mobile" ? true : false}
            // initialSlide={1} // 버그있음
            slidesPerView="auto"
            loop={isDevice === "mobile"}
            autoplay={isDevice === "mobile"}
            allowTouchMove={isDevice === "mobile"}
            // navigation={isDevice === "mobile" ? { prevEl: '.swiper-prev', nextEl: '.swiper-next' } : false}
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
