'use client';
import "./promotionSec.scss"
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';
import Image from 'next/image';
import { useDevice } from '@/hooks/useDevice';

export default function HandsSec({}) {
  const swiperRef = useRef(null);
  const sectionRef = useRef([]);
  const promoTit = useRef();
  const promoTxt = useRef();
  const isDevice = useDevice();

  const listData = [
    {
      img: '/images/common/img-promo01.jpg',
      tit: '에이지 리셋 솔루션',
      date: '2025.09.01~',
    },
    {
      img: '/images/common/img-promo02.jpg',
      tit: '에이지 리셋 솔루션',
      date: '2025.09.01~',
    },
    {
      img: '/images/common/img-promo03.jpg',
      tit: '에이지 리셋 솔루션',
      date: '2025.09.01~',
    },
  ];

  useEffect(() => {
    if (!isDevice) return;
    const tl = gsap.timeline({ paused: true });
    const slides = document.querySelectorAll('.promo-list');
    const promoWrap = document.querySelector('.promo-list-wrap');

    if (isDevice === 'pc' || isDevice === 'tablet') {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          if (self.progress >= 0.5 && !tl.isActive()) {
            promoWrap.classList.add('active');
            tl.play();
          } else if (self.progress < 0.5 && tl.progress() > 0) {
            tl.reverse();
            promoWrap.classList.remove('active');
          }
        },
      });

      if (isDevice === 'pc') {
        gsap.set(slides, { left: '50%', top: '50%', xPercent: -50, yPercent: -50 });
        gsap.set(slides[0], { rotate: -10 });
        gsap.set(slides[2], { rotate: 10 });
        tl.to(slides[0], {
          rotate: 0,
          left: '23rem',
          top: '60%',
          xPercent: 0,
          ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
        });
        tl.to(
          slides[1],
          {
            left: '50%',
            top: '60%',
            ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
          },
          '<'
        );
        tl.to(
          slides[2],
          {
            rotate: 0,
            left: 'unset',
            top: '60%',
            right: '23rem',
            xPercent: 0,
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
      } else if (isDevice === 'tablet') {
        gsap.set(slides, { left: '50%', top: '50%', xPercent: -50, yPercent: -50 });
        gsap.set(slides[0], { rotate: -10 });
        gsap.set(slides[2], { rotate: 10 });

        tl.to(slides[0], {
          rotate: 0,
          left: '13%',
          top: '50%',
          xPercent: 0,
          ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
        });
        tl.to(
          slides[1],
          {
            left: '50%',
            top: '50%',
            ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
          },
          '<'
        );
        tl.to(
          slides[2],
          {
            rotate: 0,
            left: 'unset',
            top: '50%',
            right: '13%',
            xPercent: 0,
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
      } else {
        gsap.set(promoTit.current, { opacity: 1 });
      }
    }
  }, [isDevice]);

  return (
    <section className="promotion-sec" ref={sectionRef}>
      <div className="promo-info">
        <div className="promo-tit-wrap" ref={promoTit}>
          <div className="promo-tit">Gold J Promotion</div>
          <div className="promo-sub-tit">골드제이가 엄선한 특별한 프로그램을 소개합니다</div>
        </div>
        <div className="promo-list-wrap">
          <Swiper
            key={isDevice}
            // swiper loop clone
            onSwiper={(swiper) => {
              // swiper.params.loopedSlides = 3;
              // swiper.params.loopAdditionalSlides = 0;
              // swiper.update();
              // swiper.loopDestroy();
              // swiper.loopCreate();
              swiper.pagination.init();
              swiper.pagination.render();
              swiper.pagination.update();
              swiper.slideToLoop(1, 0);
            }}
            modules={[Navigation, Autoplay, Pagination]}
            spaceBetween={isDevice === 'mobile' ? 14 : 0}
            centeredSlides={isDevice === 'mobile' ? true : false}
            slidesPerView="auto"
            loop={isDevice === 'mobile'}
            allowTouchMove={isDevice === 'mobile'}
            pagination={
              isDevice === 'mobile' ? { clickable: true, el: '.custom-pagination' } : false
            }
            // pagination={{clickable: true, el: ".custom-pagination"}}
            // autoplay={{
            //   delay: 3000,
            //   disableOnInteraction: false,
            // }}
          >
            {listData.map((list, i) => {
              return (
                <SwiperSlide className="promo-list" key={i}>
                  <Link href="#">
                    <div className="img-box vertical">
                      <Image src={list.img} alt="" fill quality={90} />
                    </div>
                    <div className="hover-info">
                      <div className="tit">{list.tit}</div>
                      <p className="date">{list.date}</p>
                    </div>
                  </Link>
                </SwiperSlide>
              );
            })}
            <div className="custom-pagination"></div>
          </Swiper>
        </div>
        <div className="promo-txt" ref={promoTxt}>
          <Image src="/images/common/img-promo-section-tit.svg" alt="" fill quality={90} />
        </div>
      </div>
    </section>
  );
}
