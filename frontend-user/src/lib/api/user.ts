import { SignInSchema, SignUpSchema } from '@/schemas/auth.schemas';
import { z } from 'zod';

// 1. 코드가 서버에서 실행 중인지 확인 (window 객체가 없으면 서버임)
const IS_SERVER = typeof window === 'undefined';

// 2. 실행 환경에 따라 올바른 API 주소 선택
const API_URL = IS_SERVER
  ? process.env.INTERNAL_API_URL // 서버: http://backend:4000/api
  : process.env.NEXT_PUBLIC_API_URL; // 클라이언트: http://localhost:4000/api

export const signUp = async (data: z.infer<typeof SignUpSchema>) => {
  const response = await fetch(`${API_URL}/auth/sign-up`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || '회원가입에 실패했습니다.');
  }

  return response.json();
};

export const signIn = async (data: z.infer<typeof SignInSchema>, autoLogin?: boolean) => {
  const response = await fetch(`${API_URL}/auth/sign-in`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...data,
      autoLogin: autoLogin ?? false,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || '로그인에 실패했습니다.');
  }

  return response.json();
};

export const checkIdAvailability = async (id: string): Promise<{ available: boolean }> => {
  const response = await fetch(`${API_URL}/auth/check/id`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ id }),
  });
  if (!response.ok) {
    throw new Error('아이디 중복 확인에 실패했습니다.');
  }
  const result = await response.json();
  return result.data;
};

export const checkEmailAvailability = async (email: string): Promise<{ available: boolean }> => {
  const response = await fetch(`${API_URL}/auth/check/email`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
  });
  if (!response.ok) {
    throw new Error('이메일 중복 확인에 실패했습니다.');
  }
  const result = await response.json();
  return result.data;
};
