import { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import {
  userAPI,
  boardAPI,
  submissionAPI,
  popupAPI,
} from "@/lib/api";
import { useRouter } from "next/navigation";

export function useUtils(data, fetchData, setData, apiType) {
  const router = useRouter();
  const [utilBox, setUtilBox] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // API 선택
  const getAPI = () => {
    switch (apiType) {
      case "user":
        return userAPI;
      case "board":
        return boardAPI;
      case "submission":
        return submissionAPI;
      case "popup":
        return popupAPI;
      default:
        return submissionAPI;
    }
  };

  const api = getAPI();

  // 클라이언트 사이드 확인
  useEffect(() => {
    setIsClient(true);
  }, []);

  // 유틸박스 토글
  const handleUtilBoxClick = () => {
    setUtilBox(!utilBox);
  };

  // 전체 선택 처리
  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    if (checked) {
      const allseqs = data.map((item) => item.seq);
      setSelectedItems(allseqs);
    } else {
      setSelectedItems([]);
    }
  };

  // 개별 항목 선택 처리
  const handleSelectItem = (seq) => {
    setSelectedItems((prev) => {
      if (prev.includes(seq)) {
        const newSelected = prev.filter((item) => item !== seq);
        setSelectAll(false);
        return newSelected;
      } else {
        const newSelected = [...prev, seq];
        setSelectAll(newSelected.length === data.length);
        return newSelected;
      }
    });
  };

  // 예약 상태 업데이트 처리 (예약 전용)
  const handleStatusUpdate = async (seq, status) => {
    if (apiType !== "reservation") {
      console.warn("Status update is only available for reservations");
      return;
    }

    try {
      await api.updateReservationStatus(seq, status);

      // 상태 업데이트 후 데이터 다시 불러오기
      const response = await api.getReservation(seq);
      if (setData) {
        setData(response.data);
      }
      if (fetchData) {
        fetchData();
      }
    } catch (error) {
      alert(
        `상태 업데이트 실패: ${error.response?.data?.message || error.message}`
      );
    }
  };

  // 단일 항목 삭제 처리
  const handleSingleDelete = async (seq) => {
    if (isClient && window.confirm("정말 삭제하시겠습니까?")) {
      try {
        if (apiType === "user") {
          await api.deleteUser(seq);
        } else if (apiType === "board") {
          await api.deleteBoard(seq);
        } else if (apiType === "submission") {
          await api.deleteSubmission(seq);
        } else if (apiType === "popup") {
          await api.deletePopup(seq);
        }
        alert("삭제되었습니다.");

        // 페이지 리다이렉트 (API 타입에 따라)
        if (apiType === "user") {
          router.push("/user");
        } else if (apiType === "board") {
          router.push("/board?code=" + code);
        } else if (apiType === "submission") {
          router.push("/submission");
        } else if (apiType === "popup") {
          router.push("/popup");
        }
      } catch (error) {
        alert(`삭제 실패: ${error.response?.data?.message || error.message}`);
      }
    }
  };

  // 선택 삭제 처리
  const handleDeleteSelected = async () => {
    if (selectedItems.length === 0) {
      alert("삭제할 항목을 선택해주세요.");
      return;
    }
    if (isClient && window.confirm("선택한 항목을 삭제하시겠습니까?")) {
      try {
        if (apiType === "submission") {
          await Promise.all(
            selectedItems.map((seq) => api.deleteSubmission(seq))
          );
        } else if (apiType === "board") {
          await Promise.all(selectedItems.map((seq) => api.deleteBoard(seq)));
        } else if (apiType === "popup") {
          await Promise.all(selectedItems.map((seq) => api.deletePopup(seq)));
        } else if (apiType === "user") {
          const result = await Promise.all(selectedItems.map((seq) => api.deleteUser(seq)));
          console.log(result);
        }

        alert("선택한 항목이 삭제되었습니다.");
        fetchData(); // 목록 새로고침
        setSelectedItems([]); // 선택 초기화
        setSelectAll(false); // 전체 선택 해제
        setUtilBox(false); // 유틸박스 닫기
      } catch (error) {
        console.error("Delete error:", error);
        alert("삭제 중 오류가 발생했습니다.");
      }
    }
  };

  // 엑셀 다운로드 처리
  const handleExcelDownload = () => {
    if (!isClient) return;

    try {
      let header, excelData;

      if (apiType === "reservation") {
        header = [
          "번호",
          "예약분류",
          "예약일",
          "예약시간",
          "유입경로",
          "검색어",
          "예약여부",
          "글쓴이",
          "작성일",
          "조회",
        ];
        excelData = data.map((item) => [
          item.seq,
          item.subject,
          item.reserveDate,
          item.reserveTime,
          item.path,
          item.keyword,
          item.status === 1
            ? "예약완료"
            : item.status === 0
            ? "예약대기"
            : "예약취소",
          item.name,
          item.credate,
          item.ip,
        ]);
      } else if (apiType === "notice") {
        header = ["번호", "제목", "내용", "작성일", "조회수"];
        excelData = data.map((item) => [
          item.seq,
          item.title,
          item.content,
          item.credate,
          item.view_count || 0,
        ]);
      } else if (apiType === "news") {
        header = ["번호", "제목", "URL", "작성자", "작성일", "공지여부"];
        excelData = data.map((item) => [
          item.seq,
          item.title,
          item.url,
          item.writer,
          item.credate,
          item.notice === 1 ? "공지" : "일반",
        ]);
      } else if (apiType === "review") {
        header = ["번호", "제목", "내용", "작성자", "작성일", "평점"];
        excelData = data.map((item) => [
          item.seq,
          item.title,
          item.content,
          item.writer,
          item.credate,
          item.rating || 0,
        ]);
      } else if (apiType === "youtube") {
        header = ["번호", "제목", "URL", "작성자", "작성일"];
        excelData = data.map((item) => [
          item.seq,
          item.title,
          item.url,
          item.writer,
          item.credate,
        ]);
      } else if (apiType === "popup") {
        header = ["번호", "제목", "내용", "작성자", "작성일", "노출여부"];
        excelData = data.map((item) => [
          item.seq,
          item.title,
          item.content,
          item.writer,
          item.credate,
          item.status === 1 ? "노출" : "미노출",
        ]);
      } else if (apiType === "banner") {
        header = ["번호", "제목", "URL", "작성일", "노출여부", "순서"];
        excelData = data.map((item) => [
          item.seq,
          item.title,
          item.url,
          item.credate,
          item.status === 1 ? "노출" : "미노출",
          item.sort,
        ]);
      }

      const ws = XLSX.utils.aoa_to_sheet([header, ...excelData]);
      const wb = XLSX.utils.book_new();
      const sheetName =
        apiType === "reservation"
          ? "예약목록"
          : apiType === "notice"
          ? "공지사항목록"
          : apiType === "news"
          ? "뉴스목록"
          : apiType === "review"
          ? "리뷰목록"
          : apiType === "youtube"
          ? "유튜브목록"
          : apiType === "popup"
          ? "팝업목록"
          : "배너목록";
      XLSX.utils.book_append_sheet(wb, ws, sheetName);
      const fileName =
        apiType === "reservation"
          ? `예약목록_${new Date().toLocaleDateString()}.xlsx`
          : apiType === "notice"
          ? `공지사항목록_${new Date().toLocaleDateString()}.xlsx`
          : apiType === "news"
          ? `뉴스목록_${new Date().toLocaleDateString()}.xlsx`
          : apiType === "review"
          ? `리뷰목록_${new Date().toLocaleDateString()}.xlsx`
          : apiType === "youtube"
          ? `유튜브목록_${new Date().toLocaleDateString()}.xlsx`
          : apiType === "popup"
          ? `팝업목록_${new Date().toLocaleDateString()}.xlsx`
          : `배너목록_${new Date().toLocaleDateString()}.xlsx`;
      XLSX.writeFile(wb, fileName);
      setUtilBox(false); // 다운로드 후 유틸박스 닫기
    } catch (error) {
      console.error("Excel download error:", error);
      alert("엑셀 다운로드 중 오류가 발생했습니다.");
    }
  };

  return {
    utilBox,
    selectedItems,
    selectAll,
    isClient,
    handleUtilBoxClick,
    handleSelectAll,
    handleSelectItem,
    handleDeleteSelected,
    handleExcelDownload,
    handleSingleDelete,
    handleStatusUpdate,
  };
}

// 단일 예약 삭제
export async function deleteReservation(seq, router) {
  if (
    typeof window !== "undefined" &&
    window.confirm("정말 삭제하시겠습니까?")
  ) {
    try {
      await reservationAPI.deleteReservation(seq);
      alert("삭제되었습니다.");
      if (router) router.push("/reserve");
    } catch (error) {
      alert(`삭제 실패: ${error.response?.data?.message || error.message}`);
    }
  }
}

// 예약 상태 업데이트
export async function updateReservationStatus(seq, status, setReserve) {
  try {
    await reservationAPI.updateReservationStatus(seq, status);

    // 상태 업데이트 후 데이터 다시 불러오기
    const response = await reservationAPI.getReservation(seq);
    if (setReserve) {
      setReserve(response.data);
    }
    // alert("상태가 업데이트되었습니다.");
  } catch (error) {
    alert(
      `상태 업데이트 실패: ${error.response?.data?.message || error.message}`
    );
  }
}
