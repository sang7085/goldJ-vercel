"use client";

import { useState, useEffect, useCallback } from "react";
import { submissionAPI, boardAPI } from "@/lib/api";
import { useUtils } from "@/hooks/useUtils";
import dayjs from "dayjs";
import { useSearchParams } from "next/navigation";

export function useSubmissionPage() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") || "RESERVE";

  const [searchType, setSearchType] = useState("name");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLanding, setSelectedLanding] = useState(""); // 선택된 랜딩페이지
  const [landingPages, setLandingPages] = useState([]); // 랜딩페이지 목록
  const [isLoading, setIsLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage] = useState(10);

  const [data, setData] = useState([]);

  // 문의 유형 제목 매핑
  const getSubmissionTitle = (codeValue) => {
    switch (codeValue) {
      case "RESERVE":
        return "온라인 예약";
      case "COUNSEL":
        return "온라인 상담";
      case "ADVERT":
        return "제휴/광고";
      case "EVENT":
        return "이벤트 신청";
      case "QUICK":
        return "빠른 상담";
      case "LANDING":
        return "랜딩 DB";
      default:
        return "문의 관리";
    }
  };

  // 랜딩페이지 목록 조회 (LANDING 코드일 때만)
  const fetchLandingPages = useCallback(async () => {
    if (code !== "LANDING") {
      setLandingPages([]);
      return;
    }
    try {
      const response = await boardAPI.getBoards({
        code: "LANDING",
        page: 1,
        itemsPerPage: 100, // 모든 랜딩페이지 가져오기
        isAdmin: true,
      });
      const items = response?.data?.data?.items || response?.data?.items || [];
      setLandingPages(items);
    } catch (err) {
      console.error("Error loading landing pages:", err);
      setLandingPages([]);
    }
  }, [code]);

  // 데이터 조회
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = {
        code: code,
        page: currentPage,
        itemsPerPage,
      };
      
      // 검색 타입에 따라 다른 파라미터 전달
      if (searchTerm) {
        if (searchType === "title") {
          // 제목으로 검색
          params.title = searchTerm;
        } else {
          // 기본 검색 (이름, 연락처, 내용)
          params.search = searchTerm;
        }
      }
      
      // LANDING 코드이고 랜딩페이지가 선택된 경우, 제목으로 필터링
      if (code === "LANDING" && selectedLanding) {
        params.title = selectedLanding;
      }
      
      const response = await submissionAPI.getSubmissions(params);

      const responseData = response?.data?.data || {};
      const { items = [], pagination = {} } = responseData;
      const { total = 0 } = pagination;

      const formattedItems = items.map((item) => ({
        ...item,
        credate: dayjs(item.createdAt).format("YYYY-MM-DD"),
        reserveDate: item.reserveDate
          ? dayjs(item.reserveDate).format("YYYY-MM-DD")
          : "-",
        reserveTime: item.reserveTime
          ? dayjs(item.reserveTime).format("HH:mm")
          : "-",
      }));

      setData(formattedItems);
      setTotalItems(total);
      setTotalPages(Math.ceil(total / itemsPerPage));
    } catch (err) {
      console.error("Error loading submission data:", err);
      setData([]);
      setTotalItems(0);
      setTotalPages(0);
    } finally {
      setIsLoading(false);
    }
  }, [code, currentPage, itemsPerPage, searchTerm, searchType, selectedLanding]);

  // 랜딩페이지 목록 조회
  useEffect(() => {
    fetchLandingPages();
  }, [fetchLandingPages]);

  const {
    utilBox,
    selectedItems,
    selectAll,
    handleUtilBoxClick,
    handleSelectAll,
    handleSelectItem,
    handleDeleteSelected,
  } = useUtils(data, fetchData, null, "submission");

  // code 변경 시 페이지 초기화
  useEffect(() => {
    setCurrentPage(1);
    setSearchTerm("");
    setSearchType("name");
    setSelectedLanding("");
  }, [code]);

  // 페이지/코드 변경 시 데이터 조회
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSearch = () => {
    setCurrentPage(1);
    fetchData();
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return {
    code,
    submissionTitle: getSubmissionTitle(code),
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
  };
}


