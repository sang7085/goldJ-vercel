"use client";

export default function SubmissionHeader({ code, selectAll, handleSelectAll }) {
  return (
    <tr>
      <th>번호</th>
      <th>
        <div className="input_checkbox">
          <input
            type="checkbox"
            id="all"
            checked={selectAll}
            onChange={handleSelectAll}
          />
          <label htmlFor="all"></label>
        </div>
      </th>

      {/* 온라인 예약 */}
      {code === "RESERVE" && (
        <>
          <th>이름</th>
          <th>연락처</th>
          <th>예약일자</th>
          <th>예약시간</th>
          <th>진료여부</th>
          <th>생년월일</th>
          <th>진료과목</th>
        </>
      )}

      {/* 온라인 상담 */}
      {code === "COUNSEL" && (
        <>
          <th>이름</th>
          <th>연락처</th>
          <th>제목</th>
          <th>진료과목</th>
        </>
      )}

      {/* 랜딩DB */}
      {code === "LANDING" && (
        <>
          <th>이름</th>
          <th>연락처</th>
          <th>랜딩페이지</th>
          <th>유입경로</th>
          <th>UTM 캠페인</th>
        </>
      )}

    {/* 빠른상담신청 */}
    {code === "QUICK" && (
        <>
          <th>이름</th>
          <th>연락처</th>
        </>
    )}

    {/* {code !== "QUICK" && (
      <th>내용</th>
    )} */}
    
      <th>작성일</th>
      <th>상태</th>
      <th>메모</th>
    </tr>
  );
}


