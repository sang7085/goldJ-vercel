"use client";

import style from "./popup.module.css";
import Link from "next/link";
import Image from "next/image";
import Searchbar from "@/components/form/Searchbar";
import tableStyle from "@/components/layout/table.module.css";
import ImageModal from "@/components/common/ImageModal";
import { useState, useEffect, useCallback } from "react";
import { popupAPI } from "@/lib/api";
import PaginationWrapper from "@/components/common/PaginationWrapper";
import { useUtils } from "@/hooks/useUtils";
import dayjs from "dayjs";
import { convertImageUrl } from "@/lib/image-utils";

const POPUP_FILTERS = [
  { value: "active", label: "사용중" },
  { value: "inactive", label: "미사용" },
];

export default function PopupPage() {
  const [searchType, setSearchType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage] = useState(8);

  const [selectedImageUrl, setSelectedImageUrl] = useState(null);
  const [selectedImageTitle, setSelectedImageTitle] = useState("");

  const [data, setData] = useState([]);
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = {
        page: currentPage,
        itemsPerPage: itemsPerPage,
        search: searchTerm,
        isAdmin: true,
      };

      if (selectedFilter === "active") {
        params.isActive = 1;
      } else if (selectedFilter === "inactive") {
        params.isActive = 0;
      }

      const response = await popupAPI.getPopups(params);

      const responseData = response?.data?.data || {};
      const { items = [], pagination = {} } = responseData;
      const { total = 0 } = pagination;

      const formattedData = items.map((item) => ({
        ...item,
        credate: dayjs(item.createdAt).format("YYYY-MM-DD"),
        startDate: item.startDate ? dayjs(item.startDate).format("YYYY-MM-DD") : '-',
        endDate: item.endDate ? dayjs(item.endDate).format("YYYY-MM-DD") : '-',
      }));

      setData(formattedData);
      setTotalItems(total);
      setTotalPages(Math.ceil(total / itemsPerPage));
    } catch (err) {
      console.error("Error loading popups:", err);
      setData([]);
      setTotalItems(0);
      setTotalPages(0);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, itemsPerPage, selectedFilter, searchTerm]);

  const {
    utilBox,
    selectedItems,
    selectAll,
    handleUtilBoxClick,
    handleSelectAll,
    handleSelectItem,
    handleDeleteSelected,
  } = useUtils(data, fetchData, null, "popup");

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSearch = () => {
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleFilterChange = (e) => {
    setSelectedFilter(e.target.value);
    setCurrentPage(1); // 필터 변경 시 1페이지로 초기화
  };

  const handleThumbnailClick = (item) => {
    // 이미지 URL 변환
    const imageUrl = item.imgPc && item.imgPc.startsWith('http')
      ? item.imgPc
      : `${process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || "http://localhost:4000"}${item.imgPc}`;
    setSelectedImageUrl(convertImageUrl(imageUrl));
    setSelectedImageTitle(item.title || "");
  };

  const handleCloseModal = () => {
    setSelectedImageUrl(null);
    setSelectedImageTitle("");
  };

  return (
    <div className="cont_box">
      <h3 className="title">팝업 설정</h3>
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
              <select
                value={selectedFilter}
                onChange={handleFilterChange}
              >
                <option value="">전체</option>
                {POPUP_FILTERS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <Searchbar
                searchType={searchType}
                searchValue={searchTerm}
                onSearchTypeChange={setSearchType}
                onSearchValueChange={setSearchTerm}
                onSearch={handleSearch}
                searchOptions={[
                  { value: "", label: "전체" },
                  { value: "title", label: "제목" },
                  { value: "content", label: "내용" },
                ]}
              />
            </div>
          </div>
          <div className="line">
            <table className={tableStyle.table}>
              <thead>
                <tr className="">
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
                  <th>제목</th>
                  <th>썸네일</th>
                  <th>URL</th>
                  <th>사용기간</th>
                  <th>사용여부</th>

                  <th>순서(내림차순)</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={8}
                      style={{ textAlign: "center", padding: "30px 0" }}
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
                          <Link
                            href={`/popup/form?seq=${item.seq}`}
                            className={tableStyle.title_td}
                          >
                            <p className="">{item.title}</p>
                          </Link>
                        </td>
                        <td>
                          {item.imgPc ? (
                            <img
                              className={style.thumbImg}
                              src={convertImageUrl(item.imgPc)}
                              onClick={() => {
                                handleThumbnailClick(item);
                              }}
                              alt={item.title || ""}
                              width={50}
                              height={50}
                              loading="lazy"
                              style={{
                                objectFit: 'cover',
                                cursor: 'pointer'
                              }}
                            />
                          ) : (
                            <p>-</p>
                          )}
                        </td>
                        <td>{item.url ? item.url : "-"}</td>
                        <td>
                          {item.startDate} ~ {item.endDate}
                        </td>
                        <td>
                          {item.isActive === 1 ? (
                            <span className="state _3">사용중</span>
                          ) : (
                            <span className="state _4">미사용</span>
                          )}
                        </td>
                        <td>{item.sort}</td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={10}
                      style={{ textAlign: "center", padding: "30px 0" }}
                    >
                      검색 결과가 없습니다.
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
                    <li onClick={handleDeleteSelected}>선택삭제</li>
                    <li>
                      <Link href="/popup/form">글쓰기</Link>
                    </li>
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
      <ImageModal
        images={selectedImageUrl ? [selectedImageUrl] : []}
        isOpen={!!selectedImageUrl}
        onClose={handleCloseModal}
        title={selectedImageTitle || "이미지 미리보기"}
        width={900}
        height={700}
      />
    </div>
  );
}
