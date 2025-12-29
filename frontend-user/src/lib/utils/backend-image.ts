/**
 * 이미지 URL을 프론트엔드에서 사용 가능한 형태로 변환
 * 
 * @param imageUrl - DB에 저장된 이미지 URL
 * @returns 프론트엔드에서 사용 가능한 이미지 URL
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
export const convertImageUrl = (imageUrl: string | null | undefined): string => {
  if (!imageUrl) return '';

  // 이미 절대 URL인 경우 그대로 반환 (S3 등)
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl;
  }

  // 백엔드 업로드 경로(/uploads/...)인 경우 백엔드 API URL과 결합
  if (imageUrl.startsWith('/uploads/')) {
    const IS_SERVER = typeof window === 'undefined';
    const apiUrl = IS_SERVER
      ? process.env.INTERNAL_API_URL || 'http://backend:4000/api'
      : process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    
    // API URL에서 /api 제거 (정적 파일은 /api 없이 서빙됨)
    const baseUrl = apiUrl.replace(/\/api$/, '');
    return `${baseUrl}${imageUrl}`;
  }

  // 다른 상대 경로인 경우 그대로 반환
  return imageUrl;
};

/**
 * 여러 이미지 URL을 일괄 변환
 * 
 * @param imageUrls - 변환할 이미지 URL 배열
 * @returns 변환된 이미지 URL 배열
 */
export const convertImageUrls = (imageUrls: string[] | null | undefined): string[] => {
  if (!imageUrls || !Array.isArray(imageUrls)) return [];
  return imageUrls.map((url) => convertImageUrl(url));
};

/**
 * HTML content 내부의 이미지 경로를 절대 경로로 변환
 * 
 * @param htmlContent - 변환할 HTML 문자열
 * @returns 변환된 HTML 문자열
 * 
 * @example
 * convertContentImageUrls('<img src="/uploads/editor/image.jpg">')
 * // => '<img src="http://localhost:4000/uploads/editor/image.jpg">'
 */
export const convertContentImageUrls = (htmlContent: string | null | undefined): string => {
  if (!htmlContent) return '';
  
  const IS_SERVER = typeof window === 'undefined';
  const apiUrl = IS_SERVER
    ? process.env.INTERNAL_API_URL || 'http://backend:4000/api'
    : process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
  
  const baseUrl = apiUrl.replace(/\/api$/, '');
  
  // HTML 내부의 <img src="/uploads/..."> 패턴을 절대 경로로 변환
  // 단일 따옴표와 이중 따옴표 모두 처리
  // 이미 절대 URL(http://, https://)로 시작하는 경우는 그대로 유지
  let converted = htmlContent;
  
  // 이중 따옴표 처리: 이미 절대 URL이 아닌 /uploads/로 시작하는 경로만 변환
  converted = converted.replace(
    /src="(?!https?:\/\/)(\/uploads\/[^"]+)"/g,
    `src="${baseUrl}$1"`
  );
  
  // 단일 따옴표 처리: 이미 절대 URL이 아닌 /uploads/로 시작하는 경로만 변환
  converted = converted.replace(
    /src='(?!https?:\/\/)(\/uploads\/[^']+)'/g,
    `src='${baseUrl}$1'`
  );
  
  // background-image 스타일도 처리
  converted = converted.replace(
    /background-image:\s*url\(["']?(?!https?:\/\/)(\/uploads\/[^"')]+)["']?\)/g,
    `background-image: url("${baseUrl}$1")`
  );
  
  return converted;
};

