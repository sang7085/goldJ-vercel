"use client";

import {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
} from "react";
import { useRouter } from "next/navigation";
import { authAPI } from "@/lib/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const auth = useProvideAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const useProvideAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

  const checkToken = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("admin-auth.session-token");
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

      // 백엔드 응답 구조: { success, message, data: { valid, user } }
      const response = await authAPI.verifyAdminToken();
      const { valid, user } = response.data.data;
      // console.log(user);

      if (valid) {
        setIsAuthenticated(true);
        setUser(user);
        // 최신 사용자 정보로 로컬 스토리지 업데이트
        localStorage.setItem("admin-auth.user", JSON.stringify(user));
        return true;
      } else {
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem("admin-auth.session-token");
        localStorage.removeItem("admin-auth.user");
        return false;
      }
    } catch (error) {
      console.error("Auth verification failed:", error);
      setIsAuthenticated(false);
      setUser(null);
      localStorage.removeItem("admin-auth.session-token");
      localStorage.removeItem("admin-auth.user");
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 로그인 (관리자 전용)
  const login = async (credentials) => {
    try {
      const response = await authAPI.adminLogin(credentials);
      // 백엔드 응답 구조: { success, message, data: { accessToken, user } }
      const { accessToken, user } = response.data.data;

      localStorage.setItem("admin-auth.session-token", accessToken);
      localStorage.setItem("admin-auth.user", JSON.stringify(user));
      setIsAuthenticated(true);
      setUser(user);

      return { success: true, user };
    } catch (error) {
      console.error("Login failed:", error);

      let errorMessage = "로그인에 실패했습니다.";
      if (error.response) {
        const status = error.response.status;
        const data = error.response.data;
        switch (status) {
          case 401:
            errorMessage =
              data?.message || "아이디 또는 비밀번호가 올바르지 않습니다.";
            break;
          case 403:
            errorMessage = data?.message || "관리자 권한이 없습니다.";
            break;
          case 404:
            errorMessage = data?.message || "존재하지 않는 계정입니다.";
            break;
          case 500:
            errorMessage =
              "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
            break;
          default:
            errorMessage = data?.message || "로그인 중 오류가 발생했습니다.";
        }
      } else if (error.request) {
        errorMessage = "네트워크 연결을 확인해주세요.";
      }
      return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    try {
      // 백엔드 로그아웃 호출 생략 (토큰 삭제만으로 처리)
      // await authAPI.logout(); 
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("admin-auth.session-token");
      localStorage.removeItem("admin-auth.user");
      setIsAuthenticated(false);
      setUser(null);
      router.push("/login");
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
