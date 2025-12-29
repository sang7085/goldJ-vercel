/**
 * 게시판(Board) 관련 API
 */

import { apiGet } from './apiFetch';
import { ApiResponse } from '@/types/api.type';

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
}

/**
 * 게시판 데이터 조회
 * 백엔드 API: GET /board/{seq}
 * 
 * @param seq - 게시물 시퀀스 번호
 * @param isAdmin - 관리자 모드 여부 (기본값: false)
 * @returns 게시판 데이터
 * 
 * @example
 * const data = await getBoard(1, false);
 * const news = await getBoard(2, false);
 */
export async function getBoard(
  seq: number,
  isAdmin: boolean = false,
): Promise<ApiResponse<BoardData>> {
  return apiGet<BoardData>(`/board/${seq}`, {
    params: { isAdmin },
  });
}

