"use client";

import style from "./submission.module.css";
import Searchbar from "@/components/form/Searchbar";
import PaginationWrapper from "@/components/common/PaginationWrapper";
import { useSubmissionPage } from "@/hooks/useSubmissionPage";
import SubmissionHeader from "./_components/SubmissionHeader";
import SubmissionRow from "./_components/SubmissionRow";
import tableStyle from "@/components/layout/table.module.css";

export default function SubmissionPage() {
  const {
    code,
    submissionTitle,
    searchType,
    setSearchType,
    searchTerm,
    setSearchTerm,
    selectedLanding,
    setSelectedLanding,
    landingPages,
    isLoading,
    currentPage,
    totalItems,
    totalPages,
    itemsPerPage,
    data,
    utilBox,
    selectedItems,
    selectAll,
    handleUtilBoxClick,
    handleSelectAll,
    handleSelectItem,
    handleDeleteSelected,
    handleSearch,
    handlePageChange,
  } = useSubmissionPage();

  return (
    <div className="cont_box">
      <h3 className="title">{submissionTitle}</h3>
      <div className={style.card}>
        <div className={style.card_item}>
          <div className={style.util}>
            <h4>
              목록{" "}
              <span className="num">
                {totalItems}개 | {currentPage}/{totalPages}페이지
              </span>
            </h4>
            <div className="search_box" style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              {code === "LANDING" && landingPages.length > 0 && (
                <select
                  value={selectedLanding}
                  onChange={(e) => {
                    setSelectedLanding(e.target.value);
                    handlePageChange(1);
                  }}
                  style={{
                    padding: "8px 12px",
                    border: "1px solid #e6e6e8",
                    borderRadius: "4px",
                    fontSize: "15px",
                    minWidth: "200px",
                  }}
                >
                  <option value="">랜딩페이지</option>
                  {landingPages.map((page) => (
                    <option key={page.seq} value={page.title}>
                      {page.title}
                    </option>
                  ))}
                </select>
              )}
              <Searchbar
                searchType={searchType}
                searchValue={searchTerm}
                onSearchTypeChange={setSearchType}
                onSearchValueChange={setSearchTerm}
                onSearch={handleSearch}
                searchOptions={[
                  { value: "", label: "전체" },
                  { value: "name", label: "이름" },
                  { value: "hp", label: "연락처" },
                  { value: "content", label: "내용" },
                  // ...(code === "LANDING" ? [{ value: "title", label: "제목" }] : []),
                ]}
              />
            </div>
          </div>
          <div className="line">
          <table className={tableStyle.table}>
              <thead>
                <SubmissionHeader
                  code={code}
                  selectAll={selectAll}
                  handleSelectAll={handleSelectAll}
                />
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={50}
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
                      <SubmissionRow
                        key={item.seq}
                        item={item}
                        rowNumber={listNumber}
                        code={code}
                        selectedItems={selectedItems}
                        handleSelectItem={handleSelectItem}
                      />
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={50}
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
    </div>
  );
}

