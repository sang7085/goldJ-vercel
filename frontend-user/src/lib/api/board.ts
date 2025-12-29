/**
 * 게시판(Board) 관련 API
 */

import { apiGet } from './apiFetch';
import { ApiResponse, PaginatedResponse, PaginatedData } from '@/types/api.type';

export interface BoardData {
  seq: number;
  title: string;
  content: string;
  code: string;
  cate?: string;
  thumbnail?: string;
  attachments?: string[];
  isActive: number;
  etc1?: string;
  etc2?: string;
  etc3?: string;
  etc4?: string;
  etc5?: string;
  etc6?: string;
  etc7?: string;
  etc8?: string;
  etc9?: string;
  etc10?: string;
  createdAt?: string;
  updatedAt?: string;
  writer?: string;
}

export interface BoardDetailData extends BoardData {
  date: string;
  category?: string;
  prevBoard?: { seq: number; title: string } | null;
  nextBoard?: { seq: number; title: string } | null;
}

export interface BoardListParams {
  code: string; // 'PROMOTION' | 'COLUMN' 등
  page?: number;
  itemsPerPage?: number;
  pagingLimit?: number;
  search?: string;
  category?: string;
  state?: string;
}

/**
 * 게시판 목록 조회
 * 백엔드 API: GET /board
 * 
 * @param params - 조회 파라미터
 * @returns 페이지네이션이 포함된 게시판 목록
 * 
 * @example
 * const result = await getBoardList({ code: 'PROMOTION', page: 1, itemsPerPage: 10 });
 * const columns = await getBoardList({ code: 'COLUMN', page: 1, search: '검색어' });
 */
export async function getBoardList(
  params: BoardListParams,
): Promise<PaginatedResponse<BoardData>> {
  const response = await apiGet<PaginatedData<BoardData>>('/board', {
    params: {
      code: params.code,
      page: params.page || 1,
      itemsPerPage: params.itemsPerPage || 10,
      pagingLimit: params.pagingLimit || 10,
      search: params.search || '',
      category: params.category || '',
      isAdmin: false,
    },
  });
  
  return response as PaginatedResponse<BoardData>;
}

/**
 * 메인 페이지용 게시물 조회 (code별)
 * 백엔드 API: GET /board/main/:code
 * code별로 다른 조건으로 메인 페이지 노출 게시물 반환
 * - PROMO: etc1 === '1'인 것만
 * - 기타 code: 활성화된 모든 게시물
 * 
 * @param code 게시판 코드 (예: 'PROMO', 'NEWS' 등)
 * @param limit 조회할 개수 (기본값: 10)
 * @returns 메인 페이지에 노출할 게시물 목록
 * 
 * @example
 * const promotions = await getMainBoards('PROMO', 5);
 */
export async function getMainBoards(
  code: string,
  limit: number = 10,
): Promise<ApiResponse<BoardData[]>> {
  return apiGet<BoardData[]>(`/board/main/${code}`, {
    params: { limit },
  });
}

/**
 * 게시판 상세 조회
 * 백엔드 API: GET /board/{seq}
 * 
 * @param seq - 게시물 시퀀스 번호
 * @param isAdmin - 관리자 모드 여부 (기본값: false)
 * @returns 게시판 상세 데이터
 * 
 * @example
 * const data = await getBoard(1, false);
 * const news = await getBoard(2, false);
 */
export async function getBoard(
  seq: number,
  isAdmin: boolean = false,
): Promise<ApiResponse<BoardDetailData>> {
  return apiGet<BoardDetailData>(`/board/${seq}`, {
    params: { isAdmin },
  });
}

