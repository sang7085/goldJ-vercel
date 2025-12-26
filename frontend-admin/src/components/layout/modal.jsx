import { useEffect } from "react";
import styles from "./modal.module.css";

export default function Modal({
  title,
  children,
  isOpen,
  onClose,
  width,
  height,
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("scroll-lock");
    } else {
      document.body.classList.remove("scroll-lock");
    }

    return () => {
      document.body.classList.remove("scroll-lock");
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    // 배경(backdrop)을 클릭했을 때만 모달 닫기
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={`${styles.modal} ${isOpen ? styles.on : ""}`}
      onClick={handleBackdropClick}
    >
      <div className={styles.content} style={{ maxWidth: width }}>
        <div className={styles.header}>
          <h3>{title}</h3>
          <button className={styles.btnClose} onClick={onClose}>
            <span></span>
            <span></span>
          </button>
        </div>
        <div className={styles.con} style={{ maxHeight: height }}>
          {children}
        </div>
      </div>
    </div>
  );
}
