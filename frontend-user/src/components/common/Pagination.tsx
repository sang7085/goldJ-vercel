'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { PaginationInfo } from '@/types/api.type';

interface PaginationProps {
  pagination: PaginationInfo;
  basePath: string; 
  searchParams?: Record<string, string>; // 추가 쿼리 파라미터
}

export default function Pagination({ pagination, basePath, searchParams = {} }: PaginationProps) {
  const router = useRouter();
  const currentSearchParams = useSearchParams();
  const { page, total, itemsPerPage, pagingLimit } = pagination;

  // 총 페이지 수 계산
  const totalPages = Math.ceil(total / itemsPerPage);
  
  // 현재 페이지 그룹 계산 (pagingLimit 단위로 그룹화)
  const currentGroup = Math.ceil(page / pagingLimit);
  const startPage = (currentGroup - 1) * pagingLimit + 1;
  const endPage = Math.min(currentGroup * pagingLimit, totalPages);

  // 페이지 번호 배열 생성
  const pageNumbers: number[] = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  // 페이지 이동 함수
  const navigateToPage = (targetPage: number) => {
    if (targetPage < 1 || targetPage > totalPages) return;
    
    const params = new URLSearchParams(currentSearchParams.toString());
    params.set('page', targetPage.toString());
    
    // 추가 쿼리 파라미터 병합
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    router.push(`${basePath}?${params.toString()}`);
  };

  // 이전/다음 페이지 그룹 이동
  const goToPrevGroup = () => {
    const prevGroupStart = Math.max(1, startPage - pagingLimit);
    navigateToPage(prevGroupStart);
  };

  const goToNextGroup = () => {
    const nextGroupStart = Math.min(totalPages, endPage + 1);
    navigateToPage(nextGroupStart);
  };

  // 이전/다음 페이지 이동
  const goToPrevPage = () => navigateToPage(page - 1);
  const goToNextPage = () => navigateToPage(page + 1);

  // 첫 페이지 그룹인지 확인
  const isFirstGroup = currentGroup === 1;
  // 마지막 페이지 그룹인지 확인
  const isLastGroup = currentGroup === Math.ceil(totalPages / pagingLimit);

  if (totalPages <= 1) return null;

  return (
    <div className="pagination-wrap">
      <div className="prev-wrap">
        {/* 첫 페이지 그룹으로 이동 */}
        <button
          className={`prev more ${isFirstGroup ? 'disabled' : ''}`}
          onClick={goToPrevGroup}
          disabled={isFirstGroup}
          aria-label="첫 페이지 그룹으로 이동"
        />
        {/* 이전 페이지로 이동 */}
        <button
          className={`prev ${page === 1 ? 'disabled' : ''}`}
          onClick={goToPrevPage}
          disabled={page === 1}
          aria-label="이전 페이지로 이동"
        />
      </div>
      
      <div className="num-wrap">
        {pageNumbers.map((pageNum) => (
          <button
            key={pageNum}
            className={`num ${pageNum === page ? 'active' : ''}`}
            onClick={() => navigateToPage(pageNum)}
            aria-label={`${pageNum}페이지로 이동`}
            aria-current={pageNum === page ? 'page' : undefined}
          >
            {pageNum}
          </button>
        ))}
      </div>
      
      <div className="next-wrap">
        {/* 다음 페이지로 이동 */}
        <button
          className={`prev ${page === totalPages ? 'disabled' : ''}`}
          onClick={goToNextPage}
          disabled={page === totalPages}
          aria-label="다음 페이지로 이동"
        />
        {/* 마지막 페이지 그룹으로 이동 */}
        <button
          className={`prev more ${isLastGroup ? 'disabled' : ''}`}
          onClick={goToNextGroup}
          disabled={isLastGroup}
          aria-label="마지막 페이지 그룹으로 이동"
        />
      </div>
    </div>
  );
}

