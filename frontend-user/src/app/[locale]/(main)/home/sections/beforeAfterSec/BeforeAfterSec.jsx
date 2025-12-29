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
import { useAuth } from '@/hooks/useAuth';
import { useParams } from 'next/navigation';
import { getBoardList } from '@/lib/api/board';
import { convertImageUrl } from '@/lib/utils/backend-image';

// 탭 필터와 카테고리 매핑
const categoryMap = {
  'all': '',
  'gallery-solution': '골드컷',
  'gallery-filler': '시그니처 필러',
  'gallery-lifting': '시그니처 리프팅',
};

// const galleryData = [
//   {
//     class: 'gallery-solution',
//     after: '/images/common/img-after1-01.jpg',
//     before: '/images/common/img-before1-01.jpg',
//     tit: '시그니처 필러 (터치업키스)1',
//   },
//   {
//     class: 'gallery-solution',
//     after: '/images/common/img-after1-02.jpg',
//     before: '/images/common/img-before1-02.jpg',
//     tit: '시그니처 필러 (브라이트아이즈)',
//   },
//   {
//     class: 'gallery-solution',
//     after: '/images/common/img-after1-03.jpg',
//     before: '/images/common/img-before1-03.jpg',
//     tit: '시그니처 필러 (터치업키스)',
//   },
//   {
//     class: 'gallery-solution',
//     after: '/images/common/img-after1-03.jpg',
//     before: '/images/common/img-before1-03.jpg',
//     tit: '시그니처 필러 (터치업키스)',
//   },
//   {
//     class: 'gallery-filler',
//     after: '/images/common/img-after1-01.jpg',
//     before: '/images/common/img-before1-01.jpg',
//     tit: '시그니처 필러 (터치업키스)2',
//   },
//   {
//     class: 'gallery-filler',
//     after: '/images/common/img-after1-03.jpg',
//     before: '/images/common/img-before1-03.jpg',
//     tit: '시그니처 필러 (브라이트아이즈)',
//   },
//   {
//     class: 'gallery-filler',
//     after: '/images/common/img-after1-02.jpg',
//     before: '/images/common/img-before1-02.jpg',
//     tit: '시그니처 필러 (터치업키스)',
//   },
//   {
//     class: 'gallery-filler',
//     after: '/images/common/img-after1-02.jpg',
//     before: '/images/common/img-before1-02.jpg',
//     tit: '시그니처 필러 (터치업키스)',
//   },
//   {
//     class: 'gallery-lifting',
//     after: '/images/common/img-after1-02.jpg',
//     before: '/images/common/img-before1-02.jpg',
//     tit: '시그니처 필러 (터치업키스)3',
//   },
//   {
//     class: 'gallery-lifting',
//     after: '/images/common/img-after1-01.jpg',
//     before: '/images/common/img-before1-01.jpg',
//     tit: '시그니처 필러 (브라이트아이즈)',
//   },
//   {
//     class: 'gallery-lifting',
//     after: '/images/common/img-after1-03.jpg',
//     before: '/images/common/img-before1-03.jpg',
//     tit: '시그니처 필러 (터치업키스)',
//   },
//   {
//     class: 'gallery-lifting',
//     after: '/images/common/img-after1-03.jpg',
//     before: '/images/common/img-before1-03.jpg',
//     tit: '시그니처 필러 (터치업키스)',
//   },
// ];

const tabData = [
  { tabTit: '모든 시술', filter: 'all' },
  { tabTit: '골드컷 지방분해 솔루션', filter: 'gallery-solution' },
  { tabTit: '시그니처 필러', filter: 'gallery-filler' },
  { tabTit: '시그니처 리프팅', filter: 'gallery-lifting' },
];

export default function BeforeAfterSec() {
  const swiperRef = useRef(null);
  const [activeTab, setActiveTab] = useState('all');
  const [galleryData, setGalleryData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const isDevice = useDevice();
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const params = useParams();
  const locale = params.locale || 'ko';
  const smoothScrollTo = useSmoothScrollTo();

  // BNF 데이터 조회
  useEffect(() => {
    const fetchBeforeAfter = async () => {
      setIsLoading(true);
      try {
        const category = categoryMap[activeTab] || '';
        const response = await getBoardList({
          code: 'BNF',
          page: 1,
          itemsPerPage: 20, // 충분한 데이터 가져오기
          pagingLimit: 10,
          ...(category ? { category } : {}),
        });

        if (response.success && response.data) {
          setGalleryData(response.data.items);
        } else {
          console.error('비포앤에프터 목록 조회 실패:', response.message);
          setGalleryData([]);
        }
      } catch (error) {
        console.error('비포앤에프터 목록 조회 오류:', error);
        setGalleryData([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBeforeAfter();
  }, [activeTab]);

  // attachments 파싱 함수
  const parseAttachments = (attachments) => {
    if (!attachments) return [];
    if (Array.isArray(attachments)) return attachments;
    if (typeof attachments === 'string') {
      try {
        const parsed = JSON.parse(attachments);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
    return [];
  };

  const filteredGallery = galleryData;

  // const filteredGallery =
  //   activeTab === 'all' ? galleryData : galleryData.filter((item) => item.class === activeTab);

  useEffect(() => {
    if (swiperRef.current?.swiper && filteredGallery.length > 0) {
      swiperRef.current.swiper.slideTo(0, 0);
      swiperRef.current.swiper.autoplay.start();
    }
    // swiperRef.current.swiper.slideTo(0, 0);
    // swiperRef.current.swiper.autoplay.start();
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
          {isLoading ? (
            <SwiperSlide>
              <div style={{ width: 720, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                로딩 중...
              </div>
            </SwiperSlide>
          ) : filteredGallery.length === 0 ? (
            <SwiperSlide>
              <div style={{ width: 720, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                등록된 비포앤에프터가 없습니다.
              </div>
            </SwiperSlide>
          ) : (
            filteredGallery.map((item) => {
              const attachments = parseAttachments(item.attachments);
              const beforeImage = item.thumbnail; // Before 이미지
              const afterImage = attachments[0] || null; // After 이미지 (첫 번째 attachment)
              
              return (
                <SwiperSlide key={item.seq} className={!isAuthLoading && isAuthenticated ? 'login' : ''}>
                  <Link href={`/${locale}/review`}>
                    <div className="img-box">
                      <div className="before-wrap">
                        {beforeImage ? (
                          <img
                            src={convertImageUrl(beforeImage)}
                            alt={`${item.title} - Before`}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                            loading="lazy"
                          />
                        ) : (
                          <div style={{ width: '100%', height: '100%', backgroundColor: '#f0f0f0' }} />
                        )}
                      </div>
                      <div className="after-wrap">
                        {!isAuthLoading && !isAuthenticated && (
                          <div className="filter-txt">
                            골드제이의원은 의료법을 준수합니다. <br />
                            로그인 후 확인할 수 있습니다.
                          </div>
                        )}
                        {afterImage ? (
                          <img
                            src={convertImageUrl(afterImage)}
                            alt={`${item.title} - After`}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                            loading="lazy"
                          />
                        ) : (
                          <div style={{ width: '100%', height: '100%', backgroundColor: '#f0f0f0' }} />
                        )}
                      </div>
                    </div>
                    <div className="tit">{item.cate || item.title}</div>
                  </Link>
                </SwiperSlide>
              );
            })
          )}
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
