import { useState, useCallback } from "react";

/**
 * Toast 알림을 쉽게 사용할 수 있는 커스텀 훅
 * @param {number} defaultDuration - 기본 표시 시간 (ms, 기본값: 1800)
 * @returns {object} { showToast, toastMessage, showToastMessage, hideToast }
 */
export function useToast(defaultDuration = 1800) {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  /**
   * 토스트 메시지를 표시합니다
   * @param {string} message - 표시할 메시지
   * @param {number} duration - 표시 시간 (ms, 기본값: defaultDuration)
   */
  const showToastMessage = useCallback((message, duration = defaultDuration) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, duration);
  }, [defaultDuration]);

  /**
   * 토스트를 즉시 숨깁니다
   */
  const hideToast = useCallback(() => {
    setShowToast(false);
  }, []);

  return {
    showToast,
    toastMessage,
    showToastMessage,
    hideToast,
  };
}

