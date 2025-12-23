/**
 * 사용자 폼 제출(Submission) 관련 API
 */

import { apiPost } from './apiFetch';
import { ApiResponse } from '@/types/api.type';

export interface SubmissionFormData {
  code: string;
  cate?: string;
  name: string;
  hp: string;
  title: string;
  content?: string;
  email?: string;
  pwd?: string;
  reserveDate?: string;
  reserveTime?: string;
  attachments?: string[];
  etc1?: string;
  etc2?: string;
  etc3?: string;
  etc4?: string;
  etc5?: string;
  ip?: string;
}

/**
 * 사용자 폼 제출
 * 백엔드 API: POST /submission
 * 
 * @param data - 폼 제출 데이터
 * @returns 제출 결과
 * 
 * @example
 * // 랜딩 페이지 폼 제출
 * await submitForm({
 *   code: 'LANDING',
 *   name: '홍길동',
 *   hp: '01012345678',
 *   title: '상담 신청',
 * });
 */
export async function submitForm(
  data: SubmissionFormData,
): Promise<ApiResponse<unknown>> {
  return apiPost('/submission', {
    code: data.code,
    name: data.name,
    // hp: data.hp.replace(/[^0-9]/g, ''), // 하이픈 제거
    hp: data.hp,
    title: data.title,
    cate: data.cate,
    content: data.content,
    email: data.email,
    pwd: data.pwd,
    reserveDate: data.reserveDate,
    reserveTime: data.reserveTime,
    attachments: data.attachments,
    etc1: data.etc1 || '',
    etc2: data.etc2 || '',
    etc3: data.etc3 || '',
    etc4: data.etc4 || '',
    etc5: data.etc5 || '',
  });
}

