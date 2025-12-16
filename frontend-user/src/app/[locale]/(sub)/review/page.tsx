'use client';

// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import Image from 'next/image';
import Link from 'next/link';

// plugin
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export default function ReviewPage() {
  const isDevice = useDevice();

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <>
      <div className="before-after-section con-1440">
        <div className="tit-wrap">
          <div className="tit">
          자연스러운 변화를 만드는 골드제이의원의 <br className="only-pc" />
          보정없는 전후사진을 확인하세요.
          </div>
          <div className="img-box">
            <Image src={'/images/sub/img-sub-logo.svg'} alt="" width={120} height={120} />
          </div>
        </div>
        <div className="content">
          <div className="tab-btn-wrap">
            <button className="tab-btn active">전체</button>
            <button className="tab-btn">시그니처 리프팅</button>
            <button className="tab-btn">시그니처 필러</button>
            <button className="tab-btn">에이지 리셋 솔루션</button>
            <button className="tab-btn">피부교정</button>
            <button className="tab-btn">골드컷</button>
          </div>
        </div>
      </div>
    </>
  );
}
