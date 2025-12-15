"use client";

import style from "../style.module.css";
import PaginationWrapper from "@/components/common/PaginationWrapper";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function BrowserPage() {
  const { data, currentPage, totalItems, itemsPerPage, handlePageChange } =
    useAnalytics({
      type: "browser",
      initDateRange: null,
      useDateRange: false,
      itemsPerPageDefault: 8,
    });

  return (
    <>
      <table className={`${style.lineBox} ${style._9}`}>
        <thead>
          <tr>
            <th>순위</th>
            <th>브라우저</th>
            <th>방문자수</th>
            <th>비율(%)</th>
            <th>비율(그래프)</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row, idx) => (
              <tr key={idx}>
                <td>{row.rank ?? idx + 1}</td>
                <td>{row.browser || row.name || "-"}</td>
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
              <td colSpan="5">검색 결과가 없습니다.</td>
            </tr>
          )}
        </tbody>
      </table>

      <PaginationWrapper
        currentPage={currentPage}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
      />
    </>
  );
}
