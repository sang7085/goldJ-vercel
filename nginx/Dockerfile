FROM nginx:alpine

# 필요한 패키지 설치
RUN apk add --no-cache \
    certbot \
    certbot-nginx

# 기본 설정 파일 제거
RUN rm /etc/nginx/conf.d/default.conf

# 커스텀 nginx.conf 복사
COPY nginx.conf /etc/nginx/nginx.conf

# SSL 디렉토리 생성
RUN mkdir -p /etc/nginx/ssl

EXPOSE 80 443

CMD ["nginx", "-g", "daemon off;"]
