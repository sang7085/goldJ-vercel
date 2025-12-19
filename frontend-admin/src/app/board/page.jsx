"use client";
import style from "./board.module.css";
import Link from "next/link";
import Searchbar from "@/components/form/Searchbar";
import tableStyle from "@/components/layout/table.module.css";
import { useMemo, useState, useEffect, useCallback } from "react";
import { boardAPI } from "@/lib/api";
import PaginationWrapper from "@/components/common/PaginationWrapper";
import { useUtils } from "@/hooks/useUtils";
import dayjs from "dayjs";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  BOARD_FILTERS,
  BOARD_TITLES,
  CATEGORY_LABELS,
} from "@/lib/constants/boardConstants";
import { convertImageUrl, convertImageUrls } from "@/lib/image-utils";
import Modal from "@/components/layout/modal";

// attachments 파싱 함수
const parseAttachments = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (typeof value === "string") {
    if (!value.trim()) return [];
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("첨부파일 파싱 실패:", e, value);
      return [];
    }
  }
  return [];
};

// 이미지 파일인지 확인
const isImageFile = (url) => {
  if (!url) return false;
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg'];
  const lowerUrl = url.toLowerCase();
  return imageExtensions.some(ext => lowerUrl.includes(ext));
};

export default function BoardPage() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") || "BOARD";

  // 필터링
  const [selectedCate, setSelectedCate] = useState("");
  const [searchType, setSearchType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage] = useState(8);

  const [data, setData] = useState([]);
  const [copiedStates, setCopiedStates] = useState({}); // 각 행의 복사 상태 관리
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]); // 모달에 표시할 이미지 목록
  const [selectedImageIndex, setSelectedImageIndex] = useState(null); // 현재 선택된 이미지 인덱스

  // 게시판 제목 매핑
  const boardTitle = BOARD_TITLES[code] || BOARD_TITLES.DEFAULT;
    
  // 게시판의 필터 옵션
  const currentFilters = BOARD_FILTERS[code] || [];

  // 카테고리 라벨 가져오기 (메모이제이션)
  const categoryLabelMap = useMemo(() => CATEGORY_LABELS[code] || {}, [code]);

  const getCategoryLabel = (cate) => {
    if (!cate) return "-";
    return categoryLabelMap[cate] || cate;
  };
  
  // 데이터 조회
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const requestParams = {
        code: code,
        page: currentPage,
        itemsPerPage: itemsPerPage,
        search: searchTerm,
        isAdmin: true,
      };

      if (selectedCate) {
        if (code === "EVENT") {
          requestParams.state = selectedCate;
        } else {
          requestParams.category = selectedCate;
        }
      }

      const response = await boardAPI.getBoards(requestParams);

      const responseData = response?.data?.data || {};
      const { items = [], pagination = {} } = responseData;
      const { total = 0 } = pagination;

      const formattedItems = items.map((item) => {
        const youtubeVideoId = item.etc1;
        const youtubeThumbnail =
          code === "YOUTUBE" && youtubeVideoId
            ? `https://img.youtube.com/vi/${youtubeVideoId}/mqdefault.jpg`
            : null;

        return {
          ...item,
          credate: dayjs(item.createdAt).format("YYYY-MM-DD"),
          thumbnailUrl: item.thumbnail || youtubeThumbnail || null,
        };
      });
      
      setData(formattedItems);
      setTotalItems(total);
      setTotalPages(Math.ceil(total / itemsPerPage));
    } catch (err) {
      console.error("Error loading board data:", err);
      setData([]);
      setTotalItems(0);
      setTotalPages(0);
    } finally {
      setIsLoading(false);
    }
  }, [code, currentPage, itemsPerPage, searchTerm, selectedCate]);

  const {
    utilBox,
    selectedItems,
    selectAll,
    handleUtilBoxClick,
    handleSelectAll,
    handleSelectItem,
    handleDeleteSelected,
  } = useUtils(data, fetchData, null, "board", code); 

  // code 변경 시 페이지 초기화 및 재조회
  useEffect(() => {
    setCurrentPage(1);
    setSearchTerm("");
    setSearchType("");
    setSelectedCate("");
  }, [code]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSearch = () => {
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleCategoryChange = (e) => {
    setSelectedCate(e.target.value);
    setCurrentPage(1);
  };

  // 랜딩 이미지 모달 열기
  const handleOpenLandingImageModal = (item) => {
    // attachments는 이미 배열일 수도 있고, JSON 문자열일 수도 있음
    // 안전하게 파싱 (배열이면 그대로, JSON 문자열이면 파싱)
    let attachments = [];
    if (item.attachments) {
      if (Array.isArray(item.attachments)) {
        attachments = item.attachments;
      } else if (typeof item.attachments === 'string') {
        try {
          attachments = JSON.parse(item.attachments);
        } catch (e) {
          console.error('attachments 파싱 실패:', e);
          attachments = [];
        }
      }
    }
    // 이미지 파일만 필터링
    const imageUrls = attachments.filter(url => isImageFile(url));
    setModalImages(imageUrls);
    setSelectedImageIndex(null);
    setIsModalOpen(true);
  };

  // 모달 닫기
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalImages([]);
    setSelectedImageIndex(null);
  };

  // 이미지 클릭 시 크게 보기
  const handleImageClick = (index) => {
    setSelectedImageIndex(index);
  };

  // 큰 이미지 모달 닫기
  const handleCloseImageModal = () => {
    setSelectedImageIndex(null);
  };

  const writeLink = `/board/form?code=${code}`;

  return (
    <div className="cont_box">
      <h3 className="title">{boardTitle}</h3>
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
              {currentFilters.length > 0 && (
                <select
                  value={selectedCate}
                  onChange={handleCategoryChange}
                >
                  <option value="">전체</option>
                  {currentFilters.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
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
                  <th>상태</th>
                  {(code === 'BNF') && <th>카테고리</th>}
                  {(code === 'LANDING') && 
                    <>
                      <th>분류</th>
                      <th style={{ width: '300px', maxWidth: '300px' }}>URL 복사</th>
                    </>
                  }
                  <th>제목</th>
                  {/* {code === 'EVENT' && <>
                    <th>이벤트 기간 (시작일 ~ 종료일)</th>
                  </>} */}
                  {code !== 'COLUMN' && <th>썸네일</th>}
                  {code === 'POPUP' && <th>페이지</th>}
                  {code === 'LANDING' && <th>랜딩 이미지</th>}
                  <th>작성자</th>
                  <th>작성일</th>
                  {/* <th>조회수</th> */}
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={code === 'YOUTUBE' ? 7 : 6}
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
                        <td><span className={`state ${item.isActive === 1 ? '_3' : '_4'}`}>
                          {item.isActive === 1 ? "사용중" : "미사용"}</span></td>
                        {(code === 'BNF') && 
                        <td><span className="state _2">{getCategoryLabel(item.cate)}</span></td>} 
                        {code === 'LANDING' && 
                          <>
                            <td>{item.cate}</td>
                            <td style={{ width: '300px', maxWidth: '300px', padding: '0 20px' }}>
                              {(() => {
                                const secret = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
                                const utmParams = new URLSearchParams({
                                  seq: item.seq.toString(),
                                  code: code,
                                  secret: secret,
                                  ...(item.utm_source || item.etc3) && { utm_source: item.utm_source || item.etc3 },
                                  ...(item.utm_medium || item.etc4) && { utm_medium: item.utm_medium || item.etc4 },
                                  ...(item.utm_campaign || item.etc5) && { utm_campaign: item.utm_campaign || item.etc5 },
                                  ...(item.utm_content || item.etc6) && { utm_content: item.utm_content || item.etc6 },
                                  ...(item.utm_term || item.etc7) && { utm_term: item.utm_term || item.etc7 },
                                });
                                const url = `https://yebbeun.com/landing/index.php?${utmParams.toString()}`;
                                const isCopied = copiedStates[item.seq];
                                const maxLength = 50;
                                const displayUrl = url.length > maxLength ? url.substring(0, maxLength) + '...' : url;
                                
                                return (
                                  <div style={{ cursor: 'pointer', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} onClick={async () => {
                                    try {
                                      await navigator.clipboard.writeText(url);
                                      setCopiedStates(prev => ({ ...prev, [item.seq]: true }));
                                      setTimeout(() => {
                                        const shouldNavigate = window.confirm('복사되었습니다.\n해당 url로 이동하시겠습니까?');
                                        if (shouldNavigate) {
                                          window.open(url, '_blank');
                                        }
                                        setCopiedStates(prev => ({ ...prev, [item.seq]: false }));
                                      }, 100);
                                    } catch (err) {
                                      console.error('복사 실패:', err);
                                    }
                                  }}>
                                    <span style={{ textDecoration: 'underline' }}>{displayUrl}</span>
                                  </div>
                                );
                              })()}
                            </td>
                          </>
                        }
                        <td>
                          <Link
                            href={`/board/form?code=${code}&seq=${item.seq}`}
                            className={tableStyle.title_td}
                          >
                            <p className="">{item.title}</p>
                          </Link>
                        </td>
                        {code !== 'COLUMN' && <td>
                          {item.thumbnailUrl ? (
                            <img 
                              src={convertImageUrl(item.thumbnailUrl)} 
                              alt={item.title} 
                              width={50} 
                              height={50}
                              loading="lazy"
                              style={{
                                objectFit: 'cover',
                                display: 'block'
                              }}
                              onError={(e) => {
                                console.error('이미지 로드 실패:', convertImageUrl(item.thumbnailUrl));
                              }}
                            />
                          ) : (
                            <p>-</p>
                          )}
                        </td>}
                        {code === 'POPUP' && <td>{item.cate ? getCategoryLabel(item.cate) : '-'}</td>}
                        {code === 'LANDING' && (
                          <td>
                            {(() => {
                              // attachments는 이미 배열일 수도 있고, JSON 문자열일 수도 있음
                              let attachments = [];
                              if (item.attachments) {
                                if (Array.isArray(item.attachments)) {
                                  attachments = item.attachments;
                                } else if (typeof item.attachments === 'string') {
                                  try {
                                    attachments = JSON.parse(item.attachments);
                                  } catch (e) {
                                    attachments = [];
                                  }
                                }
                              }
                              const imageUrls = attachments.filter(url => isImageFile(url));
                              if (imageUrls.length > 0) {
                                return (
                                  <span
                                    style={{
                                      textDecoration: 'underline',
                                      cursor: 'pointer',
                                      color: '#569ddd'
                                    }}
                                    onClick={() => handleOpenLandingImageModal(item)}
                                  >
                                    미리보기
                                  </span>
                                );
                              }
                              return <span>-</span>;
                            })()}
                          </td>
                        )}
                        <td>{item.writer || '-'}</td>
                        <td>{item.etc10 || item.credate}</td>
                        {/* <td>{item.hit || 0}</td> */}
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan="10"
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
                      <Link href={writeLink}>글쓰기</Link>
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
      {/* 랜딩 이미지 모달 */}
      <Modal
        width={900}
        height={700}
        title="랜딩 이미지 미리보기"
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      >
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '16px',
          maxHeight: '650px',
          overflowY: 'auto'
        }}>
          {modalImages.length > 0 ? (
            modalImages.map((imageUrl, index) => {
              const convertedUrl = convertImageUrl(imageUrl);
              return (
                <div
                  key={index}
                  style={{
                    cursor: 'pointer',
                    border: '1px solid #e6e6e8',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  onClick={() => handleImageClick(index)}
                >
                  <img
                    src={convertedUrl}
                    alt={`랜딩 이미지 ${index + 1}`}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: 'auto',
                      display: 'block',
                      objectFit: 'contain'
                    }}
                    onError={(e) => {
                      console.error('이미지 로드 실패:', convertedUrl);
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              );
            })
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
              표시할 이미지가 없습니다.
            </div>
          )}
        </div>
      </Modal>
      {/* 이미지 크게 보기 모달 */}
      {selectedImageIndex !== null && modalImages[selectedImageIndex] && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          onClick={handleCloseImageModal}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '90%',
              maxHeight: '90%',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseImageModal}
              style={{
                position: 'absolute',
                top: '-40px',
                right: 0,
                background: 'none',
                border: 'none',
                color: '#fff',
                fontSize: '32px',
                cursor: 'pointer',
                padding: '8px 16px',
                zIndex: 10001
              }}
            >
              ×
            </button>
            <img
              src={convertImageUrl(modalImages[selectedImageIndex])}
              alt={`랜딩 이미지 ${selectedImageIndex + 1}`}
              style={{
                maxWidth: '100%',
                maxHeight: '90vh',
                height: 'auto',
                display: 'block',
                objectFit: 'contain'
              }}
              onError={(e) => {
                console.error('이미지 로드 실패:', convertImageUrl(modalImages[selectedImageIndex]));
                e.target.style.display = 'none';
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

