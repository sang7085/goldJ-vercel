'use client';

import { convertImageUrl } from '@/lib/image-utils';
import styles from './ImageViewerModal.module.css';

/**
 * 단일 이미지를 크게 보여주는 확대 모달 컴포넌트
 * 
 * @param {Object} props
 * @param {string} props.imageUrl - 이미지 URL
 * @param {boolean} props.isOpen - 모달 열림 여부
 * @param {Function} props.onClose - 모달 닫기 함수
 * @param {string} props.alt - 이미지 alt 텍스트
 */
export default function ImageViewerModal({
  imageUrl,
  isOpen,
  onClose,
  alt = "이미지",
}) {
  if (!isOpen || !imageUrl) return null;

  const convertedUrl = convertImageUrl(imageUrl);

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
    >
      <div
        className={styles.imageContainer}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="닫기"
        >
          ×
        </button>
        <img
          src={convertedUrl}
          alt={alt}
          className={styles.image}
          onError={(e) => {
            console.error('이미지 로드 실패:', convertedUrl);
            e.target.style.display = 'none';
          }}
        />
      </div>
    </div>
  );
}

