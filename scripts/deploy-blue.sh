#!/bin/bash

# ==============================================
# 블루 환경 배포 스크립트
# ==============================================

set -e

echo "================================================"
echo "Starting Blue Environment Deployment"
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
    backend-blue frontend-user-blue frontend-admin-blue

# 2. Blue 컨테이너 중지
echo "→ Stopping blue containers..."
docker-compose -f docker-compose.yml -f docker-compose.prod.yml stop \
    backend-blue frontend-user-blue frontend-admin-blue

# 3. Blue 컨테이너 삭제
echo "→ Removing old blue containers..."
docker-compose -f docker-compose.yml -f docker-compose.prod.yml rm -f \
    backend-blue frontend-user-blue frontend-admin-blue

# 4. 새 Blue 컨테이너 시작
echo "→ Starting new blue containers..."
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d \
    backend-blue frontend-user-blue frontend-admin-blue

echo "→ Running Database Migrations..."
docker exec backend-blue npx prisma migrate deploy

# 5. 헬스체크 대기
echo "→ Waiting for health checks..."
sleep 15

# 6. 헬스체크 확인
echo "→ Checking backend health..."
for i in {1..30}; do
    if docker exec backend-blue curl -f http://localhost:4000/api/health > /dev/null 2>&1; then
        echo "✓ Backend is healthy"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "✗ Backend health check failed"
        docker logs backend-blue --tail=20
        exit 1
    fi
    sleep 2
done

echo "→ Checking frontend-user health..."
for i in {1..30}; do
    if docker exec frontend-user-blue curl -f http://localhost:3000/api/health > /dev/null 2>&1; then
        echo "✓ Frontend User is healthy"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "✗ Frontend User health check failed"
        docker logs frontend-user-blue --tail=20
        exit 1
    fi
    sleep 2
done

echo "→ Checking frontend-admin health..."
for i in {1..30}; do
    if docker exec frontend-admin-blue curl -f http://localhost:3000/api/health > /dev/null 2>&1; then
        echo "✓ Frontend Admin is healthy"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "✗ Frontend Admin health check failed"
        docker logs frontend-admin-blue --tail=20
        exit 1
    fi
    sleep 2
done

# 7. Nginx 설정 업데이트 (Blue로 전환)
echo "→ Switching Nginx to blue environment..."
./scripts/switch-traffic.sh blue

# 엔진엑스 콘피그 갱신
echo "→ Reloading Nginx configuration..."
docker exec nginx nginx -s reload

echo "================================================"
echo "Blue Environment Deployment Completed!"
echo "================================================"

exit 0