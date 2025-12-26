"use client";

import style from "../board/board.module.css";
import icrmStyle from "./icrm.module.css";
import Searchbar from "@/components/form/Searchbar";
import tableStyle from "@/components/layout/table.module.css";
import { useMemo, useState, useEffect, useCallback } from "react";
import PaginationWrapper from "@/components/common/PaginationWrapper";
import { useUtils } from "@/hooks/useUtils";
import dayjs from "dayjs";
import { useSearchParams, useRouter } from "next/navigation";
import Button from "./_components/Button";
import { Download } from "lucide-react";
import CallModal from "./_components/CallModal";
import InstaModal from "./_components/InstaModal";
import TiktokModal from "./_components/TiktokModal";

import { icrmAPI } from "@/lib/api";
import Toast from "@/components/common/Toast";
import { useToast } from "@/hooks/useToast";

export default function IcrmPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 다중 검색 토글
  const [isAdvancedSearchOpen, setIsAdvancedSearchOpen] = useState(false);

  // 다중 검색 필터 상태
  const [advancedFilters, setAdvancedFilters] = useState({
    month: "",
    startdate: "",
    enddate: "",
    manager1: "",
    manager2: "",
    name: "",
    funnel: "",
    proc: "",
    call_type: "",
    status2: "",
    inflow_dt: "",
    reserv_dt: "",
    recall_dt2: "",
    hp: "",
    reserv_result: "",
  });

  // 기본 검색 필터
  const [searchType, setSearchType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // 페이지네이션
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage] = useState(10);

  // 데이터
  const [data, setData] = useState([]);
  const [options, setOptions] = useState({
    manager: [],
    funnel: [],
    call_type: [],
    status: [],
    reserv_result: [],
  });

  // 모달 상태
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [isInstaModalOpen, setIsInstaModalOpen] = useState(false);
  const [isTiktokModalOpen, setIsTiktokModalOpen] = useState(false);
  const [editingItemSeq, setEditingItemSeq] = useState(null);
  const [editingItemCode, setEditingItemCode] = useState(null);

  // 토스트
  const { showToast, toastMessage, showToastMessage } = useToast();

  // 데이터 조회
  const fetchData = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setIsLoading(true);
    }
    try {
      const response = await icrmAPI.getList({
        page: currentPage,
        itemsPerPage: itemsPerPage,
        search: searchTerm,
        searchType: searchType,
        ...advancedFilters,
      });

      const responseData = response?.data?.data || {};
      const { items = [], pagination = {} } = responseData;
      const { total = 0 } = pagination;

      setData(items || []);
      if (responseData.options) {
        setOptions(responseData.options);
      }
      setTotalItems(total);
      setTotalPages(Math.ceil(total / itemsPerPage));
    } catch (err) {
      console.error("Error loading ICRM data:", err);
      setData([]);
      setTotalItems(0);
      setTotalPages(0);
    } finally {
      if (showLoading) {
        setIsLoading(false);
      }
    }
  }, [currentPage, itemsPerPage, searchTerm, searchType, advancedFilters]);

  const {
    utilBox,
    selectedItems,
    selectAll,
    handleUtilBoxClick,
    handleSelectAll,
    handleSelectItem,
    handleDeleteSelected,
  } = useUtils(data, fetchData, null, "submission"); // TODO: icrm API 타입 추가 필요

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSearch = () => {
    setCurrentPage(1);
    // TODO: 검색 실행 로직
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // 다중 검색 필터 변경
  const handleAdvancedFilterChange = (key, value) => {
    setAdvancedFilters((prev) => ({ ...prev, [key]: value }));
  };

  // 다중 검색 토글
  const toggleAdvancedSearch = () => {
    setIsAdvancedSearchOpen((prev) => !prev);
  };

  // 검색 초기화
  const handleDownload = () => {
    // TODO: 엑셀 다운로드 기능 구현
    console.log("다운로드 기능 구현 필요");
  };

  const handleReset = () => {
    setAdvancedFilters({
      month: "",
      startdate: "",
      enddate: "",
      manager1: "",
      manager2: "",
      name: "",
      funnel: "",
      proc: "",
      call_type: "",
      status2: "",
      inflow_dt: "",
      reserv_dt: "",
      recall_dt2: "",
      hp: "",
      reserv_result: "",
    });
    setSearchType("");
    setSearchTerm("");
    setCurrentPage(1);
  };

  // 고급 검색 활성화 여부 확인
  const isAdvancedSearchActive = useMemo(() => {
    return Object.entries(advancedFilters).some(
      ([key, value]) => value && !["month", "startdate", "enddate"].includes(key)
    );
  }, [advancedFilters]);

  // 필드명 한글 매핑
  const getFieldLabel = (field) => {
    const fieldMap = {
      funnel: "유입경로",
      call_type: "콜 구분",
      status2: "최종 상태",
      reserv_result: "예약결과",
      reserv_dt: "예약일",
    };
    return fieldMap[field] || field;
  };

  // 상태 변경 핸들러
  const handleStatusChange = async (seq, field, value) => {
    try {
      // 낙관적 업데이트: 로컬 상태 먼저 업데이트
      setData(prevData => 
        prevData.map(item => 
          item.seq === seq ? { ...item, [field]: value } : item
        )
      );
      
      await icrmAPI.updateItem(seq, { [field]: value });
      // 로딩 표시 없이 데이터만 갱신
      await fetchData(false);
      
      // 성공 토스트 표시
      const fieldLabel = getFieldLabel(field);
      showToastMessage(`${fieldLabel} 이(가) 변경되었습니다.`);
    } catch (err) {
      console.error("Error updating status:", err);
      // 에러 발생 시 원래 데이터로 복구
      await fetchData(false);
      alert(err.response?.data?.message || "상태 변경에 실패했습니다.");
    }
  };

  // 수정 모달 열기
  const handleViewDetail = async (seq) => {
    try {
      const response = await icrmAPI.getItem(seq);
      const item = response?.data?.data;
      if (item && item.code) {
        setEditingItemSeq(seq);
        setEditingItemCode(item.code);
        
        // code에 따라 해당 모달 열기
        if (item.code === 'CALL') {
          setIsCallModalOpen(true);
        } else if (item.code === 'INSTA') {
          setIsInstaModalOpen(true);
        } else if (item.code === 'TIKTOK') {
          setIsTiktokModalOpen(true);
        }
      } else {
        alert('데이터를 불러오는데 실패했습니다.');
      }
    } catch (error) {
      console.error('Error fetching item:', error);
      alert('데이터를 불러오는데 실패했습니다.');
    }
  };

  // 삭제
  const handleDelete = async (seq) => {
    if (!confirm("삭제하시겠습니까?")) return;
    try {
      await icrmAPI.deleteItem(seq);
      await fetchData();
    } catch (err) {
      console.error("Error deleting:", err);
      alert(err.response?.data?.message || "삭제에 실패했습니다.");
    }
  };

  return (
    <div className="cont_box icrm-page">
      <h3 className="title">통합 DB 목록</h3>
      
      {/* 다중 검색 컨테이너 */}
      <div className={`${style.card} ${icrmStyle.cardMarginBottom}`}>
        <div className={style.card_item}>
          <div>
            <div
              className={`${icrmStyle.inputbox} ${icrmStyle.inputbox_cap} ${
                isAdvancedSearchOpen || isAdvancedSearchActive ? icrmStyle.on : ""
              }`}
            >
              <div className={icrmStyle.searchbox}>
                <div className={icrmStyle.month_search}>
                  <span>월별</span>
                  <select
                    name="month"
                    value={advancedFilters.month}
                    onChange={(e) =>
                      handleAdvancedFilterChange("month", e.target.value)
                    }
                  >
                    <option value="">전체</option>
                    {/* TODO: 월별 옵션 동적 로드 */}
                  </select>
                </div>

                <div className={icrmStyle.calendar}>
                  <div className={icrmStyle.input}>
                    <input
                      placeholder="시작 날짜"
                      type="date"
                      name="startdate"
                      value={advancedFilters.startdate}
                      onChange={(e) =>
                        handleAdvancedFilterChange("startdate", e.target.value)
                      }
                    />
                  </div>
                  <span>~</span>
                  <div className={icrmStyle.input}>
                    <input
                      placeholder="마지막 날짜"
                      type="date"
                      name="enddate"
                      value={advancedFilters.enddate}
                      onChange={(e) =>
                        handleAdvancedFilterChange("enddate", e.target.value)
                      }
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className={icrmStyle.reset_btn}
                  onClick={handleReset}
                  title="초기화"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 4V1L8 5L12 9V6C15.31 6 18 8.69 18 12C18 15.31 15.31 18 12 18C8.69 18 6 15.31 6 12H4C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4Z"
                      fill="#121212"
                    />
                  </svg>
                </button>
              </div>

              <div className={icrmStyle.input_box_2}>
                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>1차 담당자</div>
                  <input
                    type="text"
                    name="manager1"
                    value={advancedFilters.manager1}
                    onChange={(e) =>
                      handleAdvancedFilterChange("manager1", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>최종 담당자</div>
                  <input
                    type="text"
                    name="manager2"
                    value={advancedFilters.manager2}
                    onChange={(e) =>
                      handleAdvancedFilterChange("manager2", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>이름</div>
                  <input
                    type="text"
                    name="name"
                    value={advancedFilters.name}
                    onChange={(e) =>
                      handleAdvancedFilterChange("name", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>유입경로</div>
                  <input
                    type="text"
                    name="funnel"
                    value={advancedFilters.funnel}
                    onChange={(e) =>
                      handleAdvancedFilterChange("funnel", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>시술</div>
                  <input
                    type="text"
                    name="proc"
                    value={advancedFilters.proc}
                    onChange={(e) =>
                      handleAdvancedFilterChange("proc", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>콜 구분</div>
                  <input
                    type="text"
                    name="call_type"
                    value={advancedFilters.call_type}
                    onChange={(e) =>
                      handleAdvancedFilterChange("call_type", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>최종 상태</div>
                  <input
                    type="text"
                    name="status2"
                    value={advancedFilters.status2}
                    onChange={(e) =>
                      handleAdvancedFilterChange("status2", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>DB유입날짜</div>
                  <input
                    type="text"
                    name="inflow_dt"
                    value={advancedFilters.inflow_dt}
                    onChange={(e) =>
                      handleAdvancedFilterChange("inflow_dt", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>예약일</div>
                  <input
                    type="text"
                    name="reserv_dt"
                    value={advancedFilters.reserv_dt}
                    onChange={(e) =>
                      handleAdvancedFilterChange("reserv_dt", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>최종 리콜일자</div>
                  <input
                    type="text"
                    name="recall_dt2"
                    value={advancedFilters.recall_dt2}
                    onChange={(e) =>
                      handleAdvancedFilterChange("recall_dt2", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>연락처</div>
                  <input
                    type="text"
                    name="hp"
                    value={advancedFilters.hp}
                    onChange={(e) =>
                      handleAdvancedFilterChange("hp", e.target.value)
                    }
                  />
                </div>

                <div className={icrmStyle.input_detail_group}>
                  <div className={icrmStyle.input_detail_tit}>예약결과</div>
                  <input
                    type="text"
                    name="reserv_result"
                    value={advancedFilters.reserv_result}
                    onChange={(e) =>
                      handleAdvancedFilterChange("reserv_result", e.target.value)
                    }
                  />
                </div>
              </div>

              <div
                className={icrmStyle.input_arr}
                onClick={toggleAdvancedSearch}
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 30 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    transition: "transform 0.4s",
                    transform: isAdvancedSearchOpen || isAdvancedSearchActive ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  <path
                    d="M15 20L8 13L9.41 11.59L15 17.17L20.59 11.59L22 13L15 20Z"
                    fill="#121212"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 버튼 컨테이너 */}
      <div className={style.card}>
        <div className={style.card_item}>
          <div className={icrmStyle.buttonContainer}>
            <div className={icrmStyle.buttonLeftGroup}>
              {/* <button
                type="button"
                onClick={handleDownload}
                className={icrmStyle.downloadButton}
              >
                <Download size={16} />
                다운로드
              </button> */}
              <Button type="call" onSuccess={() => fetchData(false)} />
              <Button type="insta" onSuccess={() => fetchData(false)} />
              <Button type="tiktok" onSuccess={() => fetchData(false)} />
            </div>
            <div className={icrmStyle.buttonRightGroup}>
              <button
                type="button"
                onClick={() => setIsCallModalOpen(true)}
                className={`${icrmStyle.addButton} ${icrmStyle.addButtonCall}`}
              >
                <span className={icrmStyle.addButtonIcon}>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 1V11M1 6H11"
                      stroke="#121212"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                CALL DB 추가
              </button>
              <button
                type="button"
                onClick={() => setIsInstaModalOpen(true)}
                className={`${icrmStyle.addButton} ${icrmStyle.addButtonInsta}`}
              >
                <span className={icrmStyle.addButtonIcon}>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 1V11M1 6H11"
                      stroke="#121212"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                INSTA DB 추가
              </button>
              <button
                type="button"
                onClick={() => setIsTiktokModalOpen(true)}
                className={`${icrmStyle.addButton} ${icrmStyle.addButtonInsta}`}
              >
                <span className={icrmStyle.addButtonIcon}>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 1V11M1 6H11"
                      stroke="#121212"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                TIKTOK DB 추가
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 목록 컨테이너 */}
      <div className={style.card}>
        <div className={style.card_item}>
          <div className={style.util}>
            <h4>
              목록{" "}
              <span className="num">
                {totalItems}개 | {currentPage}/{totalPages}페이지
              </span>
            </h4>
            <div className="search_box">
              {/* <Searchbar
                searchType={searchType}
                searchValue={searchTerm}
                onSearchTypeChange={setSearchType}
                onSearchValueChange={setSearchTerm}
                onSearch={handleSearch}
                searchOptions={[
                  { value: "", label: "전체" },
                  { value: "name", label: "이름" },
                  { value: "hp", label: "연락처" },
                  { value: "memo", label: "메모" },
                ]}
              /> */}
              {/* TODO: 다중 검색 버튼 추가 예정 */}
              {/* <button 
                type="button" 
                onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
                className="advanced-search-btn"
              >
                고급 검색
              </button> */}
            </div>
          </div>
          <div className={`line ${icrmStyle.tableWrapper}`}>
            <table className={tableStyle.table}>
              <thead>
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
                  <th className="edit">관리</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={14}
                      className={icrmStyle.tableCellCenter}
                    >
                      로딩중...
                    </td>
                  </tr>
                ) : data.length > 0 ? (
                  data.map((item, index) => {
                    const listNumber =
                      totalItems - (currentPage - 1) * itemsPerPage - index;
                    return (
                      <tr key={item.seq}>
                        <td>{listNumber}</td>
                        <td>
                          <div className="input_checkbox">
                            <input
                              type="checkbox"
                              id={`item-${item.seq}`}
                              name="seq"
                              value={item.seq}
                              checked={selectedItems.includes(item.seq)}
                              onChange={() => handleSelectItem(item.seq)}
                            />
                            <label htmlFor={`item-${item.seq}`}></label>
                          </div>
                        </td>
                        <td>
                          {item.inflow_dt
                            ? (() => {
                                const dateStr = String(item.inflow_dt);
                                // YYYY-MM-DD 형식 추출 (앞 10자리만)
                                const match = dateStr.match(/^\d{4}-\d{2}-\d{2}/);
                                return match ? match[0] : dateStr.substring(0, 10);
                              })()
                            : "-"}
                        </td>
                        <td>
                          <input
                            type="date"
                            value={item.recall_dt2 || ""}
                            onChange={(e) =>
                              handleStatusChange(
                                item.seq,
                                "recall_dt2",
                                e.target.value
                              )
                            }
                            className={`recall-badge ${icrmStyle.tableInput}`}
                          />
                        </td>
                        <td>
                          <select
                            value={item.manager2 || ""}
                            onChange={(e) =>
                              handleStatusChange(
                                item.seq,
                                "manager2",
                                e.target.value
                              )
                            }
                            className={`status-badge ${icrmStyle.tableSelect}`}
                          >
                            <option value="">선택</option>
                            {options.manager.map((opt) => (
                              <option
                                key={opt.value || opt}
                                value={opt.value || opt}
                              >
                                {opt.value || opt}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>{item.name || "-"}</td>
                        <td>{item.hp || "-"}</td>
                        <td>
                          <select
                            value={item.funnel || ""}
                            onChange={(e) =>
                              handleStatusChange(
                                item.seq,
                                "funnel",
                                e.target.value
                              )
                            }
                            className={icrmStyle.tableSelect}
                          >
                            <option value="">선택</option>
                            {options.funnel.map((opt) => (
                              <option
                                key={opt.value || opt}
                                value={opt.value || opt}
                              >
                                {opt.value || opt}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>{item.proc || "-"}</td>
                        <td>
                          <select
                            value={item.call_type || ""}
                            onChange={(e) =>
                              handleStatusChange(
                                item.seq,
                                "call_type",
                                e.target.value
                              )
                            }
                            className={icrmStyle.tableSelect}
                          >
                            <option value="">선택</option>
                            {options.call_type.map((opt) => (
                              <option
                                key={opt.value || opt}
                                value={opt.value || opt}
                              >
                                {opt.value || opt}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <select
                            value={item.status2 || ""}
                            onChange={(e) =>
                              handleStatusChange(
                                item.seq,
                                "status2",
                                e.target.value
                              )
                            }
                            className={`status-badge ${icrmStyle.tableSelect}`}
                          >
                            <option value="">선택</option>
                            {options.status.map((opt) => (
                              <option
                                key={opt.value || opt}
                                value={opt.value || opt}
                              >
                                {opt.value || opt}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <input
                            type="date"
                            value={item.reserv_dt || ""}
                            onChange={(e) =>
                              handleStatusChange(
                                item.seq,
                                "reserv_dt",
                                e.target.value
                              )
                            }
                            className={`recall-badge ${icrmStyle.tableInput}`}
                          />
                        </td>
                        <td>
                          <select
                            value={item.reserv_result || ""}
                            onChange={(e) =>
                              handleStatusChange(
                                item.seq,
                                "reserv_result",
                                e.target.value
                              )
                            }
                            className={`status-badge ${icrmStyle.tableSelect}`}
                          >
                            <option value="">선택</option>
                            {options.reserv_result.map((opt) => (
                              <option
                                key={opt.value || opt}
                                value={opt.value || opt}
                              >
                                {opt.value || opt}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <div className={icrmStyle.actionButtons}>
                            <button
                              type="button"
                              onClick={() => handleViewDetail(item.seq)}
                              className={icrmStyle.editButton}
                            >
                              수정
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={14}
                      className={icrmStyle.tableCellCenter}
                    >
                      등록된 데이터가 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className="line_page_box">
              <div className="garah_btn_box">
                <p className="garah_btn1" onClick={handleUtilBoxClick}>
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 30 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="30" height="30" rx="15" fill="#F7F7F7"></rect>
                    <path
                      d="M14.625 22.2692C14.2125 22.2692 13.8594 22.1223 13.5658 21.8285C13.2719 21.5348 13.125 21.1817 13.125 20.7692C13.125 20.3567 13.2719 20.0035 13.5658 19.7097C13.8594 19.416 14.2125 19.2692 14.625 19.2692C15.0375 19.2692 15.3906 19.416 15.6842 19.7097C15.9781 20.0035 16.125 20.3567 16.125 20.7692C16.125 21.1817 15.9781 21.5348 15.6842 21.8285C15.3906 22.1223 15.0375 22.2692 14.625 22.2692ZM14.625 16.5C14.2125 16.5 13.8594 16.353 13.5658 16.0592C13.2719 15.7655 13.125 15.4125 13.125 15C13.125 14.5875 13.2719 14.2344 13.5658 13.9407C13.8594 13.6469 14.2125 13.5 14.625 13.5C15.0375 13.5 15.3906 13.6469 15.6842 13.9407C15.9781 14.2344 16.125 14.5875 16.125 15C16.125 15.4125 15.9781 15.7655 15.6842 16.0592C15.3906 16.353 15.0375 16.5 14.625 16.5ZM14.625 10.7307C14.2125 10.7307 13.8594 10.5839 13.5658 10.2902C13.2719 9.99638 13.125 9.64321 13.125 9.23071C13.125 8.81821 13.2719 8.46513 13.5658 8.17146C13.8594 7.87763 14.2125 7.73071 14.625 7.73071C15.0375 7.73071 15.3906 7.87763 15.6842 8.17146C15.9781 8.46513 16.125 8.81821 16.125 9.23071C16.125 9.64321 15.9781 9.99638 15.6842 10.2902C15.3906 10.5839 15.0375 10.7307 14.625 10.7307Z"
                      fill="#B1AFB6"
                    ></path>
                  </svg>
                </p>
                {utilBox && (
                  <ul className={`garah_list bottom ${utilBox ? "on" : ""}`}>
                    {/* <li onClick={handleExcelDownload}>엑셀 다운로드</li> */}
                    <li onClick={handleDeleteSelected}>선택삭제</li>
                  </ul>
                )}
              </div>
              <PaginationWrapper
                currentPage={currentPage}
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 모달들 */}
      <CallModal
        isOpen={isCallModalOpen}
        onClose={() => {
          setIsCallModalOpen(false);
          setEditingItemSeq(null);
          setEditingItemCode(null);
        }}
        onSuccess={() => fetchData(false)}
        itemSeq={editingItemCode === 'CALL' ? editingItemSeq : null}
      />
      <InstaModal
        isOpen={isInstaModalOpen}
        onClose={() => {
          setIsInstaModalOpen(false);
          setEditingItemSeq(null);
          setEditingItemCode(null);
        }}
        onSuccess={() => fetchData(false)}
        itemSeq={editingItemCode === 'INSTA' ? editingItemSeq : null}
      />
      <TiktokModal
        isOpen={isTiktokModalOpen}
        onClose={() => {
          setIsTiktokModalOpen(false);
          setEditingItemSeq(null);
          setEditingItemCode(null);
        }}
        onSuccess={() => fetchData(false)}
        itemSeq={editingItemCode === 'TIKTOK' ? editingItemSeq : null}
      />

      {/* 토스트 알림 */}
      <Toast show={showToast} message={toastMessage} />
    </div>
  );
}
