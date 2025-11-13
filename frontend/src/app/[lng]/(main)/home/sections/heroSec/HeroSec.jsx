'use client';
import { use, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useDevice } from '@/provider/lenisProvider';

export default function HeroSection() {
  return (
    <section className="hero-sec">
      <div className="img-box">
        <div className="hero-item">
          <img src="/images/common/img-intro-01.png" alt="" />
        </div>
        <div className="hero-item">
          <img src="/images/common/img-intro-02.png" alt="" />
        </div>
        <div className="hero-item">
          <img src="/images/common/img-intro-03.png" alt="" />
        </div>
        <div className="hero-item">
          <img src="/images/common/img-intro-04.png" alt="" />
        </div>
        <div className="hero-item">
          <img src="/images/common/img-intro-05.png" alt="" />
        </div>
        <div className="hero-item">
          <img src="/images/common/img-intro-main.png" alt="" />
        </div>
      </div>
      <div className="img-box">
        <div className="hero-sketch">
          <p className="txt">Timeless Beauty</p>
          {/* <img src="/images/common/img-intro-sketch01.svg" alt="" /> */}
        </div>
        <div className="hero-sketch">
          <p className="txt">Touch-up Kiss</p>
          {/* <img src="/images/common/img-intro-sketch03.svg" alt="" /> */}
        </div>
        <div className="hero-sketch">
          <p className="txt">Bright Eyes</p>
          {/* <img src="/images/common/img-intro-sketch04.svg" alt="" /> */}
        </div>
      </div>
      <div className="info-wrap">
        <div className="sketch-txt">
          <p className="sub-tit">Timeless Beauty, Crafted by Experts </p>
          {/* <img src="/images/common/img-intro-sketch02.svg" alt="" /> */}
        </div>
        <div className="tit">
          가장 섬세한 두 부위, <br />
          <span>입술과 눈밑</span>에서 시작된 장인정신
        </div>
        <div className="txt">
          자연스러운 아름다움은 자신감 있는 삶을 만듭니다. <br className="only-pc" />
          골드제이의원은 내원하시는 모든 분들의 개성을 존중하며, <br className="only-pc" />
          섬세한 손길과 정직한 진료로 진정성 있는 아름다움을 완성합니다.
        </div>
        <Link href="#" className="primary-btn big">
          <span>About Gold J</span>
        </Link>
      </div>
    </section>
  );
}
