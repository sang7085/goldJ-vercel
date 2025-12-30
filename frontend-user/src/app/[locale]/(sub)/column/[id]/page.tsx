'use client';

// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useLenis } from '@/provider/lenisProvider';
import { useParams, useRouter, usePathname } from 'next/navigation';
// plugin
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
// API & Utils
import { getBoard, BoardDetailData } from '@/lib/api/board';
import { convertImageUrl, convertContentImageUrls } from '@/lib/utils/backend-image';

interface TableOfContentsItem {
  id: number;
  title: string;
  elementId: string;
}
// const columnData = [
//   {
//     id: 1,
//     title: '브라이트아이즈란 무엇인가?',
//     txt: (
//       <>
//         피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수
//         있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면,
//         실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한
//         브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.
//       </>
//     ),
//     image: '/images/sub/img-column-detail-demo.jpg',
//   },
//   {
//     id: 2,
//     title: '브라이트아이즈란 무엇인가?',
//     txt: (
//       <>
//         피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수
//         있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면,
//         실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한
//         브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.
//       </>
//     ),
//     image: '/images/sub/img-column-detail-demo.jpg',
//   },
//   {
//     id: 3,
//     title: '브라이트아이즈란 무엇인가?',
//     txt: (
//       <>
//         피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수
//         있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면,
//         실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한
//         브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.
//       </>
//     ),
//     image: '/images/sub/img-column-detail-demo.jpg',
//   },
// ];

export default function ColumnDetailPage() {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const id = params.id as string;
  const isDevice = useDevice();

  const [boardData, setBoardData] = useState<BoardDetailData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tableOfContents, setTableOfContents] = useState<TableOfContentsItem[]>([]);

  const wrapRef = useRef<HTMLDivElement>(null);
  const tocRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const fetchColumnDetail = async () => {
      if (!id || isNaN(Number(id))) {
        router.push('/column');
        return;
      }

      setIsLoading(true);
      try {
        const response = await getBoard(Number(id), false);

        if (response.success && response.data) {
          // COLUMN 코드인지 확인
          if (response.data.code !== 'COLUMN') {
            router.push('/column');
            return;
          }
          setBoardData(response.data);
          
          // content에서 목차 추출 (h2, h3 태그에서)
          if (response.data.content && typeof window !== 'undefined') {
            const parser = new DOMParser();
            const doc = parser.parseFromString(response.data.content, 'text/html');
            const headings = doc.querySelectorAll('h2, h3');
            const toc: TableOfContentsItem[] = [];
            
            headings.forEach((heading, index) => {
              const id = `tab-${index}`;
              toc.push({
                id: index + 1,
                title: heading.textContent || '',
                elementId: id,
              });
            });
            
            setTableOfContents(toc);
          }
        } else {
          console.error('컬럼 상세 조회 실패:', response.message);
          router.push('/column');
        }
      } catch (error) {
        console.error('컬럼 상세 조회 오류:', error);
        router.push('/column');
      } finally {
        setIsLoading(false);
      }
    };

    fetchColumnDetail();
  }, [id, router]);

  useEffect(() => {
    if (!wrapRef.current || !tocRef.current || !boardData) return;
  
    gsap.registerPlugin(ScrollTrigger);
  
    ScrollTrigger.matchMedia({
      // ✅ PC만 pin
      '(min-width: 1024px)': () => {
        const trigger = ScrollTrigger.create({
          trigger: wrapRef.current!,
          start: 'top 15rem',
          end: 'bottom center',
          pin: tocRef.current!,
          pinSpacing: false,
          pinType: 'transform',
          anticipatePin: 1,
        });
  
        return () => {
          trigger.kill();
        };
      },
  
      '(max-width: 1023px)': () => {
        gsap.set(tocRef.current!, {
          clearProps: 'all',
        });
      },
    });
  
  }, [boardData]);

  // 목차 클릭 핸들러
  const scrollToTab = (index: number) => {
    const item = tableOfContents[index];
    if (!item || !lenis) return;

    const el = document.getElementById(item.elementId);
    if (!el) return;

    setActiveIndex(index);

    lenis.scrollTo(el, {
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
  };

  // 날짜 포맷팅
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
  };

  // 목록 경로 (현재 경로에서 /{id} 제거)
  const listPath = pathname.replace(/\/[^/]+$/, '');

  if (isLoading) {
    return (
      <div className="column-detail con-1440">
        <p>로딩 중...</p>
      </div>
    );
  }

  if (!boardData) {
    return null;
  }

  // content에 ID 추가된 HTML (목차를 위한 ID 부여)
  const contentWithIds = boardData.content && typeof window !== 'undefined' ? (() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(boardData.content, 'text/html');
    const headings = doc.querySelectorAll('h2, h3');
    
    headings.forEach((heading, index) => {
      heading.id = `tab-${index}`;
    });
    
    return doc.body.innerHTML;
  })() : boardData.content || '';

  return (
    <>
      <div className="column-detail con-1440">
        <div className="tit-wrap">
        <div className="tit">{boardData.title}</div>
        <p className="date">{formatDate(boardData.etc10 || boardData.createdAt)}</p>
        </div>
        <div className="content" ref={wrapRef}>
        {tableOfContents.length > 0 && (
            <div className="fixed-item" ref={tocRef}>
              <div className="tit">목차</div>
              <ul className="list-wrap">
                {tableOfContents.map((item, i) => (
                  <li className={`list ${activeIndex === i ? 'active' : ''}`} key={item.id}>
                    <button onClick={() => scrollToTab(i)}>
                      <span className="num">{item.id}</span>
                      {item.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flow-item">
           {contentWithIds ? (
              <div
                className="content-html"
                dangerouslySetInnerHTML={{
                  __html: convertContentImageUrls(contentWithIds),
                }}
              />
            ) : (
              <div className="flow-list">
                <div className="txt">{boardData.content}</div>
              </div>
            )}
          </div>
        </div>
        <Link href={listPath} className="primary-btn big center">
          <span>목록보기</span>
        </Link>
      </div>
    </>
  );
}
