/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone 빌드 (Docker 최적화)
  output: 'standalone',

  // 이미지 최적화
  images: {
    domains: [
      'localhost',
      'firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com',
      'img.youtube.com',
    ],
    formats: ['image/avif', 'image/webp'],
  },

  // 성능 최적화
  compress: true,
  poweredByHeader: false,

  // 환경변수
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
}

module.exports = nextConfig
