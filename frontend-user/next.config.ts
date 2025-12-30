import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/lib/i18n/request.ts");

// 환경 변수에서 API URL 추출하여 도메인 추출
const getImageDomains = (): Array<{
  protocol: 'http' | 'https';
  hostname: string;
  port?: string;
  pathname: string;
}> => {
  const patterns: Array<{
    protocol: 'http' | 'https';
    hostname: string;
    port?: string;
    pathname: string;
  }> = [];

  // 기본 로컬 환경
  patterns.push(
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
  );

  // 환경 변수에서 API URL 추출
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
  if (apiUrl) {
    try {
      const url = new URL(apiUrl);
      const baseHostname = url.hostname;
      const baseProtocol = url.protocol.replace(':', '') as 'http' | 'https';
      const basePort = url.port || undefined;

      // 도메인만 추가 (포트 제외)
      patterns.push({
        protocol: baseProtocol,
        hostname: baseHostname,
        pathname: '/uploads/**',
      });

      // 포트가 있으면 포트 포함 버전도 추가
      if (basePort) {
        patterns.push({
          protocol: baseProtocol,
          hostname: baseHostname,
          port: basePort,
          pathname: '/uploads/**',
        });
      }
    } catch (e) {
      console.warn('Failed to parse NEXT_PUBLIC_API_URL:', apiUrl);
    }
  }

  // 운영 환경 (fallback)
  patterns.push(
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
  );

  // YouTube 이미지
  patterns.push({
    protocol: 'https',
    hostname: 'img.youtube.com',
    pathname: '/**',
  });

  // S3 등 외부 스토리지 (와일드카드 패턴)
  // patterns.push(
  //   {
  //     protocol: 'https',
  //     hostname: '**.amazonaws.com',
  //     pathname: '/**',
  //   },
  //   {
  //     protocol: 'https',
  //     hostname: '**.s3.amazonaws.com',
  //     pathname: '/**',
  //   },
  // );

  return patterns;
};

const nextConfig: NextConfig = {
  output: 'standalone',
  
  sassOptions: {
    sourceMap: true,
  },
  images: {
    remotePatterns: getImageDomains(),
  },
};

export default withNextIntl(nextConfig);