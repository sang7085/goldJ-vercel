"use client";

import { useState, useEffect } from "react";
import { dashboardAPI } from "@/lib/api";
import Link from "next/link";

export default function Reserve() {
  const [cnt, setCnt] = useState(0);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { reservations, waitingCnt } = await dashboardAPI.getReserveSummary();

        setData(reservations); // 최대 5개만 표시
        setCnt(waitingCnt);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getStatusDisplay = (status) => {
    const isNumber = typeof status === "number";
    const s = typeof status === "string" ? status : "";

    // 대기: numeric 0 또는 빈 문자열/미지정
    if (
      status === null ||
      status === undefined ||
      (isNumber && status === 0) ||
      (!isNumber && (s === "" || s.includes("대기")))
    ) {
      return <span className="state _1">예약대기</span>;
    }

    // 완료
    if ((isNumber && status === 1) || (!isNumber && s.includes("완료"))) {
      return <span className="state _3">예약완료</span>;
    }

    // 취소
    if ((isNumber && status === 2) || (!isNumber && s.includes("취소"))) {
      return <span className="state _5">예약취소</span>;
    }

    // 기본값: 대기
    return <span className="state _1">예약대기</span>;
  };

  return (
    <div className="cont_layout_1">
      <div className="box_shodow table_box">
        <div className="garah_box_title">
          <h4
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#222",
            }}
          >
            온라인 예약 현황 <span>예약대기자 총 {cnt}명</span>
          </h4>
          {/* 우측 상단 버튼/링크 임시 비활성화
          <div className="garah_btn_box">
            ...
          </div>
          */}
        </div>
        <div className="line">
          <table className="line_box no_bottom_line">
            <thead>
              <tr className="">
                <th>이름</th>
                <th>예약일</th>
                <th>진료과목</th>
                <th>예약상태</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    style={{ textAlign: "center", padding: "30px 0" }}
                  >
                    로딩중...
                  </td>
                </tr>
              ) : data.length > 0 ? (
                data.map((item) => (
                  <tr key={item.seq}>
                    <td>{item.name}</td>
                    <td>{item.reserve_date}</td>
                    <td>{item.subject}</td>
                    <td>{getStatusDisplay(item.status)}</td>
                    <td>
                      <Link href={`/reserve/${item.seq}`}>
                        <span className="state _2">자세히보기</span>
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    style={{ textAlign: "center", padding: "30px 0" }}
                  >
                    등록된 예약이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
