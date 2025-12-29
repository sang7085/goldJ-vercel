'use client';
import "./beforeAfterSec.scss"
import { use, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';
import Image from 'next/image';
import { useSmoothScrollTo } from '@/provider/lenisProvider';
import { useDevice } from '@/hooks/useDevice';

const galleryData = [
  {
    class: 'gallery-solution',
    after: '/images/common/img-after1-01.jpg',
    before: '/images/common/img-before1-01.jpg',
    tit: '시그니처 필러 (터치업키스)1',
  },
  {
    class: 'gallery-solution',
    after: '/images/common/img-after1-02.jpg',
    before: '/images/common/img-before1-02.jpg',
    tit: '시그니처 필러 (브라이트아이즈)',
  },
  {
    class: 'gallery-solution',
    after: '/images/common/img-after1-03.jpg',
    before: '/images/common/img-before1-03.jpg',
    tit: '시그니처 필러 (터치업키스)',
  },
  {
    class: 'gallery-solution',
    after: '/images/common/img-after1-03.jpg',
    before: '/images/common/img-before1-03.jpg',
    tit: '시그니처 필러 (터치업키스)',
  },
  {
    class: 'gallery-filler',
    after: '/images/common/img-after1-01.jpg',
    before: '/images/common/img-before1-01.jpg',
    tit: '시그니처 필러 (터치업키스)2',
  },
  {
    class: 'gallery-filler',
    after: '/images/common/img-after1-03.jpg',
    before: '/images/common/img-before1-03.jpg',
    tit: '시그니처 필러 (브라이트아이즈)',
  },
  {
    class: 'gallery-filler',
    after: '/images/common/img-after1-02.jpg',
    before: '/images/common/img-before1-02.jpg',
    tit: '시그니처 필러 (터치업키스)',
  },
  {
    class: 'gallery-filler',
    after: '/images/common/img-after1-02.jpg',
    before: '/images/common/img-before1-02.jpg',
    tit: '시그니처 필러 (터치업키스)',
  },
  {
    class: 'gallery-lifting',
    after: '/images/common/img-after1-02.jpg',
    before: '/images/common/img-before1-02.jpg',
    tit: '시그니처 필러 (터치업키스)3',
  },
  {
    class: 'gallery-lifting',
    after: '/images/common/img-after1-01.jpg',
    before: '/images/common/img-before1-01.jpg',
    tit: '시그니처 필러 (브라이트아이즈)',
  },
  {
    class: 'gallery-lifting',
    after: '/images/common/img-after1-03.jpg',
    before: '/images/common/img-before1-03.jpg',
    tit: '시그니처 필러 (터치업키스)',
  },
  {
    class: 'gallery-lifting',
    after: '/images/common/img-after1-03.jpg',
    before: '/images/common/img-before1-03.jpg',
    tit: '시그니처 필러 (터치업키스)',
  },
];

const tabData = [
  { tabTit: '모든 시술', filter: 'all' },
  { tabTit: '골드컷 지방분해 솔루션', filter: 'gallery-solution' },
  { tabTit: '시그니처 필러', filter: 'gallery-filler' },
  { tabTit: '시그니처 리프팅', filter: 'gallery-lifting' },
];

export default function BeforeAfterSec() {
  const swiperRef = useRef(null);
  const [activeTab, setActiveTab] = useState('all');
  const isDevice = useDevice();
  const smoothScrollTo = useSmoothScrollTo();

  const filteredGallery =
    activeTab === 'all' ? galleryData : galleryData.filter((item) => item.class === activeTab);

  useEffect(() => {
    swiperRef.current.swiper.slideTo(0, 0);
    swiperRef.current.swiper.autoplay.start();
  }, [filteredGallery]);

  return (
    <section className="before-after-sec">
      <h2 className="section-tit">Before & After</h2>
      <div className="be-af-con">
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Autoplay, Pagination]}
          slidesPerView="auto"
          spaceBetween={40}
          allowTouchMove={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
          observer={true}
          observeParents={true}
        >
          {filteredGallery.map((item, i) => (
            <>
              <SwiperSlide key={i}>
                <Link href="#">
                  <div className="img-box">
                    <div className="before-wrap">
                      <Image src={item.before} alt="" fill quality={90} />
                    </div>
                    <div className="after-wrap">
                      <div className="filter-txt">
                        골드제이의원은 의료법을 준수합니다. <br />
                        로그인 후 확인할 수 있습니다.
                      </div>
                      <Image src={item.after} alt="" fill quality={90} />
                    </div>
                  </div>
                  <div className="tit">{item.tit}</div>
                </Link>
              </SwiperSlide>
            </>
          ))}
        </Swiper>
      </div>
      <div className="tab-menu">
        {tabData.map((tab, i) => (
          <button
            key={i}
            className={`tab-list ${activeTab === tab.filter ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(tab.filter);
              // 버튼 클릭시 scrollTo
              const target = document.querySelector('.before-after-sec');
              if (target && isDevice === 'pc') {
                const top = target.getBoundingClientRect().top + window.pageYOffset;
                smoothScrollTo(top, {
                  duration: 1.2,
                  easing: 'easeOutQuad',
                });
              }
            }}
          >
            {tab.tabTit}
          </button>
        ))}
      </div>
      <Link href={"/ko/promotion"} className="primary-btn big center">
        <span>비포 & 애프터 전체보기</span>
      </Link>
    </section>
  );
}
