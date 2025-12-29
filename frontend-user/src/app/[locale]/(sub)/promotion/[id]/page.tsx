'use client';

// hooks
import Image from 'next/image';

// plugin
import 'aos/dist/aos.css';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export default function PromotionDetailPage() {
  return (
    <>
      <div className="promo-detail-section con-1440">
        <div className="tit-wrap">
          <div className="tit">11월 금손 어벤져스 리투오 런칭</div>
          <p className="date">2025.11.10</p>
        </div>
        <div className="content">
          <div className="img-box">
            <Image src={'/images/sub/img-promo-detail-demo.jpg'} alt="" width={900} height={1080} quality={90} />
          </div>
        </div>
        <button className="primary-btn big center">
          <span>목록보기</span>
        </button>
      </div>
    </>
  );
}
