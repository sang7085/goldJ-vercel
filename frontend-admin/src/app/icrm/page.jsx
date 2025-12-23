"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import tableStyle from "@/components/layout/table.module.css";

/**
 * ICRM 리스트 페이지 (Next.js App Router)
 * 기존 PHP 리스트 페이지 기능을 클라이언트 컴포넌트로 옮겼습니다.
 * - 검색/필터 값을 URL 쿼리로 동기화
 * - 리스트/옵션은 JSON API를 호출한다고 가정 (응답 스키마는 주석 참고)
 * - 엑셀 다운로드/업로드, 상세/삭제 액션은 기존 엔드포인트를 호출하도록 구성
 *
 * 예상 API 스키마:
 * GET /api/icrm?month=...&startdate=... -> { data: [], options: {manager:[], ...}, pagination:{page,perPage,total} }
 * GET /api/icrm/:seq -> { success:true, data:{...} }
 * POST /api/icrm/upload (FormData: excelFile, type) -> { success:boolean, message:string, details?:{errorMessages?:string[]} }
 * POST /api/icrm/status -> { success:boolean }
 * DELETE /api/icrm/:seq -> { success:boolean }
 *
 * 실제 엔드포인트 경로는 프로젝트 환경에 맞게 교체하세요.
 */
export default function IcrmPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fileInputRef = useRef(null);

  // 필터 상태
  const [filters, setFilters] = useState({
    month: "",
    startdate: "",
    enddate: "",
    manager1: "",
    manager2: "",
    name: "",
    funnel: "",
    proc: "",
    call_type: "",
    status: "",
    status2: "",
    inflow_dt: "",
    reserv_dt: "",
    recall_dt2: "",
    hp: "",
    reserv_result: "",
  });

  // 데이터/옵션/페이지네이션 상태
  const [rows, setRows] = useState([]);
  const [options, setOptions] = useState({
    manager: [],
    funnel: [],
    call_type: [],
    status: [],
    reserv_result: [],
  });
  const [pagination, setPagination] = useState({ page: 1, perPage: 10, total: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // URL 쿼리를 상태로 초기화
  useEffect(() => {
    const nextFilters = { ...filters };
    searchParams.forEach((value, key) => {
      if (key in nextFilters) {
        nextFilters[key] = value;
      }
    });
    setFilters(nextFilters);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 쿼리스트링 빌더
  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    params.set("page", String(pagination.page));
    params.set("perPage", String(pagination.perPage));
    return params.toString();
  }, [filters, pagination.page, pagination.perPage]);

  // 데이터 패치
  useEffect(() => {
    const fetchList = async () => {
      setLoading(true);
      setError("");
      try {
        // 실제 API 경로에 맞게 수정
        const res = await fetch(`/api/icrm?${queryString}`, { cache: "no-store" });
        if (!res.ok) throw new Error("리스트를 불러오지 못했습니다.");
        const json = await res.json();
        setRows(json.data || []);
        setOptions((prev) => ({ ...prev, ...(json.options || {}) }));
        if (json.pagination) {
          setPagination(json.pagination);
        } else {
          setPagination((prev) => ({ ...prev, total: json.total ?? prev.total }));
        }
      } catch (err) {
        console.error(err);
        setRows([]);
        setError(err.message || "데이터를 불러오는데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, [queryString]);

  // 필터 입력 변경
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // 검색 제출
  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(queryString);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  // 상세 모달 (API 연동 예시)
  const openDetailsModal = async (seq) => {
    try {
      const res = await fetch(`/api/icrm/${seq}`, { cache: "no-store" });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "상세 정보를 불러오지 못했습니다.");
      // 상세 데이터는 모달 컴포넌트로 전달하여 렌더링하세요.
      console.info("상세 데이터", json.data);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // 삭제
  const handleDelete = async (seq) => {
    const confirmed = window.confirm("삭제하시겠습니까?");
    if (!confirmed) return;
    try {
      const res = await fetch(`/api/icrm/${seq}`, { method: "DELETE" });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "삭제에 실패했습니다.");
      await refreshList();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // 상태 변경 (select/input 공용)
  const handleStatusChange = async (seq, field, value) => {
    try {
      const res = await fetch("/api/icrm/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ seq, field, value }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "업데이트에 실패했습니다.");
      await refreshList();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  const refreshList = async () => {
    const res = await fetch(`/api/icrm?${queryString}`, { cache: "no-store" });
    const json = await res.json();
    setRows(json.data || []);
    if (json.pagination) setPagination(json.pagination);
  };

  // 엑셀 다운로드
  const handleDownload = () => {
    const params = queryString ? `?${queryString}` : "";
    window.location.href = `/api/icrm/excel/download${params}`;
  };

  // 엑셀 업로드
  const handleUploadClick = (type) => {
    if (!fileInputRef.current) return;
    fileInputRef.current.onchange = async () => {
      const file = fileInputRef.current?.files?.[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("excelFile", file);
      formData.append("type", type);

      try {
        const res = await fetch("/api/icrm/excel/upload", {
          method: "POST",
          body: formData,
        });
        const json = await res.json();
        if (!json.success) throw new Error(json.message || "업로드에 실패했습니다.");
        await refreshList();
        alert(json.message || "업로드 완료");
      } catch (err) {
        console.error(err);
        alert(err.message);
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    fileInputRef.current.click();
  };

  const toggleAdvanced = () => {
    const hasActiveFilter = Object.entries(filters).some(([k, v]) => v && !["month", "startdate", "enddate"].includes(k));
    return hasActiveFilter ? "inputbox inputbox_cap on" : "inputbox inputbox_cap";
  };

  const totalPages = Math.max(1, Math.ceil((pagination.total || 0) / pagination.perPage));

  return (
    <div className="cont_box">
      <h3 className="title" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        통합 DB 목록
        <button
          type="button"
          className="toggle-btn"
          onClick={() => document.querySelector(".input_box_2")?.classList.toggle("open")}
          style={{ background: "none", border: "none", cursor: "pointer", padding: "5px" }}
        >
          <i className="fas fa-chevron-down" />
        </button>
      </h3>

      <form onSubmit={handleSearch}>
        <div className={toggleAdvanced()}>
          <div
            className="searchbox"
            style={{ display: "flex", alignItems: "center", maxWidth: "100%", justifyContent: "space-between", gap: "12px" }}
          >
            <div className="month-search">
              <span>월별</span>
              <select name="month" value={filters.month} onChange={(e) => handleFilterChange("month", e.target.value)}>
                <option value="">전체</option>
              </select>
            </div>

            <div className="calendar" style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div className="input">
                <input
                  placeholder="시작 날짜"
                  type="date"
                  name="startdate"
                  value={filters.startdate}
                  onChange={(e) => handleFilterChange("startdate", e.target.value)}
                  className="datepicker"
                />
              </div>
              <span>~</span>
              <div className="input">
                <input
                  placeholder="마지막 날짜"
                  type="date"
                  name="enddate"
                  value={filters.enddate}
                  onChange={(e) => handleFilterChange("enddate", e.target.value)}
                  className="datepicker"
                />
              </div>
            </div>

            <div className="general-search">
              <input type="submit" value="검색" />
            </div>

            <button type="button" onClick={() => router.push("/icrm", { scroll: false })}>
              <i className="fa-solid fa-rotate-left" style={{ fontSize: 24 }} />
            </button>
          </div>

          <div className="input_box_2" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginTop: 20 }}>
            {[
              { key: "manager1", label: "1차 담당자" },
              { key: "manager2", label: "최종 담당자" },
              { key: "name", label: "이름" },
              { key: "funnel", label: "유입경로" },
              { key: "proc", label: "시술" },
              { key: "call_type", label: "콜 구분" },
              { key: "status2", label: "최종 상태" },
              { key: "inflow_dt", label: "DB유입날짜" },
              { key: "reserv_dt", label: "예약일" },
              { key: "recall_dt2", label: "최종 리콜일자" },
              { key: "hp", label: "연락처" },
              { key: "reserv_result", label: "예약결과" },
            ].map(({ key, label }) => (
              <div className="input_detail_group" key={key} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div className="input_detail_tit" style={{ minWidth: 90 }}>{label}</div>
                <input
                  type="text"
                  name={key}
                  value={filters[key]}
                  onChange={(e) => handleFilterChange(key, e.target.value)}
                  style={{ width: "100%" }}
                />
              </div>
            ))}
          </div>

          <div className="input_arr" style={{ display: "flex", justifyContent: "center", cursor: "pointer" }}>
            <i className="fa-solid fa-chevron-down" />
          </div>
        </div>
      </form>

      <div className="wrap-table100 s_mt30">
        <div className="table-actions" id="groupList" style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, gap: 12 }}>
          <div className="secondary-actions">
            <div className="action-group-container">
              <span className="action-group-label">엑셀 관리</span>
              <div className="action-group" style={{ display: "flex", gap: 8 }}>
                <button type="button" className="action-btn download-btn" onClick={handleDownload}>
                  <i className="fas fa-download" /> 다운로드
                </button>
                <button type="button" className="action-btn upload-btn" onClick={() => handleUploadClick("call")}>
                  <i className="fas fa-upload" /> 콜 DB 업로드
                </button>
                <button type="button" className="action-btn upload-btn" onClick={() => handleUploadClick("insta")}>
                  <i className="fas fa-upload" /> 인스타 DB 업로드
                </button>
              </div>
            </div>
          </div>
          <div className="primary-action" style={{ display: "flex", gap: 8 }}>
            <button type="button" className="action-btn add-btn primary">
              <i className="fas fa-plus-circle" /> 인스타 DB 추가
            </button>
            <button type="button" className="action-btn add-btn primary">
              <i className="fas fa-plus-circle" /> 콜 DB 추가
            </button>
          </div>
          <input type="file" ref={fileInputRef} accept=".xlsx,.csv" style={{ display: "none" }} />
        </div>

        <div className="table100">
          <table className={tableStyle.table}>
            <caption>통합 DB 목록</caption>
            <thead>
              <tr className="table100-head">
                <th>번호</th>
                <th>DB유입날짜</th>
                <th>최종 리콜일자</th>
                <th>최종 담당자</th>
                <th>이름</th>
                <th>연락처</th>
                <th>유입경로</th>
                <th>시술</th>
                <th>콜 구분</th>
                <th>최종 상태</th>
                <th>예약일</th>
                <th>예약결과</th>
                <th className="edit">자세히보기/삭제</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={50} style={{ textAlign: "center", padding: "30px 0" }}>
                    불러오는 중...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={50} style={{ color: "red", textAlign: "center", padding: "30px 0" }}>
                    {error}
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={50} style={{ textAlign: "center", padding: "30px 0" }}>
                    등록된 데이터가 없습니다.
                  </td>
                </tr>
              ) : (
                rows.map((row, idx) => {
                  const rowNumber = (pagination.total || rows.length) - ((pagination.page - 1) * pagination.perPage + idx);
                  return (
                    <tr key={row.seq || idx}>
                      <td>{rowNumber}</td>
                      <td>{row.inflow_dt?.split(" ")[0] || ""}</td>
                      <td>
                        <input
                          type="date"
                          value={row.recall_dt2 || ""}
                          onChange={(e) => handleStatusChange(row.seq, "recall_dt2", e.target.value)}
                          className="recall-badge"
                        />
                      </td>
                      <td>
                        <select
                          value={row["2nd_manager"] || ""}
                          onChange={(e) => handleStatusChange(row.seq, "2nd_manager", e.target.value)}
                          className="status-badge"
                        >
                          <option value="">선택</option>
                          {options.manager.map((opt) => (
                            <option key={opt.value || opt.label} value={opt.value}>
                              {opt.value}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>{row.name}</td>
                      <td>{row.hp}</td>
                      <td>
                        <select value={row.funnel || ""} onChange={(e) => handleStatusChange(row.seq, "funnel", e.target.value)}>
                          <option value="">선택</option>
                          {options.funnel?.map((opt) => (
                            <option key={opt.value || opt.label} value={opt.value}>
                              {opt.value}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>{row.proc}</td>
                      <td>
                        <select value={row.call_type || ""} onChange={(e) => handleStatusChange(row.seq, "call_type", e.target.value)}>
                          <option value="">선택</option>
                          {options.call_type?.map((opt) => (
                            <option key={opt.value || opt.label} value={opt.value}>
                              {opt.value}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <select value={row.status2 || ""} onChange={(e) => handleStatusChange(row.seq, "status2", e.target.value)} className="status-badge">
                          <option value="">선택</option>
                          {options.status?.map((opt) => (
                            <option key={opt.value || opt.label} value={opt.value}>
                              {opt.value}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.reserv_dt || ""}
                          onChange={(e) => handleStatusChange(row.seq, "reserv_dt", e.target.value)}
                          className="recall-badge"
                        />
                      </td>
                      <td>
                        <select
                          value={row.reserv_result || ""}
                          onChange={(e) => handleStatusChange(row.seq, "reserv_result", e.target.value)}
                          className="status-badge"
                        >
                          <option value="">선택</option>
                          {options.reserv_result?.map((opt) => (
                            <option key={opt.value || opt.label} value={opt.value}>
                              {opt.value}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <div className="btnlist" style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                          <a href="#" onClick={(e) => { e.preventDefault(); openDetailsModal(row.seq); }} className="color2">
                            자세히보기
                          </a>
                          <a href="#" onClick={(e) => { e.preventDefault(); handleDelete(row.seq); }} className="color3">
                            삭제
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="line_page_box" style={{ marginTop: 16, display: "flex", justifyContent: "flex-end", gap: 12 }}>
        <div>
          {pagination.page} / {totalPages} 페이지 (총 {pagination.total || rows.length}개)
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            disabled={pagination.page <= 1}
            onClick={() => setPagination((prev) => ({ ...prev, page: Math.max(1, prev.page - 1) }))}
          >
            이전
          </button>
          <button
            type="button"
            disabled={pagination.page >= totalPages}
            onClick={() => setPagination((prev) => ({ ...prev, page: Math.min(totalPages, prev.page + 1) }))}
          >
            다음
          </button>
        </div>
      </div>
    </div>
  );
}

