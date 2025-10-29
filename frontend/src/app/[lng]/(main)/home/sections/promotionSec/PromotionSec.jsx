'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

export default function HandsSec() {
  const sectionRef = useRef([]);
  const listRefs = useRef([]);

  const listData = [
    {
      img: '/images/common/img-promo02.jpg',
    },
    {
      img: '/images/common/img-promo02.jpg',
    },
    {
      img: '/images/common/img-promo02.jpg',
    },
  ];

  useEffect(() => {
    const tl = gsap.timeline({ paused: true });

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      markers: true,
      onUpdate: (self) => {
        if (self.progress >= 0.3 && !tl.isActive()) {
          tl.play();
        } else if (self.progress < 0.3 && tl.progress() > 0) {
          tl.reverse();
        }
      },
    });

    gsap.set(listRefs.current, {
      xPercent: -50,
      yPercent: -50,
    });
    gsap.set(listRefs.current[0], {
      rotate: -10,
    });
    gsap.set(listRefs.current[2], {
      rotate: 10,
    });

    tl.to(listRefs.current[0], {
      rotate: 0,
      left: '0',
      xPercent: 0,
      ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
    });
    tl.to(
      listRefs.current[1],
      {
        left: '50%',
        ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
      },
      '<'
    );
    tl.to(
      listRefs.current[2],
      {
        rotate: 0,
        left: 'unset',
        right: '0',
        xPercent: 0,
        ease: 'cubic-bezier(0.25, 1.5, 0.5, 1)',
      },
      '<'
    );
  }, []);

  return (
    <section className="promotion-sec" ref={sectionRef}>
      <div className="promo-info">
        <div className="promo-tit-wrap">
          <h2 className="promo-tit">Gold J Promotion</h2>
          <h3 className="promo-sub-tit">골드제이가 엄선한 특별한 프로그램을 소개합니다</h3>
        </div>
        <div className="promo-list-wrap">
          {listData.map((list, i) => (
            <div className="promo-list" ref={(el) => (listRefs.current[i] = el)} key={i}>
              <Link href="#">
                <div className="img-box">
                  <img src={list.img} alt="" />
                </div>
              </Link>
            </div>
          ))}
        </div>
        <div className="promo-txt">
          <img src="/images/common/img-promo-section-tit.svg" alt="" />
        </div>
      </div>
    </section>
  );
}
