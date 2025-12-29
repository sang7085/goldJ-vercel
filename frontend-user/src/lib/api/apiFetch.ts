import { ApiResponse } from '@/types/api.type';
import { isValidApiResponse } from '@/lib/api/apiValidation';
import { API_URL } from '@/lib/api/config';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface FetchOptions extends Omit<RequestInit, 'method' | 'body'> {
  method?: HttpMethod;
  params?: Record<string, string | number | boolean> | undefined;
  // body?: Record<string, unknown> | undefined;
  body?: unknown;
  validator?: (data: unknown) => boolean;
}

/**
 * API 요청 시 반복된 코드(에러 처리와 응답 검증 등)의 중복을 제거하기 위해 따로 함수화 시킨 것
 */
export async function apiFetch<T>(url: string, options?: FetchOptions): Promise<ApiResponse<T>> {
  const { params, body, method = 'GET', ...fetchOptions } = options || {};

  try {
    // 쿼리 파라미터 처리
    let fullUrl = `${API_URL}${url}`;
    if (params) {
      const queryParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        queryParams.append(key, String(value));
      });
      fullUrl += `?${queryParams.toString()}`;
    }
    // fetch 옵션 구성
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(fetchOptions.headers as Record<string, string> || {}),
    };

    // 토큰이 있으면 Authorization 헤더에 추가
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('user-auth.session-token');
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    const fetchConfig: RequestInit = {
      method,
      // cache: method === 'GET' ? 'force-cache' : 'no-store',
      cache: 'no-store',
      headers,
      ...fetchOptions,
    };

    // body가 있으면 추가 (GET은 제외)
    if (body && method !== 'GET') {
      if (body instanceof FormData) {
        fetchConfig.body = body;
        // FormData일 경우 Content-Type 헤더를 제거하여 브라우저가 자동으로 설정하게 함 (boundary 포함)
        delete (fetchConfig.headers as unknown as Record<string, string>)['Content-Type'];
      } else {
        fetchConfig.body = JSON.stringify(body);
      }
    }

    // API 요청
    const res = await fetch(fullUrl, fetchConfig);

    // HTTP 상태 에러 처리
    if (!res.ok) {
      // 401 에러 시 토큰 삭제 및 인증 상태 초기화
      if (res.status === 401 && typeof window !== 'undefined') {
        localStorage.removeItem('user-auth.session-token');
        localStorage.removeItem('user-auth.user');
        // 로그인 모달이 열려있지 않은 경우에만 모달 열기 (무한 리다이렉트 방지)
        const isAuthPage = window.location.pathname.includes('/sign-in') || 
                          window.location.pathname.includes('/sign-up') ||
                          window.location.pathname.includes('/auth/callback');
        if (!isAuthPage) {
          // 커스텀 이벤트를 발생시켜 Header에서 모달 열기
          window.dispatchEvent(new CustomEvent('openAuthModal'));
        }
      }

      let errorData: Record<string, unknown> = {};
      try {
        errorData = await res.json();
      } catch (error) {
        console.error('JSON_PARSE_ERROR:', error);
        // JSON이 아닐 경우(HTML 에러 페이지 등) 대비
        errorData = { message: await res.text() };
      }

      console.error('HTTP_ERROR:', {
        status: res.status,
        url: fullUrl,
        backendMessage: errorData,
      });

      return {
        success: false,
        // 백엔드 메시지가 있으면 리턴 메시지로 사용 (없으면 기본값)
        message: Array.isArray(errorData.message)
          ? errorData.message.join(', ')
          : (errorData.message as string) || '요청 처리 중 오류가 발생했습니다.',
        data: null,
      };
    }

    // JSON 파싱
    const result = await res.json();

    // API 응답 필수 형식 검증 (success, message, data)
    if (!isValidApiResponse(result)) {
      return {
        success: false,
        message: 'INVALID_RESPONSE_FORMAT',
        data: null,
      };
    }

    // API 응답 타입 검증 (커스텀 validator)
    if (options?.validator && !options.validator(result.data)) {
      return {
        success: false,
        message: 'INVALID_RESPONSE_TYPE',
        data: null,
      };
    }

    // API 응답 success인지 확인
    if (!result.success) {
      return {
        success: false,
        message: result.message,
        data: null,
      };
    }

    return result as ApiResponse<T>;
  } catch (error) {
    console.error('NETWORK_ERROR:', error);
    return {
      success: false,
      message: '네트워크 연결을 확인해주세요',
      data: null,
    };
  }
}

/**
 * GET 요청
 */
export function apiGet<T>(
  url: string,
  options?: Omit<FetchOptions, 'method' | 'body'>
): Promise<ApiResponse<T>> {
  return apiFetch<T>(url, { ...options, method: 'GET' });
}

/**
 * POST 요청
 */
export function apiPost<T>(
  url: string,
  body: unknown = undefined,
  options?: Omit<FetchOptions, 'method' | 'body'>
): Promise<ApiResponse<T>> {
  return apiFetch<T>(url, { ...options, method: 'POST', body });
}

/**
 * PUT 요청
 */
export function apiPut<T>(
  url: string,
  body: unknown = undefined,
  options?: Omit<FetchOptions, 'method' | 'body'>
): Promise<ApiResponse<T>> {
  return apiFetch<T>(url, { ...options, method: 'PUT', body });
}

/**
 * DELETE 요청
 */
export function apiDelete<T>(
  url: string,
  options?: Omit<FetchOptions, 'method' | 'body'>
): Promise<ApiResponse<T>> {
  return apiFetch<T>(url, { ...options, method: 'DELETE' });
}

/**
 * PATCH 요청
 */
export function apiPatch<T>(
  url: string,
  body: unknown = undefined,
  options?: Omit<FetchOptions, 'method' | 'body'>
): Promise<ApiResponse<T>> {
  return apiFetch<T>(url, { ...options, method: 'PATCH', body });
}
