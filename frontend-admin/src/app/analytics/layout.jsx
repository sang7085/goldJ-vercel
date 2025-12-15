"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import dayjs from "dayjs";
import style from "./style.module.css";
import { StatisticsContext } from "@/context/statisticsContext";

export default function StatisticsLayout({ children, title = "접속자현황" }) {
  const pathname = usePathname();

  // 날짜 상태 관리
  const [startDate, setStartDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [endDate, setEndDate] = useState(dayjs().format("YYYY-MM-DD"));

  // 현재 활성 탭 확인
  const isActiveTab = (path) => {
    if (path === "/analytics") return pathname === "/analytics";
    return pathname === path;
  };

  // 검색 처리 함수
  const handleSearch = () => {
    console.log("검색:", { startDate, endDate });
    // 여기서 검색 로직을 처리하거나 콜백을 호출할 수 있습니다
  };

  return (
    <StatisticsContext.Provider
      value={{ startDate, endDate, setStartDate, setEndDate }}
    >
      <section className="cont_box">
        <div className={style.contentWrap}>
          <div className={style.content}>
            <div className={style.revBox}>
              {/* 네비게이션 컴포넌트 */}
              <div className={style.sub1_1}>
                <div className={style.contBox}>
                  <div className={style.contLayout1}>
                    <div className={style.boxShadow}>
                      <div className={style.garahBoxTitle}>
                        <h4>{title}</h4>
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleSearch();
                          }}
                        >
                          <div className={style.searchDate}>
                            <div className={style.inputDate}>
                              <p>접속기간</p>
                              <div>
                                <input
                                  type="date"
                                  id="start_date"
                                  name="startDate"
                                  value={startDate}
                                  onChange={(e) => setStartDate(e.target.value)}
                                />
                              </div>
                              <p>-</p>
                              <div>
                                <input
                                  type="date"
                                  id="end_date"
                                  name="endDate"
                                  value={endDate}
                                  onChange={(e) => setEndDate(e.target.value)}
                                />
                              </div>
                            </div>
                            <div className={style.garahBtnBox}>
                              <ul
                                className={`${style.goLinkBox1} ${style.garahList}`}
                              >
                                <li>
                                  <Link
                                    href="/analytics"
                                    className={
                                      isActiveTab("/analytics")
                                        ? style.active
                                        : ""
                                    }
                                  >
                                    접속자
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="/analytics/domain"
                                    className={
                                      isActiveTab("/analytics/domain")
                                        ? style.active
                                        : ""
                                    }
                                  >
                                    도메인
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="/analytics/device"
                                    className={
                                      isActiveTab("/analytics/device")
                                        ? style.active
                                        : ""
                                    }
                                  >
                                    디바이스
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="/analytics/os"
                                    className={
                                      isActiveTab("/analytics/os")
                                        ? style.active
                                        : ""
                                    }
                                  >
                                    OS
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="/analytics/time"
                                    className={
                                      isActiveTab("/analytics/time")
                                        ? style.active
                                        : ""
                                    }
                                  >
                                    시간
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="/analytics/week"
                                    className={
                                      isActiveTab("/analytics/week")
                                        ? style.active
                                        : ""
                                    }
                                  >
                                    요일
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="/analytics/day"
                                    className={
                                      isActiveTab("/analytics/day")
                                        ? style.active
                                        : ""
                                    }
                                  >
                                    일
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="/analytics/month"
                                    className={
                                      isActiveTab("/analytics/month")
                                        ? style.active
                                        : ""
                                    }
                                  >
                                    월
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="/analytics/year"
                                    className={
                                      isActiveTab("/analytics/year")
                                        ? style.active
                                        : ""
                                    }
                                  >
                                    년
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </form>
                      </div>
                      {children && <div className={style.line}>{children}</div>}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </StatisticsContext.Provider>
  );
}
