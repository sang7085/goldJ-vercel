#!/bin/bash
# 도메인 변경 스크립트
# 사용법: ./scripts/change-domain.sh 새도메인.com your-email@example.com

set -e

NEW_DOMAIN=$1
EMAIL=$2

if [ -z "$NEW_DOMAIN" ] || [ -z "$EMAIL" ]; then
  echo "사용법: $0 <새도메인.com> <이메일>"
  exit 1
fi

echo "🌐 도메인 변경 시작: $NEW_DOMAIN"

# 1. DNS 확인
echo ""
echo "1️⃣ DNS 확인 중..."
if nslookup $NEW_DOMAIN | grep -q "$(curl -s ifconfig.me)"; then
  echo "✅ DNS 설정 완료"
else
  echo "⚠️ DNS가 아직 전파되지 않았습니다."
  echo "   도메인 등록 업체에서 A 레코드를 설정하고 잠시 기다려주세요."
  read -p "계속하시겠습니까? (y/N) " -n 1 -r
  echo
  if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    exit 1
  fi
fi

# 2. 기존 인증서 백업
echo ""
echo "2️⃣ 기존 SSL 인증서 백업..."
OLD_DOMAIN=$(cat .env | grep "^DOMAIN=" | cut -d'=' -f2)
if [ ! -z "$OLD_DOMAIN" ] && [ -d "/etc/letsencrypt/live/$OLD_DOMAIN" ]; then
  sudo mkdir -p /opt/ssl-backup
  sudo cp -r /etc/letsencrypt/live/$OLD_DOMAIN /opt/ssl-backup/
  echo "✅ 백업 완료: /opt/ssl-backup/$OLD_DOMAIN"
fi

# 3. 새 SSL 인증서 발급
echo ""
echo "3️⃣ 새 SSL 인증서 발급 중..."
docker-compose run --rm certbot certonly --webroot \
  -w /var/www/certbot \
  -d $NEW_DOMAIN \
  -d www.$NEW_DOMAIN \
  -d api.$NEW_DOMAIN \
  -d admin.$NEW_DOMAIN \
  --email $EMAIL \
  --agree-tos \
  --non-interactive

echo "✅ SSL 인증서 발급 완료"

# 4. Nginx SSL 경로 업데이트
echo ""
echo "4️⃣ Nginx 설정 업데이트 중..."
if [ -f nginx/conf.d/default.conf ]; then
  # SSL 인증서 경로 업데이트
  sed -i "s|/etc/letsencrypt/live/.*/fullchain.pem|/etc/letsencrypt/live/$NEW_DOMAIN/fullchain.pem|g" nginx/conf.d/default.conf
  sed -i "s|/etc/letsencrypt/live/.*/privkey.pem|/etc/letsencrypt/live/$NEW_DOMAIN/privkey.pem|g" nginx/conf.d/default.conf
  echo "✅ Nginx 설정 업데이트 완료"
fi

# 5. Nginx 설정 테스트
echo ""
echo "5️⃣ Nginx 설정 테스트..."
docker-compose exec nginx nginx -t

# 6. 서비스 재시작
echo ""
echo "6️⃣ 서비스 재시작 중..."
docker-compose restart nginx
echo "✅ Nginx 재시작 완료"

echo ""
echo "🎉 도메인 변경 완료!"
echo ""
echo "다음 URL로 접속 테스트해주세요:"
echo "  - https://$NEW_DOMAIN"
echo "  - https://www.$NEW_DOMAIN"
echo "  - https://api.$NEW_DOMAIN/api/health"
echo "  - https://admin.$NEW_DOMAIN"

