/**
 * 백엔드 이미지를 사용하는 Next.js Image 컴포넌트
 * 
 * 백엔드에서 제공하는 이미지 URL을 사용할 때 자동으로 unoptimized를 적용하여
 * Next.js Image 컴포넌트의 remotePatterns 제약을 우회합니다.
 * 
 * @example
 * <BackendImage 
 *   src="/uploads/thumbnail/image.jpg"
 *   alt="Example"
 *   width={300}
 *   height={200}
 * />
 */

'use client';

import Image, { ImageProps } from 'next/image';
import { convertImageUrl } from './backend-image';

export const BackendImage = (props: Omit<ImageProps, 'unoptimized'>) => {
  const convertedSrc = typeof props.src === 'string' 
    ? convertImageUrl(props.src) 
    : props.src;

  return (
    <Image
      {...props}
      src={convertedSrc}
      unoptimized={true} // 백엔드 이미지는 unoptimized 사용
    />
  );
};

