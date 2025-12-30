'use client';

// hooks
import { useEffect, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useLenis } from '@/provider/lenisProvider';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
// plugin
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
// API & Utils
import { getBoardList, BoardData } from '@/lib/api/board';
import Pagination from '@/components/common/Pagination';

// const columnData = [
//   {
//     id: 1,
//     title: '브라이트아이즈란 무엇인가?',
//     txt: <>피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수 있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면, 실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한 브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.</>,
//     image: '/images/sub/img-column-detail-demo.jpg',
//   },
//   {
//     id: 2,
//     title: '브라이트아이즈란 무엇인가?',
//     txt: <>피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수 있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면, 실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한 브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.</>,
//     image: '/images/sub/img-column-detail-demo.jpg',
//   },
//   {
//     id: 3,
//     title: '브라이트아이즈란 무엇인가?',
//     txt: <>피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수 있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면, 실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한 브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.</>,
//     image: '/images/sub/img-column-detail-demo.jpg',
//   },
// ];

export default function ColumnPage() {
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

// 컬럼 목록 조회
useEffect(() => {
  const fetchColumns = async () => {
    setIsLoading(true);
    try {
      const response = await getBoardList({
        code: 'COLUMN',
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
        console.error('컬럼 목록 조회 실패:', response.message);
        setBoardList([]);
        setTotalCount(0);
      }
    } catch (error) {
      console.error('컬럼 목록 조회 오류:', error);
      setBoardList([]);
      setTotalCount(0);
    } finally {
      setIsLoading(false);
    }
  };

  fetchColumns();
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

  // 날짜 포맷팅
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
  };

  // 번호 계산 (전체 개수에서 역순으로)
  const getRowNumber = (index: number) => {
    return totalCount - (currentPage - 1) * pagination.itemsPerPage - index;
  };

  return (
    <>
      <div className="column-section con-1440 tit-sec">
        <div className="left-box" data-aos="fade-up">
          <div className="img-box">
            <Image src={'/images/sub/img-sub-column01.jpg'} alt="" width={588} height={740} quality={90} />
          </div>
        </div>
        <div className="right-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Gold J Column</div>
            <div className="tit">
              골드제이의원 <br />
              이현주 대표원장의 칼럼
            </div>
            <p className="txt">
              결국 병원을 다시 찾는다는 건, 단순히 시술의 결과 때문만은 아닙니다.
              <br className="only-pc" />첫 방문에서 느낀 신뢰, 세심한 진료 과정 그리고 작은 부분까지
              놓치지 <br className="only-pc" />
              않으려는 마음이 모여 만들어지는 결과라고 생각합니다. <br className="only-pc" />
              골드제이의원은 한 분 한 분의 경험이 곧 우리의 실력이라 믿고 처음 오셨던
              <br className="only-pc" />그 마음 그대로 다시 찾아주실 때에도 변함없이 최선을
              다하겠습니다.
            </p>
          </div>
          <div className="img-box">
            <Image src={'/images/sub/img-sub-column02.jpg'} alt="" width={344} height={234} quality={90} />
          </div>
        </div>
      </div>
      <div className="notice-sec con-1440">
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
              <p>등록된 칼럼이 없습니다.</p>
              </div>
          ) : (
            <div className="board-wrap">
              <ul className="board-body">
                {boardList.map((item, index) => (
                  <li key={item.seq} className="board-row">
                    <span className="col-num">{getRowNumber(index)}</span>
                    <Link href={`${pathname}/${item.seq}`} className="col-title">
                      {item.title}
                    </Link>
                    <span className="col-date">
                      {formatDate(item.etc10 || item.createdAt)}
                    </span>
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
