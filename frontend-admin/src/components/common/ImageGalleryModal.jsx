'use client';

import { useState } from 'react';
import Modal from '@/components/layout/modal';
import { convertImageUrl } from '@/lib/image-utils';
import ImageViewerModal from './ImageViewerModal';
import styles from './ImageGalleryModal.module.css';

/**
 * 여러 이미지를 보여주는 갤러리 모달 컴포넌트
 * 위아래로만 스크롤 가능 (양옆 스크롤 방지)
 * 
 * @param {Object} props
 * @param {string[]} props.images - 이미지 URL 배열
 * @param {boolean} props.isOpen - 모달 열림 여부
 * @param {Function} props.onClose - 모달 닫기 함수
 * @param {string} props.title - 모달 제목 (기본값: "이미지 미리보기")
 * @param {number} props.width - 모달 너비 (기본값: 900)
 * @param {number} props.height - 모달 높이 (기본값: 700)
 */
export default function ImageGalleryModal({
  images = [],
  isOpen,
  onClose,
  title = "이미지 미리보기",
  width = 900,
  height = 700,
}) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const handleImageClick = (index) => {
    setSelectedImageIndex(index);
  };

  const handleCloseViewer = () => {
    setSelectedImageIndex(null);
  };

  if (!isOpen) return null;

  return (
    <>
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
                  onClick={() => handleImageClick(index)}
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

      {/* 이미지 확대 모달 */}
      {selectedImageIndex !== null && images[selectedImageIndex] && (
        <ImageViewerModal
          imageUrl={images[selectedImageIndex]}
          isOpen={selectedImageIndex !== null}
          onClose={handleCloseViewer}
          alt={`이미지 ${selectedImageIndex + 1}`}
        />
      )}
    </>
  );
}

