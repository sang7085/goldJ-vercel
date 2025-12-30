/**
 * Popup 관련 API
 */

import { apiGet } from './apiFetch';
import { ApiResponse, PaginatedResponse, PaginatedData } from '@/types/api.type';

export interface PopupData {
  seq: number;
  code?: string | null;
  title: string;
  content?: string | null;
  url?: string | null;
  width?: string | null;
  height?: string | null;
  top?: string | null;
  left?: string | null;
  imgPc?: string | null;
  imgMo?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  sort: number;
  isActive: number;
  deletedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PopupListParams {
  page?: number;
  itemsPerPage?: number;
  search?: string;
  isAdmin?: boolean;
  isActive?: number;
}

/**
 * Popup 목록 조회
 */
export async function getPopupList(
  params?: PopupListParams,
): Promise<PaginatedResponse<PopupData>> {
  const response = await apiGet<PaginatedData<PopupData>>('/popup', {
    params: {
      page: params?.page ?? 1,
      itemsPerPage: params?.itemsPerPage ?? 50,
      ...(params?.search && { search: params.search }),
      ...(params?.isAdmin !== undefined && { isAdmin: params.isAdmin }),
      ...(params?.isActive !== undefined && { isActive: params.isActive }),
    },
  });
  
  return response as PaginatedResponse<PopupData>;
}

