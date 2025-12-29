'use client';

import {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
  ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import { signIn as apiSignIn, SignInResponse } from '@/lib/api/user';

interface User {
  seq: number;
  id: string;
  name: string;
  email: string;
  hp: string;
  role: string;
  isActive: number;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  login: (credentials: { id: string; pwd: string }, autoLogin?: boolean) => Promise<{ success: boolean; user?: User; error?: string }>;
  logout: () => Promise<void>;
  verifyAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const auth = useProvideAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const useProvideAuth = (): AuthContextType => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const checkToken = () => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('user-auth.session-token');
    }
    return null;
  };

  const verifyAuth = useCallback(async () => {
    setIsLoading(true);
    try {
      const token = checkToken();
      if (!token) {
        setIsAuthenticated(false);
        setUser(null);
        return false;
      }

      // 토큰이 있으면 사용자 정보를 localStorage에서 가져옴
      // 실제로는 API 호출로 검증해야 하지만, 사용자용 검증 API가 없으므로
      // localStorage에 저장된 사용자 정보로 인증 상태 확인
      const savedUser = localStorage.getItem('user-auth.user');
      if (savedUser) {
        try {
          const parsedUser = JSON.parse(savedUser);
          setIsAuthenticated(true);
          setUser(parsedUser);
          return true;
        } catch (error) {
          console.error('Failed to parse saved user:', error);
        }
      }

      // 사용자 정보가 없으면 인증 실패로 처리
      setIsAuthenticated(false);
      setUser(null);
      localStorage.removeItem('user-auth.session-token');
      localStorage.removeItem('user-auth.user');
      return false;
    } catch (error) {
      console.error('Auth verification failed:', error);
      setIsAuthenticated(false);
      setUser(null);
      localStorage.removeItem('user-auth.session-token');
      localStorage.removeItem('user-auth.user');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 로그인 (사용자)
  const login = async (
    credentials: { id: string; pwd: string },
    autoLogin: boolean = false,
  ): Promise<{ success: boolean; user?: User; error?: string }> => {
    try {
      const response = await apiSignIn(credentials, autoLogin);
      
      if (response.success && response.data) {
        const { accessToken, user: userData } = response.data;

        localStorage.setItem('user-auth.session-token', accessToken);
        localStorage.setItem('user-auth.user', JSON.stringify(userData));
        setIsAuthenticated(true);
        setUser(userData);

        return { success: true, user: userData };
      } else {
        return {
          success: false,
          error: response.message || '로그인에 실패했습니다.',
        };
      }
    } catch (error: any) {
      console.error('Login failed:', error);

      let errorMessage = '로그인에 실패했습니다.';
      if (error.response) {
        const status = error.response.status;
        const data = error.response.data;
        switch (status) {
          case 401:
            errorMessage =
              data?.message || '아이디 또는 비밀번호가 올바르지 않습니다.';
            break;
          case 404:
            errorMessage = data?.message || '존재하지 않는 계정입니다.';
            break;
          case 500:
            errorMessage =
              '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
            break;
          default:
            errorMessage = data?.message || '로그인 중 오류가 발생했습니다.';
        }
      } else if (error.request) {
        errorMessage = '네트워크 연결을 확인해주세요.';
      }
      return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    try {
      // 백엔드 로그아웃 호출 생략 (토큰 삭제만으로 처리)
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('user-auth.session-token');
      localStorage.removeItem('user-auth.user');
      setIsAuthenticated(false);
      setUser(null);
      // 로그아웃 후 메인 페이지로 이동
      router.push('/');
    }
  };

  useEffect(() => {
    verifyAuth();
  }, [verifyAuth]);

  return {
    isAuthenticated,
    isLoading,
    user,
    login,
    logout,
    verifyAuth,
  };
};

