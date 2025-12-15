#!/bin/bash

# ==============================================
# Nginx 트래픽 전환 스크립트 (Blue-Green)
# ==============================================

set -e

ENVIRONMENT=$1

if [ -z "$ENVIRONMENT" ]; then
    echo "Usage: $0 <blue|green>"
    exit 1
fi

if [ "$ENVIRONMENT" != "blue" ] && [ "$ENVIRONMENT" != "green" ]; then
    echo "Error: Environment must be 'blue' or 'green'"
    exit 1
fi

echo "================================================"
echo "Switching traffic to $ENVIRONMENT environment"
echo "================================================"

# Nginx 컨테이너가 준비될 때까지 대기
echo "→ Waiting for Nginx container to be ready..."
for i in {1..30}; do
    if docker ps --format '{{.Names}}' | grep -q "^nginx$"; then
        # 컨테이너가 존재하면 상태 확인
        CONTAINER_STATUS=$(docker inspect -f '{{.State.Status}}' nginx 2>/dev/null || echo "notfound")
        if [ "$CONTAINER_STATUS" = "running" ]; then
            # 컨테이너가 실행 중이면 명령 실행 가능한지 테스트
            if docker exec nginx echo "ready" > /dev/null 2>&1; then
                echo "✓ Nginx container is ready"
                break
            fi
        fi
    fi
    if [ $i -eq 30 ]; then
        echo "✗ Nginx container is not ready after 30 attempts"
        exit 1
    fi
    sleep 1
done

# Nginx 설정 파일 경로
NGINX_CONF="./nginx/conf.d/default.conf"
BACKUP_CONF="./nginx/conf.d/default.conf.backup"

# 백업 생성
cp $NGINX_CONF $BACKUP_CONF

# 환경에 따라 설정 업데이트
if [ "$ENVIRONMENT" = "blue" ]; then
    echo "→ Updating Nginx configuration to use Blue environment..."
    
    # Upstream Backend
    sed -i 's/server backend-green:4000;/server backend-blue:4000;/g' $NGINX_CONF
    
    # Upstream Frontend User
    sed -i 's/server frontend-user-green:3000;/server frontend-user-blue:3000;/g' $NGINX_CONF
    
    # Upstream Frontend Admin
    sed -i 's/server frontend-admin-green:3000;/server frontend-admin-blue:3000;/g' $NGINX_CONF
else
    echo "→ Updating Nginx configuration to use Green environment..."
    
    # Upstream Backend
    sed -i 's/server backend-blue:4000;/server backend-green:4000;/g' $NGINX_CONF
    
    # Upstream Frontend User
    sed -i 's/server frontend-user-blue:3000;/server frontend-user-green:3000;/g' $NGINX_CONF
    
    # Upstream Frontend Admin
    sed -i 's/server frontend-admin-blue:3000;/server frontend-admin-green:3000;/g' $NGINX_CONF
fi

# Nginx 설정 테스트
echo "→ Testing Nginx configuration..."
NGINX_TEST_SUCCESS=false
for i in {1..5}; do
    if docker exec nginx nginx -t > /dev/null 2>&1; then
        NGINX_TEST_SUCCESS=true
        break
    fi
    if [ $i -lt 5 ]; then
        echo "  Retrying... ($i/5)"
        sleep 2
    fi
done

if [ "$NGINX_TEST_SUCCESS" = "false" ]; then
    echo "✗ Nginx configuration test failed. Restoring backup..."
    mv $BACKUP_CONF $NGINX_CONF
    exit 1
fi

# Nginx 재시작
echo "→ Reloading Nginx..."
NGINX_RELOAD_SUCCESS=false
for i in {1..5}; do
    if docker exec nginx nginx -s reload > /dev/null 2>&1; then
        NGINX_RELOAD_SUCCESS=true
        break
    fi
    if [ $i -lt 5 ]; then
        echo "  Retrying... ($i/5)"
        sleep 2
    fi
done

if [ "$NGINX_RELOAD_SUCCESS" = "false" ]; then
    echo "✗ Failed to reload Nginx. Restoring backup..."
    mv $BACKUP_CONF $NGINX_CONF
    # 복구 후 재시도
    docker exec nginx nginx -s reload || true
    exit 1
fi

echo "✓ Traffic successfully switched to $ENVIRONMENT environment"
rm $BACKUP_CONF

# .env 파일 업데이트
sed -i "s/ACTIVE_ENVIRONMENT=.*/ACTIVE_ENVIRONMENT=$ENVIRONMENT/" .env

echo "================================================"
echo "Traffic switch completed!"
echo "Active environment: $ENVIRONMENT"
echo "================================================"

exit 0