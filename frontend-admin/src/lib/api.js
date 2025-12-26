import axios from "axios";

// API 기본 설정
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
});

// 요청 인터셉터 (토큰 추가)
api.interceptors.request.use(
  (config) => {
    // 로컬 스토리지에서 토큰 가져오기
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("admin-auth.session-token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

// 응답 인터셉터 (에러 처리)
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("Response error:", error);

    // 500 오류에 대한 특별 처리
    if (error.response?.status === 500) {
      console.error("Server Error (500):", error.response?.data);
      // 서버 오류 시 사용자에게 알림
      if (typeof window !== "undefined") {
        // alert("서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
      }
    }

    if (error.response?.status === 401) {
      // 로그인 페이지에서의 401 에러는 리다이렉트하지 않음
      const isLoginPage =
        typeof window !== "undefined" && window.location.pathname === "/login";

      if (!isLoginPage) {
        // 인증 에러 시 로그인 페이지로 리다이렉트 (로그인 페이지가 아닌 경우만)
        if (typeof window !== "undefined") {
          localStorage.removeItem("admin-auth.session-token");
          // 무한 리다이렉트 방지를 위해 현재 페이지가 이미 로그인 페이지가 아닌 경우에만 리다이렉트
          if (window.location.pathname !== "/login") {
            window.location.href = "/login";
          }
        }
      }
    }
    return Promise.reject(error);
  }
);

// ============================================ API 함수들 ============================================

// 인증 API
export const authAPI = {
  // 사용자 로그인
  // login: (credentials) => api.post("/auth/sign-in", credentials),

  // 관리자 로그인 (role : ADMIN)
  adminLogin: (credentials) => api.post("/auth/sign-in/admin", credentials),

  // 로그아웃
  // logout: () => api.post("/auth/logout"),

  // 토큰 검증
  // verifyToken: () => api.get("/auth/verify"),

  // 관리자 토큰 검증
  verifyAdminToken: () => api.get("/auth/verify/admin/"),
};

export const userAPI = {
  getUsers: (params = {}) => api.get("/user", { params }),
  getUser: (seq) => api.get(`/user/${seq}`),
  createUser: (data) => api.post("/user", data),
  updateUser: (seq, data) => api.put(`/user/${seq}`, data),
  deleteUser: (seq) => api.patch(`/user/${seq}`),
};

// 게시판 통합 API
export const boardAPI = {
  getBoards: (params = {}) => api.get("/board", { params }),
  getBoard: (seq, params = {}) =>
    api.get(`/board/${seq}`, { params: { isAdmin: true, ...params } }),
  createBoard: (data) => {
    const config = {};
    if (data instanceof FormData) {
      config.headers = { "Content-Type": undefined };
    }
    return api.post("/board", data, config);
  },
  updateBoard: (seq, data) => {
    const config = {};
    if (data instanceof FormData) {
      config.headers = { "Content-Type": undefined };
    }
    return api.patch(`/board/${seq}`, data, config);
  },
  deleteBoard: (seq) => api.delete(`/board/${seq}`),
  // 이미지 업로드 (에디터용)
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append("image", file);
    return api.post("/upload/editor-image", formData, {
      headers: { "Content-Type": undefined },
    });
  },
};

// 사용자 폼 통합 API
export const submissionAPI = {
  getSubmissions: (params = {}) => api.get("/submission", { params }),
  getSubmission: (seq, params = {}) =>
    api.get(`/submission/${seq}`, { params: { isAdmin: true, ...params } }),
  createSubmission: (data) => api.post("/submission", data),
  updateSubmission: (seq, data) => api.patch(`/submission/${seq}`, data),
  deleteSubmission: (seq) => api.delete(`/submission/${seq}`),
};

export const popupAPI = {
  getPopups: (params = {}) => api.get("/popup", { params }),
  getPopup: (seq) => api.get(`/popup/${seq}`),
  createPopup: (data) => {
    const config = {};
    if (data instanceof FormData) {
      config.headers = {
        "Content-Type": undefined,
      };
    }
    return api.post("/popup", data, config);
  },
  updatePopup: (seq, data) => {
    const config = {};
    if (data instanceof FormData) {
      config.headers = {
        "Content-Type": undefined,
      };
    }
    return api.patch(`/popup/${seq}`, data, config);
  },
  deletePopup: (seq) => api.delete(`/popup/${seq}`),

  // 이미지 업로드 (에디터용)
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append("image", file);

    return api.post("/upload/editor-image", formData, {
      headers: {
        "Content-Type": undefined,
      },
    });
  },
};

