'use client';

// hooks
import { useEffect, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

// API & Utils
import { getBoardList, BoardData } from '@/lib/api/board';
import { convertImageUrl } from '@/lib/utils/backend-image';
import Pagination from '@/components/common/Pagination';

// 카테고리 매핑
const categoryMap: Record<string, string> = {
  '전체': '',
  '시그니처 리프팅': '시그니처 리프팅',
  '시그니처 필러': '시그니처 필러',
  '에이지 리셋 솔루션': '에이지 리셋 솔루션',
  '피부교정': '피부교정',
  '골드컷': '골드컷',
};

const tabs = [
  '전체',
  '시그니처 리프팅',
  '시그니처 필러',
  '에이지 리셋 솔루션',
  '피부교정',
  '골드컷',
];

export default function ReviewPage() {
  const isDevice = useDevice();
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const [reviewList, setReviewList] = useState<BoardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    itemsPerPage: 9,
    pagingLimit: 10,
  });

  // URL에서 쿼리 파라미터 읽기
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const currentCategory = searchParams.get('category') || '';
  
  // activeTab 계산 (category에 맞는 탭 인덱스)
  const activeTab = currentCategory 
    ? tabs.findIndex(tab => categoryMap[tab] === currentCategory)
    : 0;
  
  // activeTab이 -1이면 0으로 설정
  const currentActiveTab = activeTab >= 0 ? activeTab : 0;

  // 리뷰 목록 조회
  useEffect(() => {
    const fetchReviews = async () => {
      setIsLoading(true);
      try {
        const response = await getBoardList({
          code: 'BNF',
          page: currentPage,
          itemsPerPage: isDevice === 'mobile' ? 3 : 9, // mobile은 3개, pc는 9개
          pagingLimit: 10,
          ...(currentCategory ? { category: currentCategory } : {}),
        });

        if (response.success && response.data) {
          setReviewList(response.data.items);
          setPagination(response.data.pagination);
        } else {
          console.error('리뷰 목록 조회 실패:', response.message);
          setReviewList([]);
        }
      } catch (error) {
        console.error('리뷰 목록 조회 오류:', error);
        setReviewList([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();
  }, [currentPage, currentCategory, isDevice]);

  // 탭 변경 핸들러
  const handleTabChange = (index: number) => {
    const params = new URLSearchParams(searchParams.toString());
    const tabKey = tabs[index];
    if (!tabKey) return;
    
    const category = categoryMap[tabKey] || '';
    
    if (category) {
      params.set('category', category);
    } else {
      params.delete('category');
    }
    params.set('page', '1'); // 탭 변경 시 첫 페이지로 이동
    router.push(`${pathname}?${params.toString()}`);
  };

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
    <>
      <div className="before-after-section con-1440">
        <div className="tit-wrap">
          <div className="tit">
            자연스러운 변화를 만드는 골드제이의원의 <br className="only-pc" />
            보정없는 전후사진을 확인하세요.
          </div>
          <div className="img-box">
            <Image src={'/images/sub/img-sub-logo.svg'} alt="" width={120} height={120} quality={90} />
          </div>
        </div>
        <div className="content">
          <div className="tab-btn-wrap">
            {tabs.map((tab, i) => (
              <button
                key={i}
                className={`tab-btn ${currentActiveTab === i ? 'active' : ''}`}
                onClick={() => handleTabChange(i)}
              >
                {tab}
              </button>
            ))}
          </div>
          {/* pc는 최대 9개 mobile은 3개 입니다 */}
          {isLoading ? (
            <div className="tab-panel">
              <div className="tab-list">
                <div className="con">
                  <p>로딩 중...</p>
                </div>
              </div>
            </div>
          ) : reviewList.length === 0 ? (
            <div className="tab-panel">
              <div className="tab-list">
                <div className="con">
                  <p>등록된 리뷰가 없습니다.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="tab-panel">
              {reviewList.map((item) => {
                const attachments = parseAttachments(item.attachments);
                const beforeImage = item.thumbnail; // Before 이미지
                const afterImage = attachments[0] || null; // After 이미지 (첫 번째 attachment)
                
                return (
                  <div key={item.seq} className="tab-list">
                    <div className="con">
                      <div className={`review-list ${!isAuthLoading && isAuthenticated ? 'login' : ''}`}>
                        <div className="img-box">
                          <div className="before">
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
                            ) : null}
                          </div>
                          <div className="after">
                            {!isAuthLoading && !isAuthenticated && (
                              <div className="filter-txt">
                                <p>
                                  골드제이의원은 의료법을 준수합니다.
                                  <br className="only-pc" />
                                  로그인 후 <b className="only-mob" /> 확인할 수 있습니다.
                                </p>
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
                            ) : null}
                          </div>
                        </div>
                        <div className="info-box">
                          <div className="tit">{item.cate || '-'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {!isLoading && pagination.total > 0 && (
            <Pagination
              pagination={pagination}
              basePath={pathname}
              searchParams={currentCategory ? { category: currentCategory } : {}}
            />
          )}
        </div>
      </div>
    </>
  );
}
