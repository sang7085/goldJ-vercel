export interface BaseApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
}

// export interface PaginatedResponse<T> {
//   items: T[]; // 반환 데이타
//   total: number; // 전체 레코드 수
//   page?: number; // 현재 페이지
//   limit?: number; // 페이지당 아이템 수
//   metadata?: any; // 추가 정보 (공지사항, 필터 옵션 등)
// }

// export interface ApiResponse<T> {
//   success: boolean; // 요청 성공/실패 여부
//   data: PaginatedResponse<T>; // 실제 데이터 (PaginatedResponse 형태)
//   message?: string; // 응답 메시지 (선택적)
// }
