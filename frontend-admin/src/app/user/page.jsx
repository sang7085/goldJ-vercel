"use client";

import style from "../board/board.module.css";
import Link from "next/link";
import Searchbar from "@/components/form/Searchbar";
import tableStyle from "@/components/layout/table.module.css";
import { useMemo, useState, useEffect, useCallback } from "react";
import { userAPI } from "@/lib/api";
import PaginationWrapper from "@/components/common/PaginationWrapper";
import { useUtils } from "@/hooks/useUtils";
import dayjs from "dayjs";

export default function UserPage() {
  // 필터링
  const [selectedRole, setSelectedRole] = useState("");
  const [searchType, setSearchType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage] = useState(8);

  const [data, setData] = useState([]);

  // 데이터 조회
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const requestParams = {
        page: currentPage,
        itemsPerPage: itemsPerPage,
        search: searchTerm,
        role: "USER",
      };

      const response = await userAPI.getUsers(requestParams);

      const responseData = response?.data?.data || {};
      // console.log(responseData);
      const { items = [], pagination = {} } = responseData;
      const { total = 0 } = pagination;

      const formattedItems = items.map((item) => ({
        ...item,
        credate: dayjs(item.createdAt).format("YYYY-MM-DD"),
      }));

      setData(formattedItems);
      setTotalItems(total);
      setTotalPages(Math.ceil(total / itemsPerPage));
    } catch (err) {
      console.error("Error loading user data:", err);
      setData([]);
      setTotalItems(0);
      setTotalPages(0);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, itemsPerPage, searchTerm]);

  const {
    utilBox,
    selectedItems,
    selectAll,
    handleUtilBoxClick,
    handleSelectAll,
    handleSelectItem,
    handleDeleteSelected,
  } = useUtils(data, fetchData, null, "user");

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSearch = () => {
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleRoleChange = (e) => {
    setSelectedRole(e.target.value);
    setCurrentPage(1);
  };

  const writeLink = `/user/form`;

  const roleOptions = [
    { value: "USER", label: "사용자" },
    { value: "ADMIN", label: "관리자" },
  ];

  const getRoleLabel = (role) => {
    const roleOption = roleOptions.find(option => option.value === role);
    return roleOption ? roleOption.label : role;
  };

  return (
    <div className="cont_box">
      <h3 className="title">회원 관리</h3>
      <div className={style.card}>
        <div className={style.card_item}>
          <div className={style.util}>
            <h4>
              목록{" "}
              <span className="num">
                {totalItems}개 | {currentPage}/{totalPages}페이지
              </span>
            </h4>
            <div className="search_box" >
              <select
                value={selectedRole}
                onChange={handleRoleChange}
              >
                <option value="">전체 권한</option>
                {roleOptions.map((option) => (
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
                  { value: "name", label: "이름" },
                  { value: "email", label: "이메일" },
                  { value: "id", label: "아이디" },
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
                  <th>아이디</th>
                  <th>이름</th>
                  <th>이메일</th>
                  <th>핸드폰</th>
                  <th>상태</th>
                  <th>권한</th>
                  <th>가입일</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={9}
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
                            href={"#"}
                            className={tableStyle.title_td}
                          >
                            <p className="">{item.id}</p>
                          </Link>
                        </td>
                        <td>{item.name || '-'}</td>
                        <td>{item.email || '-'}</td>
                        <td>{item.hp || '-'}</td>
                        <td>
                          <span className={`state ${item.isActive ? '_3' : '_4'}`}>
                            {item.isActive ? '회원' : '탈퇴'}
                          </span>
                        </td>
                        <td>
                          <span className={`state ${item.role === 'ADMIN' ? '_1' : '_2'}`}>
                            {getRoleLabel(item.role)}
                          </span>
                        </td>
                        <td>{item.credate}</td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={9}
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
                    <li onClick={handleDeleteSelected}>탈퇴처리</li>
                    {/* <li>
                      <Link href={writeLink}>회원등록</Link>
                    </li> */}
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
