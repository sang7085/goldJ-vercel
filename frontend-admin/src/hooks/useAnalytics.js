"use client";

import { useState, useEffect } from "react";
import dayjs from "dayjs";
import { analyticsAPI } from "@/lib/api";
import { useStatistics } from "@/context/statisticsContext";

/**
 * 공통 통계 테이블 훅
 * - type: 통계 타입 (visitor, day, week, month 등)
 * - initDateRange: 'today' | 'week' | null  (초기 날짜 범위 설정 방식)
 * - useDateRange: 날짜 범위 사용 여부
 * - itemsPerPageDefault: 페이지당 아이템 수
 * - transformItems: 응답 items 가공용 함수 (예: week 요일 채우기 등)
 */
export function useAnalytics({
  type,
  initDateRange = "today",
  useDateRange = true,
  itemsPerPageDefault = 8,
  transformItems,
}) {
  const { startDate, endDate, setStartDate, setEndDate } = useStatistics();

  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage] = useState(itemsPerPageDefault);
  const [data, setData] = useState([]);

  // 초기 날짜 범위 세팅 (이미 값이 있는 경우에는 덮어쓰지 않음)
  useEffect(() => {
    if (!useDateRange) return;
    // 사용자가 이미 날짜를 선택했다면 그대로 둠
    if (startDate || endDate) return;

    if (initDateRange === "today") {
      const today = dayjs().format("YYYY-MM-DD");
      setStartDate(today);
      setEndDate(today);
    }

    if (initDateRange === "week") {
      const today = dayjs().format("YYYY-MM-DD");
      const weekAgo = dayjs().subtract(6, "day").format("YYYY-MM-DD");
      setStartDate(weekAgo);
      setEndDate(today);
    }
  }, [useDateRange, initDateRange, startDate, endDate, setStartDate, setEndDate]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const params = {
        type,
        page: currentPage,
        limit: itemsPerPage,
      };

      if (useDateRange) {
        params.startDate = startDate;
        params.endDate = endDate;
      }

      const response = await analyticsAPI.getAnalytics(params);
      let items = response?.data?.data.items || [];

      if (typeof transformItems === "function") {
        items = transformItems(items);
      }

      setData(items);
      setTotalItems(response?.data?.total || 0);
    } catch (error) {
      console.error("통계 데이터 가져오기 실패:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, type, startDate, endDate]);

  // 날짜 범위 변경 시 페이지를 1로 리셋
  useEffect(() => {
    setCurrentPage(1);
  }, [type, startDate, endDate]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return {
    data,
    isLoading,
    currentPage,
    totalItems,
    itemsPerPage,
    handlePageChange,
  };
}


