'use client';

// hooks
import { useEffect, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

// plugin
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// API & Utils
import { getBoardList, BoardData } from '@/lib/api/board';
import { convertImageUrl } from '@/lib/utils/backend-image';
import Pagination from '@/components/common/Pagination';

export default function PromotionPage() {
  const isDevice = useDevice();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const [boardList, setBoardList] = useState<BoardData[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    itemsPerPage: 10,
    pagingLimit: 10,
  });

  // URL에서 쿼리 파라미터 읽기
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const currentSearch = searchParams.get('search') || '';

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // 프로모션 목록 조회
  useEffect(() => {
    const fetchPromotions = async () => {
      setIsLoading(true);
      try {
        const response = await getBoardList({
          code: 'PROMO',
          page: currentPage,
          itemsPerPage: 10,
          pagingLimit: 10,
          search: currentSearch || '',
        });

        if (response.success && response.data) {
          setBoardList(response.data.items);
          setTotalCount(response.data.pagination.total);
          setPagination(response.data.pagination);
        } else {
          console.error('프로모션 목록 조회 실패:', response.message);
          setBoardList([]);
          setTotalCount(0);
        }
      } catch (error) {
        console.error('프로모션 목록 조회 오류:', error);
        setBoardList([]);
        setTotalCount(0);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPromotions();
  }, [currentPage, currentSearch]);

  // 검색 핸들러
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (searchKeyword.trim()) {
      params.set('search', searchKeyword.trim());
    } else {
      params.delete('search');
    }
    params.set('page', '1'); // 검색 시 첫 페이지로 이동
    router.push(`${pathname}?${params.toString()}`);
  };

  // 검색어 입력 핸들러
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchKeyword(e.target.value);
  };

  // Enter 키 처리
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  return (
    <>
      <div className="notice-sec type-gallery con-1440">
        {/* top area */}
        <div className="content">
          <div className="board-top">
            <p className="total-count">
              총 <span>{totalCount}</span>건
            </p>

            <form className="search-wrap" onSubmit={handleSearch}>
              <input
                type="text"
                className="search-input"
                placeholder="검색어를 입력해주세요"
                value={searchKeyword}
                onChange={handleSearchChange}
                onKeyPress={handleKeyPress}
              />
              <button type="submit" className="search-btn"></button>
            </form>
          </div>

          {/* list */}
          {isLoading ? (
            <div className="board-wrap">
              <p>로딩 중...</p>
            </div>
          ) : boardList.length === 0 ? (
            <div className="board-wrap">
              <ul className="board-body">
                <li className="board-row">
                  등록된 프로모션이 없습니다.
                </li>
              </ul>
            </div>
          ) : (
            <div className="board-wrap">
              <ul className="board-body">
                {boardList.map((item) => (
                  <li key={item.seq} className="board-row">
                    <Link href={`${pathname}/${item.seq}`} className="col-list">
                      <div className="img-box">
                        {item.thumbnail ? (() => {
                          const imageUrl = convertImageUrl(item.thumbnail);
                          return imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={item.title}
                              width={440}
                              height={440}
                              style={{
                                objectFit: 'cover',
                                width: '100%',
                                height: '100%',
                              }}
                              loading="lazy"
                            />
                          ) : (
                            <div style={{ width: 440, height: 440, backgroundColor: '#f0f0f0' }} />
                          );
                        })() : (
                          <div style={{ width: 440, height: 440, backgroundColor: '#f0f0f0' }} />
                        )}
                      </div>
                      <p className="txt">{item.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!isLoading && pagination.total > 0 && (
            <Pagination
              pagination={pagination}
              basePath={pathname}
              searchParams={currentSearch ? { search: currentSearch } : {}}
            />
          )}
        </div>
      </div>
    </>
  );
}
