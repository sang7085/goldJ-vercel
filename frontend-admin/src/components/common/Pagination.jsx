import React from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Pagination({
  currentPage, // 현재 페이지 번호
  totalItems, // 전체 레코드 수
  itemsPerPage, // 한 페이지에 보여줄 레코드 수
  onPageChange, // 페이지 버튼 클릭 시, 호출 할 콜백 함수
  pageRange = 5, // 페이징바 범위
}) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const currentGroup = Math.floor((currentPage - 1) / pageRange);
  const startPage = currentGroup * pageRange + 1;
  const endPage = Math.min(startPage + pageRange - 1, totalPages);

  const router = useRouter();
  const searchParams = useSearchParams();

  if (totalItems <= 0) return null;

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;

    // 현재 URL의 쿼리를 유지하면서 page만 변경
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page);

    router.push(`?${params.toString()}`);
    onPageChange(page); // 외부 콜백 호출
  };

  return (
    <ul className="pagenation">
      {/* 첫 페이지로 이동 버튼 */}
      {totalPages > 1 && currentPage > 1 && (
        <li>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(1);
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <rect
                x="15"
                y="16.6667"
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="rotate(-135 15 16.6667)"
                fill="#333333"
              ></rect>
              <rect
                x="8.33301"
                y="9.99976"
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="rotate(-45 8.33301 9.99976)"
                fill="#333333"
              ></rect>
              <rect
                x="10.834"
                y="16.6667"
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="rotate(-135 10.834 16.6667)"
                fill="#333333"
              ></rect>
              <rect
                x="4.16699"
                y="9.99976"
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="rotate(-45 4.16699 9.99976)"
                fill="#333333"
              ></rect>
            </svg>
          </a>
        </li>
      )}

      {/* 이전 페이지 버튼 */}
      {totalPages > 1 && currentPage > 1 && (
        <li>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(currentPage - 1);
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="matrix(-0.707107 0.707107 0.707107 0.707107 12.5 3.33337)"
                fill="#ACAAB1"
              ></rect>
              <rect
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="matrix(0.707107 0.707107 0.707107 -0.707107 5.8335 10.0004)"
                fill="#ACAAB1"
              ></rect>
            </svg>
          </a>
        </li>
      )}

      {/* 페이지 번호 버튼들 */}
      {Array.from({ length: endPage - startPage + 1 }, (_, i) => {
        const page = startPage + i;
        return (
          <li key={page} className={currentPage === page ? "on" : ""}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(page);
              }}
            >
              {page}
            </a>
          </li>
        );
      })}

      {/* 다음 페이지 버튼 */}
      {totalPages > 1 && currentPage < totalPages && (
        <li>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(currentPage + 1);
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="matrix(0.707107 -0.707107 -0.707107 -0.707107 7.5 16.6666)"
                fill="#ACAAB1"
              ></rect>
              <rect
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="matrix(-0.707107 -0.707107 -0.707107 0.707107 14.1665 9.99963)"
                fill="#ACAAB1"
              ></rect>
            </svg>
          </a>
        </li>
      )}

      {/* 마지막 페이지로 이동 버튼 */}
      {totalPages > 1 && currentPage < totalPages && (
        <li>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(totalPages);
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <rect
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="matrix(0.707107 -0.707107 -0.707107 -0.707107 5 16.6667)"
                fill="#333333"
              ></rect>
              <rect
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="matrix(-0.707107 -0.707107 -0.707107 0.707107 11.667 9.99976)"
                fill="#333333"
              ></rect>
              <rect
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="matrix(0.707107 -0.707107 -0.707107 -0.707107 9.16602 16.6667)"
                fill="#333333"
              ></rect>
              <rect
                width="9.42778"
                height="1.17847"
                rx="0.589236"
                transform="matrix(-0.707107 -0.707107 -0.707107 0.707107 15.833 9.99976)"
                fill="#333333"
              ></rect>
            </svg>
          </a>
        </li>
      )}
    </ul>
  );
}
