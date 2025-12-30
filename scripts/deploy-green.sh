#!/bin/bash

# ==============================================
# 그린 환경 배포 스크립트
# ==============================================

set -e

echo "================================================"
echo "Starting Green Environment Deployment"
echo "================================================"

# echo "→ Fetching latest code from GitHub..."
# git fetch --all
# git reset --hard origin/main
if [ -d .git ]; then
    echo "→ Fetching latest code from GitHub..."
    git fetch --all || true
    git reset --hard origin/main || true
else
    echo "→ Skipping git update (not a git repository)"
fi

chmod +x ./scripts/*.sh

# 환경변수 로드
source .env

# 1. 새 이미지 Pull
echo "→ Pulling latest images..."
docker-compose -f docker-compose.yml -f docker-compose.prod.yml pull \
    backend-green frontend-user-green frontend-admin-green

# 2. Green 컨테이너 중지 (존재하는 경우)
echo "→ Stopping green containers..."
docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile green stop \
    backend-green frontend-user-green frontend-admin-green || true

# 3. Green 컨테이너 삭제 (존재하는 경우)
echo "→ Removing old green containers..."
docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile green rm -f \
    backend-green frontend-user-green frontend-admin-green || true

# 4. 새 Green 컨테이너 시작
echo "→ Starting new green containers..."
docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile green up -d \
    backend-green frontend-user-green frontend-admin-green

echo "→ Running Database Migrations..."
docker exec backend-green npx prisma migrate deploy

# 5. 헬스체크 대기
echo "→ Waiting for health checks..."
sleep 15

# 6. 헬스체크 확인
echo "→ Checking backend health..."
for i in {1..30}; do
    if docker exec backend-green curl -f http://localhost:4000/api/health > /dev/null 2>&1; then
        echo "✓ Backend is healthy"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "✗ Backend health check failed"
        docker logs backend-green --tail=20
        exit 1
    fi
    sleep 2
done

echo "→ Checking frontend-user health..."
for i in {1..30}; do
    if docker exec frontend-user-green curl -f http://localhost:3000/api/health > /dev/null 2>&1; then
        echo "✓ Frontend User is healthy"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "✗ Frontend User health check failed"
        docker logs frontend-user-green --tail=20
        exit 1
    fi
    sleep 2
done

echo "→ Checking frontend-admin health..."
for i in {1..30}; do
    if docker exec frontend-admin-green curl -f http://localhost:3000/api/health > /dev/null 2>&1; then
        echo "✓ Frontend Admin is healthy"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "✗ Frontend Admin health check failed"
        docker logs frontend-admin-green --tail=20
        exit 1
    fi
    sleep 2
done

# 7. Nginx 설정 업데이트 (Green으로 전환)
echo "→ Switching Nginx to green environment..."
./scripts/switch-traffic.sh green

# 엔진엑스 콘피그 갱신
echo "→ Reloading Nginx configuration..."
docker exec nginx nginx -s reload

echo "================================================"
echo "Green Environment Deployment Completed!"
echo "================================================"

exit 0