/**
 * 이미지 URL을 프론트엔드에서 사용 가능한 형태로 변환
 * 
 * @param {string} imageUrl - DB에 저장된 이미지 URL
 * @returns {string} 프론트엔드에서 사용 가능한 이미지 URL
 * 
 * @example
 * // S3 URL (절대 경로)
 * convertImageUrl("https://bucket.s3.amazonaws.com/thumbnail/image.jpg")
 * // => "https://bucket.s3.amazonaws.com/thumbnail/image.jpg"
 * 
 * // 로컬 스토리지 경로 (상대 경로)
 * convertImageUrl("/uploads/thumbnail/image.jpg")
 * // => "http://localhost:4000/uploads/thumbnail/image.jpg"
 */
export const convertImageUrl = (imageUrl) => {
  if (!imageUrl) return imageUrl;

  // 이미 절대 URL인 경우 그대로 반환 (S3 등)
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }

  // // 기존 /img/board/op_ex/ 경로를 /img/uploads/로 변환 (레거시)
  // if (imageUrl.startsWith("/img/board/op_ex/")) {
  //   return imageUrl.replace("/img/board/op_ex/", "/img/uploads/");
  // }

  // 백엔드 업로드 경로(/uploads/...)인 경우 백엔드 API URL과 결합
  if (imageUrl.startsWith("/uploads/")) {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
    // API URL에서 /api 제거 (정적 파일은 /api 없이 서빙됨)
    const baseUrl = apiUrl.replace(/\/api$/, "");
    return `${baseUrl}${imageUrl}`;
  }

  // 다른 상대 경로인 경우 그대로 반환
  return imageUrl;
};

/**
 * 여러 이미지 URL을 일괄 변환
 * 
 * @param {string|string[]} imageUrls - 변환할 이미지 URL 또는 배열
 * @returns {string|string[]} 변환된 이미지 URL 또는 배열
 */
export const convertImageUrls = (imageUrls) => {
  if (!imageUrls) return imageUrls;

  if (Array.isArray(imageUrls)) {
    return imageUrls.map((url) => convertImageUrl(url));
  }

  return convertImageUrl(imageUrls);
};

/**
 * HTML content 내부의 이미지 경로를 절대 경로로 변환
 * 
 * @param {string} htmlContent - 변환할 HTML 문자열
 * @returns {string} 변환된 HTML 문자열
 * 
 * @example
 * convertContentImageUrls('<img src="/uploads/editor/image.jpg">')
 * // => '<img src="http://localhost:4000/uploads/editor/image.jpg">'
 */
export const convertContentImageUrls = (htmlContent) => {
  if (!htmlContent) return '';
  
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const baseUrl = apiUrl.replace(/\/api$/, '');
  
  // HTML 내부의 <img src="/uploads/..."> 패턴을 절대 경로로 변환
  return htmlContent.replace(
    /src="(\/uploads\/[^"]+)"/g,
    `src="${baseUrl}$1"`
  );
};

