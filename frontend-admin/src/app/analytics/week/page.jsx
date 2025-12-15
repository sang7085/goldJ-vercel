"use client";

import style from "../style.module.css";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function WeekPage() {

  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

  const normalizeWeekData = (items) => {
    const map = new Map(items.map((i) => [Number(i.week), i]));
    const filled = Array.from({ length: 7 }, (_, w) => {
      const found = map.get(w);
      return {
        week: weekdays[w],
        count: Number(found?.count || 0),
        percentage: Number(found?.percentage || 0),
      };
    });
    return filled;
  };

  const { data } = useAnalytics({
    type: "week",
    initDateRange: "week",
    useDateRange: true,
    itemsPerPageDefault: 8,
    transformItems: normalizeWeekData,
  });

  return (
    <>
      <table className={`${style.lineBox} ${style._9}`}>
        <thead>
          <tr>
            <th>요일</th>
            <th>방문자수</th>
            <th>비율(%)</th>
            <th>비율(그래프)</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row, idx) => (
              <tr key={idx}>
                <td>{row.week}</td>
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
