#!/bin/bash

# ==============================================
# 일일 백업 스크립트
# Cron으로 실행: 0 2 * * * /path/to/backup.sh
# ==============================================

set -e

# 설정
BACKUP_DIR="/backups"
BACKUP_DATE=$(date +%Y%m%d_%H%M%S)
RETENTION_DAYS=7

# 백업 디렉토리 생성
mkdir -p $BACKUP_DIR

echo "================================================"
echo "Starting backup process - $BACKUP_DATE"
echo "================================================"

# 1. 업로드 파일 백업
echo "→ Backing up uploaded files..."
UPLOAD_BACKUP="$BACKUP_DIR/uploads_$BACKUP_DATE.tar.gz"
docker run --rm \
    -v $(pwd)/backend/uploads:/source \
    -v $BACKUP_DIR:/backup \
    alpine tar czf /backup/uploads_$BACKUP_DATE.tar.gz -C /source .

if [ $? -eq 0 ]; then
    echo "✓ Upload files backup completed: $UPLOAD_BACKUP"
else
    echo "✗ Upload files backup failed"
    exit 1
fi

# 2. Redis 데이터 백업
echo "→ Backing up Redis data..."
REDIS_BACKUP="$BACKUP_DIR/redis_$BACKUP_DATE.rdb"
# docker exec redis redis-cli --rdb /data/dump.rdb BGSAVE
docker-compose exec redis redis-cli --rdb /data/dump.rdb BGSAVE
sleep 5  # BGSAVE 완료 대기
docker cp redis:/data/dump.rdb $REDIS_BACKUP

if [ $? -eq 0 ]; then
    echo "✓ Redis backup completed: $REDIS_BACKUP"
else
    echo "✗ Redis backup failed"
fi

# 3. 설정 파일 백업 (선택사항)
echo "→ Backing up configuration files..."
CONFIG_BACKUP="$BACKUP_DIR/config_$BACKUP_DATE.tar.gz"
tar czf $CONFIG_BACKUP \
    --exclude='node_modules' \
    --exclude='.git' \
    --exclude='dist' \
    --exclude='.next' \
    .env nginx/conf.d docker-compose*.yml

if [ $? -eq 0 ]; then
    echo "✓ Configuration backup completed: $CONFIG_BACKUP"
else
    echo "✗ Configuration backup failed"
fi

# 4. 백업 압축 및 암호화 (선택사항)
echo "→ Creating final backup archive..."
FINAL_BACKUP="$BACKUP_DIR/backup_$BACKUP_DATE.tar.gz"
tar czf $FINAL_BACKUP -C $BACKUP_DIR \
    uploads_$BACKUP_DATE.tar.gz \
    redis_$BACKUP_DATE.rdb \
    config_$BACKUP_DATE.tar.gz

# 개별 백업 파일 삭제
rm -f $UPLOAD_BACKUP $REDIS_BACKUP $CONFIG_BACKUP

echo "✓ Final backup created: $FINAL_BACKUP"

# 5. 백업 파일 크기 확인
BACKUP_SIZE=$(du -h $FINAL_BACKUP | cut -f1)
echo "→ Backup size: $BACKUP_SIZE"

# 6. 오래된 백업 삭제 (7일 이상)
echo "→ Cleaning up old backups (older than $RETENTION_DAYS days)..."
find $BACKUP_DIR -name "backup_*.tar.gz" -type f -mtime +$RETENTION_DAYS -delete

OLD_BACKUP_COUNT=$(find $BACKUP_DIR -name "backup_*.tar.gz" -type f -mtime +$RETENTION_DAYS | wc -l)
if [ $OLD_BACKUP_COUNT -gt 0 ]; then
    echo "✓ Deleted $OLD_BACKUP_COUNT old backup(s)"
else
    echo "→ No old backups to delete"
fi

# 7. 백업 목록 출력
echo ""
echo "Current backups:"
ls -lh $BACKUP_DIR/backup_*.tar.gz 2>/dev/null || echo "No backups found"

# 8. 알림 전송 (선택사항)
# 이메일 또는 Slack으로 백업 완료 알림
if [ ! -z "$SLACK_WEBHOOK_URL" ]; then
    curl -X POST $SLACK_WEBHOOK_URL \
        -H 'Content-Type: application/json' \
        -d "{\"text\":\"✓ Backup completed successfully\nDate: $BACKUP_DATE\nSize: $BACKUP_SIZE\"}" \
        > /dev/null 2>&1
fi

echo "================================================"
echo "Backup process completed!"
echo "================================================"
