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

export default function PromotionPage() {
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
      <div className="notice-sec type-gallery con-1440">
        {/* top area */}
        <div className="content">
          <div className="board-top">
            <p className="total-count">
              총 <span>3</span>건
            </p>

            <div className="search-wrap">
              <input type="text" className="search-input" placeholder="검색어를 입력해주세요" />
              <button type="button" className="search-btn"></button>
            </div>
          </div>

          {/* list */}
          <div className="board-wrap">
            <ul className="board-body">
              <li className="board-row">
                <Link href="#" className="col-list">
                  <div className="img-box">
                    <Image src={"/images/sub/img-promo-demo01.jpg"} alt="" width={440} height={440} />
                  </div>
                  <p className="txt">11월 금손 어벤져스</p>
                </Link>
              </li>
              <li className="board-row">
                <Link href="#" className="col-list">
                  <div className="img-box">
                    <Image src={"/images/sub/img-promo-demo02.jpg"} alt="" width={440} height={440} />
                  </div>
                  <p className="txt">에이지 리셋 솔루션 에이지 리셋 솔루션 에이지 리셋 솔루션 에이지 리셋 솔루션 에이지 리셋 솔루션 에이지 리셋 솔루션 에이지 리셋 솔루션 에이지 리셋 솔루션</p>
                </Link>
              </li>
              <li className="board-row">
                <Link href="#" className="col-list">
                  <div className="img-box">
                    <Image src={"/images/sub/img-promo-demo03.jpg"} alt="" width={440} height={440} />
                  </div>
                  <p className="txt">11월 금손 어벤져스</p>
                </Link>
              </li>
              <li className="board-row">
                <Link href="#" className="col-list">
                  <div className="img-box">
                    <Image src={"/images/sub/img-promo-demo01.jpg"} alt="" width={440} height={440} />
                  </div>
                  <p className="txt">11월 금손 어벤져스</p>
                </Link>
              </li>
              <li className="board-row">
                <Link href="#" className="col-list">
                  <div className="img-box">
                    <Image src={"/images/sub/img-promo-demo02.jpg"} alt="" width={440} height={440} />
                  </div>
                  <p className="txt">11월 금손 어벤져스</p>
                </Link>
              </li>
              <li className="board-row">
                <Link href="#" className="col-list">
                  <div className="img-box">
                    <Image src={"/images/sub/img-promo-demo03.jpg"} alt="" width={440} height={440} />
                  </div>
                  <p className="txt">11월 금손 어벤져스</p>
                </Link>
              </li>
            </ul>
          </div>

          <div className="pagination-wrap">
            <div className="prev-wrap">
              {/* 더이상 페이지 없을 때 disabled 클래스 */}
              <button className="prev more disabled"></button>
              <button className="prev"></button>
            </div>
            <div className="num-wrap">
              <button className="num active">1</button>
              <button className="num">2</button>
              <button className="num">3</button>
            </div>
            <div className="next-wrap">
              <button className="prev more"></button>
              <button className="prev"></button>
            </div>
          </div>
        </div>
      </div>
      {/* 상세 */}
      <div className="promo-detail-section con-1440">
        <div className="tit-wrap">
          <div className="tit">11월 금손 어벤져스 리투오 런칭</div>
          <p className="date">2025.11.10</p>
        </div>
        <div className="content">
          <div className="img-box">
            <Image src={"/images/sub/img-promo-detail-demo.jpg"} alt="" width={900} height={1080} />
          </div>
        </div>
        <button className="primary-btn big center">
          <span>목록보기</span>
        </button>
      </div>
    </>
  );
}
