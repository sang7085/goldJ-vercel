"use client";

import style from "../style.module.css";
import PaginationWrapper from "@/components/common/PaginationWrapper";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function DomainPage() {
  const { data, currentPage, totalItems, itemsPerPage, handlePageChange } =
    useAnalytics({
      type: "domain",
      initDateRange: "today",
      useDateRange: true,
      itemsPerPageDefault: 8,
    });

  const sumCount = data.reduce((s, r) => s + Number(r.count || 0), 0);

  return (
    <>
      <table className={`${style.lineBox} ${style._9}`}>
        <thead>
          <tr>
            <th>도메인</th>
            <th>방문자수</th>
            <th>비율(%)</th>
            <th>비율(그래프)</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row, idx) => (
              <tr key={idx}>
                <td>{row.domain || "-"}</td>
                <td>{Number(row.count || 0).toLocaleString()}</td>
                <td>{Number(row.percentage || 0).toFixed(2)}</td>
                <td>
                  <div className={style.ratioBar}>
                    <div
                      className={style.ratioBarFill}
                      style={{
                        width: `${Math.min(100, Number(row.percentage || 0))}%`,
                      }}
                    />
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">검색 결과가 없습니다.</td>
            </tr>
          )}
          <tr>
            <td>
              <strong>합계</strong>
            </td>
            <td>
              <strong>{sumCount.toLocaleString()}</strong>
            </td>
            <td colSpan="2"></td>
          </tr>
        </tbody>
      </table>

      <div className={style.linePageBox}>
        <div className={style.totalCount}>
          총 {totalItems?.toLocaleString?.() ?? totalItems}건
        </div>
        <PaginationWrapper
          currentPage={currentPage}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
}
