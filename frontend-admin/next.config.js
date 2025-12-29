/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone 빌드 (Docker 최적화)
  output: 'standalone',

  // 이미지 최적화
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '4000',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'api.goldjclinic.com',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: 'api.goldjclinic.com',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/**',
      },
    ],
    domains: [
      'localhost',
      'firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com',
      'img.youtube.com',
    ],
    formats: ['image/avif', 'image/webp'],
    unoptimized: false,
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
