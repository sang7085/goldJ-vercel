"use client";

import style from "../style.module.css";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function TimePage() {
  const { data } = useAnalytics({
    type: "time",
    initDateRange: null,
    useDateRange: true,
    itemsPerPageDefault: 8,
  });

  const sumCount = data.reduce((s, r) => s + Number(r.count || 0), 0);

  return (
    <>
      <table className={`${style.lineBox} ${style._9}`}>
        <thead>
          <tr>
            <th>시간</th>
            <th>방문자수</th>
            <th>비율(%)</th>
            <th>비율(그래프)</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            (() => {
              const max = Math.max(...data.map((r) => Number(r.count || 0)), 1);
              return data.map((row) => {
                const count = Number(row.count || 0);
                const pct = Math.min(100, (count / max) * 100);
                return (
                  <tr key={`h-${row.time}`}>
                    <td>{row.time} 시</td>
                    <td>{count.toLocaleString()}</td>
                    <td>{pct.toFixed(2)}</td>
                    <td>
                      <div className={style.ratioBar}>
                        <div
                          className={style.ratioBarFill}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              });
            })()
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

      {/* <div className={style.linePageBox}>
        <div className={style.totalCount}>
          총 {totalItems?.toLocaleString?.() ?? totalItems}건
        </div>
        <PaginationWrapper
          currentPage={currentPage}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
        />
      </div> */}
    </>
  );
}
