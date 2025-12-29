'use client';

// hooks
import { useEffect, useState } from 'react';
import { useParams, useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

// plugin
import 'aos/dist/aos.css';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// API & Utils
import { getBoard, BoardDetailData } from '@/lib/api/board';
import { convertImageUrl, convertContentImageUrls } from '@/lib/utils/backend-image';

export default function PromotionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const id = params.id as string;
  
  const [boardData, setBoardData] = useState<BoardDetailData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPromotionDetail = async () => {
      if (!id || isNaN(Number(id))) {
        router.push('/promotion');
        return;
      }

      setIsLoading(true);
      try {
        const response = await getBoard(Number(id), false);

        if (response.success && response.data) {
          if (response.data.code !== 'PROMO') {
            router.push('/promotion');
            return;
          }
          setBoardData(response.data);
        } else {
          console.error('프로모션 상세 조회 실패:', response.message);
          router.push('/promotion');
        }
      } catch (error) {
        console.error('프로모션 상세 조회 오류:', error);
        router.push('/promotion');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPromotionDetail();
  }, [id, router]);

  // 날짜 포맷팅
  const formatDate = (dateString?: string | null) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return '';
      return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
    } catch (error) {
      console.error('날짜 포맷팅 오류:', error, dateString);
      return '';
    }
  };

  // 목록 경로 (현재 경로에서 /{id} 제거)
  const listPath = pathname.replace(/\/[^/]+$/, '');

  if (isLoading) {
    return (
      <div className="promo-detail-section con-1440">
        <p>로딩 중...</p>
      </div>
    );
  }

  if (!boardData) {
    return null;
  }

  return (
    <>
      <div className="promo-detail-section con-1440">
        <div className="tit-wrap">
          <div className="tit">{boardData.title}</div>
          <p className="date">{formatDate(boardData.etc10 || boardData.createdAt)}</p>
        </div>
        <div className="content">
          {boardData.thumbnail && (
            <div className="img-box">
              <Image
                src={convertImageUrl(boardData.thumbnail)}
                alt={boardData.title}
                width={900}
                height={1080}
              />
            </div>
          )}
          {boardData.content && (
            <div
              className="content-html"
              dangerouslySetInnerHTML={{
                __html: convertContentImageUrls(boardData.content),
              }}
            />
          )}
        </div>
        <Link href={listPath} className="primary-btn big center">
          <span>목록보기</span>
        </Link>
      </div>
    </>
  );
}
