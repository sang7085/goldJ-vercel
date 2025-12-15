"use client";

import style from "./style.module.css";
import PaginationWrapper from "@/components/common/PaginationWrapper";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function StatisticsPage() {
  const { data, currentPage, totalItems, itemsPerPage, handlePageChange } =
    useAnalytics({
      type: "visitor",
      initDateRange: "today",
      useDateRange: true,
      itemsPerPageDefault: 8,
    });

  return (
    <>
      <table className={`${style.lineBox} ${style._9}`}>
        <thead>
          <tr>
            <th>IP</th>
            <th>유입경로</th>
            <th>접속 URL</th>
            <th>디바이스</th>
            <th>브라우저</th>
            <th>OS</th>
            <th>일시</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row) => (
              <tr key={row.id}>
                <td>{row.ip}</td>
                <td>
                  <a
                    href={row.referer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${style.urlLink} ${style.neutralLink}`}
                    title={row.referer}
                  >
                    {row.referer}
                  </a>
                </td>
                <td>
                  <a
                    href={row.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${style.urlLink} ${style.emLink}`}
                    title={row.homepage}
                  >
                    {row.homepage}
                  </a>
                </td>
                <td>{row.agent}</td>
                <td>{row.browser}</td>
                <td>{row.os}</td>
                <td>{row.timestamp}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="10" style={{ textAlign: "center" }}>검색 결과가 없습니다.</td>
            </tr>
          )}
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
