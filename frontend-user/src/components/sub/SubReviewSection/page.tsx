'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useParams } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Link from 'next/link';
import { getBoardList } from '@/lib/api/board';
import { convertImageUrl } from '@/lib/utils/backend-image';

interface SubReviewSectionProps {
  category: string; // '시그니처 리프팅' | '시그니처 필러' | '에이지 리셋 솔루션' | '피부교정' | '골드컷'
}

export default function SubReviewSection({ category }: SubReviewSectionProps) {
  const [reviewList, setReviewList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const params = useParams();
  const locale = params.locale || 'ko';

  // BNF 데이터 조회
  useEffect(() => {
    const fetchReviews = async () => {
      setIsLoading(true);
      try {
        const response = await getBoardList({
          code: 'BNF',
          page: 1,
          itemsPerPage: 10,
          pagingLimit: 10,
          ...(category ? { category } : {}),
        });

        if (response.success && response.data) {
          setReviewList(response.data.items);
        } else {
          console.error('비포앤에프터 목록 조회 실패:', response.message);
          setReviewList([]);
        }
      } catch (error) {
        console.error('비포앤에프터 목록 조회 오류:', error);
        setReviewList([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();
  }, [category]);

  // attachments 파싱 함수
  const parseAttachments = (attachments: any): string[] => {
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

  return (
    <div className="tit-sec review-section">
      <div className="tit-wrap" data-aos="fade-up">
        <div className="sub-tit">Before & After</div>
      </div>
      <div className="content" data-aos="fade-up">
        <Swiper className="review-swiper" slidesPerView={'auto'}>
          {isLoading ? (
            <SwiperSlide className="review-list">
              <div style={{ width: 233, height: 233, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                로딩 중...
              </div>
            </SwiperSlide>
          ) : reviewList.length === 0 ? (
            <SwiperSlide className="review-list">
              <div style={{ width: 233, height: 233, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                등록된 비포앤에프터가 없습니다.
              </div>
            </SwiperSlide>
          ) : (
            reviewList.map((item) => {
              const attachments = parseAttachments(item.attachments);
              const beforeImage = item.thumbnail; // Before 이미지
              const afterImage = attachments[0] || null; // After 이미지 (첫 번째 attachment)

              return (
                <SwiperSlide
                  key={item.seq}
                  className={`review-list ${!isAuthLoading && isAuthenticated ? 'login' : ''}`}
                >
                  <button>
                    <div className="img-box">
                      <div className="before">
                        {beforeImage ? (
                          <img
                            src={convertImageUrl(beforeImage)}
                            alt={`${item.title} - Before`}
                            width={233}
                            height={233}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                            loading="lazy"
                          />
                        ) : (
                          <div style={{ width: 233, height: 233, backgroundColor: '#f0f0f0' }} />
                        )}
                      </div>
                      <div className="after">
                        {!isAuthLoading && !isAuthenticated && (
                          <div className="filter-txt">
                            <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                          </div>
                        )}
                        {afterImage ? (
                          <img
                            src={convertImageUrl(afterImage)}
                            alt={`${item.title} - After`}
                            width={233}
                            height={233}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                            loading="lazy"
                          />
                        ) : (
                          <div style={{ width: 233, height: 233, backgroundColor: '#f0f0f0' }} />
                        )}
                      </div>
                    </div>
                    <div className="info-box">
                      <div className="tit">{item.cate || category || '-'}</div>
                    </div>
                  </button>
                </SwiperSlide>
              );
            })
          )}
        </Swiper>
        <Link href={`/${locale}/review`} className="primary-btn big center">
          <span>비포 & 애프터 전체보기</span>
        </Link>
      </div>
    </div>
  );
}

