'use client';

import Modal from '@/components/layout/modal';
import { convertImageUrl } from '@/lib/image-utils';
import styles from './ImageModal.module.css';

/**
 * 여러 이미지를 보여주는 이미지 모달 컴포넌트
 * 
 * @param {Object} props
 * @param {string[]} props.images - 이미지 URL 배열
 * @param {boolean} props.isOpen - 모달 열림 여부
 * @param {Function} props.onClose - 모달 닫기 함수
 * @param {string} props.title - 모달 제목 (기본값: "이미지 미리보기")
 * @param {number} props.width - 모달 너비 (기본값: 900)
 * @param {number} props.height - 모달 높이 (기본값: 700)
 */
export default function ImageModal({
  images = [],
  isOpen,
  onClose,
  title = "이미지 미리보기",
  width = 900,
  height = 700,
}) {
  if (!isOpen) return null;

  return (
    <Modal
      width={width}
      height={height}
      title={title}
      isOpen={isOpen}
      onClose={onClose}
    >
      <div className={styles.galleryContainer}>
        {images.length > 0 ? (
          images.map((imageUrl, index) => {
            const convertedUrl = convertImageUrl(imageUrl);
            return (
              <div
                key={index}
                className={styles.imageItem}
              >
                <img
                  src={convertedUrl}
                  alt={`이미지 ${index + 1}`}
                  loading="lazy"
                  className={styles.image}
                  onError={(e) => {
                    console.error('이미지 로드 실패:', convertedUrl);
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            );
          })
        ) : (
          <div className={styles.emptyState}>
            표시할 이미지가 없습니다.
          </div>
        )}
      </div>
    </Modal>
  );
}