// 통계 / 애널리틱스 API
export const analyticsAPI = {
  // 통합 통계(테이블용)
  getAnalytics: (params = {}) => api.get(`/analytics`, { params }),
  // 대시보드 (컴포넌트에서 type, period 등을 직접 지정해서 호출)
  getDashboard: (params = {}) =>
    api.get(`/analytics/dashboard`, { params }),
};

// 대시보드 전용 API
export const dashboardAPI = {
  // 예약 현황 카드 (최근 예약 + 대기자 수)
  getReserveSummary: async () => {
      const res = await submissionAPI.getSubmissions({
      code: "RESERVE",
      page: 1,
      itemsPerPage: 5,
    });

    const items = res.data?.data?.items ?? res.data?.items ?? [];

    const reservations = items.map((item) => ({
      seq: item.seq,
      name: item.name,
      reserve_date: item.reserveDate
        ? String(item.reserveDate).slice(0, 10)
        : "",
      subject: item.cate || "",
      status: (() => {
        const s = item.status || "";
        if (s.includes("완료")) return 1;
        if (s.includes("취소")) return 2;
        return 0; // 예약대기
      })(),
    }));

      const waitingCnt = items.filter((item) => {
        const s = item.status || "";
        return !s || s === "" || s.includes("대기");
      }).length;

    // Reserve.jsx 에서 바로 구조분해 할 수 있도록 순수 데이터만 반환
    return {
      reservations,
      waitingCnt,
    };
  },

  // 페이지뷰 카드
  getPageViews: async (period = "") => {
    const res = await analyticsAPI.getDashboard({ type: "views", period });
    return res.data?.data?.items || [];
  },

  // 체류시간 카드
  getTimeOnSite: async (period = "") => {
    const res = await analyticsAPI.getDashboard({ type: "time", period });
    return res.data?.data || { labels: [], data: [], total_sessions: 0 };
  },

  // 트래픽 소스 카드 (도메인 통계)
  getTrafficSource: async (range = {}) => {
    const res = await analyticsAPI.getAnalytics({ type: "domain", ...range });
    return res.data?.data?.items || [];
  },

  // 방문자 카드 (시간대별 방문)
  getVisitors: async (range = {}) => {
    const res = await analyticsAPI.getAnalytics({ type: "time", ...range });
    return res.data?.data?.items || [];
  },

  getCountDashboard: async () => {
    const res = await api.get("/submission/countDashboard");
    return res.data.data || 0;
  },
};

// 설정/스케줄 API
export const settingAPI = {
  // 기본 환경 설정
  getSetting: () => api.get("/setting"),
  upsertSetting: (data) => api.put("/setting", data),
  // 예약 스케줄 및 환경 설정
  getSchedule: (params = {}) => api.get("/schedule", { params }),
  upsertSchedule: (data) => api.post("/schedule", data),
  getScheduleDefault: () => api.get("/schedule/default"),
  upsertScheduleDefault: (data) => api.put("/schedule/default", data),
  // 예약 캘린더 메타 정보 (기본 휴무일 + 특정 휴무일)
  getScheduleCalendarMeta: (params = {}) =>
    api.get("/schedule/calendar-meta", { params }),
};

// 공통 업로드 API
export const uploadAPI = {
  // 이미지 업로드 (에디터용)
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append("image", file);

    return api.post("/upload/editor-image", formData, {
      headers: {
        "Content-Type": undefined,
      },
    });
  },
};

// ICRM API 
export const icrmAPI = {
  getList: (params = {}) => api.get("/icrm", { params }),
  getItem: (seq) => api.get(`/icrm/${seq}`),
  createItem: (data) => api.post("/icrm", data),
  updateItem: (seq, data) => api.patch(`/icrm/${seq}`, data),
  deleteItem: (seq) => api.delete(`/icrm/${seq}`),
  uploadExcel: (data) => {
    const config = {};
    if (data instanceof FormData) {
      config.headers = { "Content-Type": undefined };
    }
    return api.post("/icrm/excel-upload", data, config);
  },
};

// Item API (ICRM_ITEM)
export const itemAPI = {
  getItems: () => api.get("/item"),
  addItem: (data) => api.post("/item", data),
  updateItems: (data) => api.put("/item", data),
  deleteItem: (seq) => api.delete(`/item/${seq}`),
  updateSort: (data) => api.post("/item/sort", data),
};

export default api;
