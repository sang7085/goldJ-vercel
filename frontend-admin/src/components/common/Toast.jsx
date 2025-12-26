"use client";

import { useEffect } from "react";
import styles from "./Toast.module.css";

/**
 * Toast 알림 컴포넌트
 * @param {boolean} show - 토스트 표시 여부
 * @param {string} message - 표시할 메시지
 * @param {number} duration - 표시 시간 (ms, 기본값: 1800)
 * @param {function} onClose - 닫힐 때 호출되는 콜백
 */
export default function Toast({ show, message, duration = 1800, onClose }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        if (onClose) {
          onClose();
        }
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div className={styles.toast}>
      {message}
    </div>
  );
}

