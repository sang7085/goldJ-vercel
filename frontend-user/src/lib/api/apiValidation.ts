import { ApiResponse, BaseApiResponse } from '@/types/api.type';

/**
 * API 응답 형식 검증
 * 필수 응답값인 success, message, data 필드 확인
 */
export function isValidApiResponse(data: unknown): data is BaseApiResponse {
  const record = data as Record<string, unknown>;

  return (
    typeof data === 'object' &&
    data !== null &&
    'success' in data &&
    'message' in data &&
    'data' in data &&
    typeof record.success === 'boolean' &&
    typeof record.message === 'string'
  );
}

/**
 * 타입 안전한 API 응답 검증 (제너릭으로 data 타입까지 검증 가능)
 */
export function validateApiResponse<T>(
  data: unknown,
  validator?: (data: unknown) => data is T
): data is ApiResponse<T> {
  if (!isValidApiResponse(data)) {
    return false;
  }

  // 커스텀 validator가 있으면 data도 검증
  if (validator) {
    return validator(data.data);
  }

  return true;
}

/**
 * API 응답 안전하게 파싱 (응답이 잘못 되었을 경우 null 반환)
 */
export function parseApiResponse<T>(
  data: unknown,
  validator?: (data: unknown) => data is T
): { response: ApiResponse<T> | null; error: string | null } {
  if (!isValidApiResponse(data)) {
    return {
      response: null,
      error: 'INVALID_RESPONSE_FORMAT',
    };
  }

  if (validator && !validator(data.data)) {
    return {
      response: null,
      error: 'INVALID_DATA_FORMAT',
    };
  }

  return {
    response: data as ApiResponse<T>,
    error: null,
  };
}
