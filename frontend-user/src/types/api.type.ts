// 기본 API 응답 형식 (필수 필드)
export interface BaseApiResponse {
  success: boolean;
  message: string;
  data: unknown;
}

// 제너릭 API 응답 (타입 안전성)
export interface ApiResponse<T = unknown> extends BaseApiResponse {
  data: T | null;
}

// 페이지네이션 공통 타입
export interface PaginationInfo {
  page: number;
  total: number;
  itemsPerPage: number;
  pagingLimit: number;
}

// 페이지네이션이 있는 리스트 응답의 공통 구조
export interface PaginatedData<T> {
  items: T[];
  pagination: PaginationInfo;
}

// 페이지네이션이 있는 API 응답 타입 헬퍼
export type PaginatedResponse<T> = ApiResponse<PaginatedData<T>>;

export const BoardType = {
  EVENT: 'EVENT',
  BOARD: 'BOARD',
  NEWS: 'NEWS',
  REVIEW: 'REVIEW',
  YOUTUBE: 'YOUTUBE',
} as const;

export const SubmissionType = {
  RESERVE: 'RESERVE',
  COUNSEL: 'COUNSEL',
  ADVERT: 'ADVERT',
  EVENT: 'EVENT',
  QUICK: 'QUICK',
} as const;

export type SubmissionType = (typeof SubmissionType)[keyof typeof SubmissionType];
export type BoardType = (typeof BoardType)[keyof typeof BoardType];