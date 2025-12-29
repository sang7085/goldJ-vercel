/**
 * 인증(Auth) 관련 API
 * 회원가입, 로그인, 아이디 찾기, 비밀번호 찾기 등
 */

import { apiPost } from './apiFetch';
import { ApiResponse } from '@/types/api.type';
import { SignInSchema, SignUpSchema } from '@/schemas/auth.schemas';
import { z } from 'zod';

// ==================== 타입 정의 ====================

export interface SignInData {
  id: string;
  pwd: string;
  autoLogin?: boolean;
}

export interface SignInResponse {
  accessToken: string;
  user: {
    seq: number;
    id: string;
    name: string;
    email: string;
    hp: string;
    role: string;
    isActive: number;
  };
}

export interface SignUpData {
  id: string;
  pwd: string;
  name: string;
  email: string;
  hp: string; // 하이픈 포함 가능 (백엔드에서 검증)
}

export interface SignUpResponse {
  accessToken: string;
  user: {
    seq: number;
    id: string;
    name: string;
    email: string;
    hp: string;
    role: string;
    isActive: number;
  };
}

export interface CheckIdResponse {
  available: boolean;
}

export interface CheckEmailResponse {
  available: boolean;
}

export interface FindIdData {
  name: string;
  hp: string; // 하이픈 제거된 숫자만 (백엔드 검증)
  email: string;
}

export interface FindIdResponse {
  id: string;
}

export interface FindPwdData {
  id: string;
  name: string;
  hp: string; // 하이픈 제거된 숫자만 (백엔드 검증)
  email: string;
}

export interface FindPwdResponse {
  message: string;
}

// ==================== API 함수 ====================

/**
 * 로그인
 * 백엔드 API: POST /auth/sign-in
 */
export async function signIn(
  data: z.infer<typeof SignInSchema>,
  autoLogin?: boolean,
): Promise<ApiResponse<SignInResponse>> {
  return apiPost<SignInResponse>('/auth/sign-in', {
    id: data.id,
    pwd: data.pwd,
    autoLogin: autoLogin ?? false,
  });
}

/**
 * 회원가입
 * 백엔드 API: POST /auth/sign-up
 */
export async function signUp(
  data: z.infer<typeof SignUpSchema>,
): Promise<ApiResponse<SignUpResponse>> {
  // hp에서 하이픈 제거 (백엔드 검증을 위해 숫자만 전송)
  const hpWithoutHyphen = data.hp.replace(/[^0-9]/g, '');
  
  return apiPost<SignUpResponse>('/auth/sign-up', {
    id: data.id,
    pwd: data.pwd,
    name: data.name,
    email: data.email,
    hp: hpWithoutHyphen,
  });
}

/**
 * 아이디 중복 확인
 * 백엔드 API: POST /auth/check/id
 */
export async function checkIdAvailability(
  id: string,
): Promise<ApiResponse<CheckIdResponse>> {
  return apiPost<CheckIdResponse>('/auth/check/id', { id });
}

/**
 * 이메일 중복 확인
 * 백엔드 API: POST /auth/check/email
 */
export async function checkEmailAvailability(
  email: string,
): Promise<ApiResponse<CheckEmailResponse>> {
  return apiPost<CheckEmailResponse>('/auth/check/email', { email });
}

/**
 * 아이디 찾기
 * 백엔드 API: POST /auth/find/id
 */
export async function findId(
  data: FindIdData,
): Promise<ApiResponse<FindIdResponse>> {
  // hp에서 하이픈 제거 (백엔드 검증을 위해 숫자만 전송)
  const hpWithoutHyphen = data.hp.replace(/[^0-9]/g, '');
  
  return apiPost<FindIdResponse>('/auth/find/id', {
    name: data.name,
    hp: hpWithoutHyphen,
    email: data.email,
  });
}

/**
 * 비밀번호 찾기 (임시 비밀번호 발급)
 * 백엔드 API: POST /auth/find/pwd
 */
export async function findPwd(
  data: FindPwdData,
): Promise<ApiResponse<FindPwdResponse>> {
  // hp에서 하이픈 제거 (백엔드 검증을 위해 숫자만 전송)
  const hpWithoutHyphen = data.hp.replace(/[^0-9]/g, '');
  
  return apiPost<FindPwdResponse>('/auth/find/pwd', {
    id: data.id,
    name: data.name,
    hp: hpWithoutHyphen,
    email: data.email,
  });
}
