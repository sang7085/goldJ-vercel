import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/lib/i18n/request.ts");

const nextConfig: NextConfig = {
  sassOptions: {
    sourceMap: true,
  },
  images: {
    remotePatterns: [
      // 로컬 환경
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '4000',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'localhost',
        port: '4000',
        pathname: '/uploads/**',
      },
      // 운영 환경 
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
      // // S3 등 외부 스토리지 
      // {
      //   protocol: 'https',
      //   hostname: '**.amazonaws.com',
      //   pathname: '/**',
      // },
      // {
      //   protocol: 'https',
      //   hostname: '**.s3.amazonaws.com',
      //   pathname: '/**',
      // },
    ],
  },
};

export default withNextIntl(nextConfig);