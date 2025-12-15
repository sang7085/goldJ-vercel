#!/bin/bash

# =====================================
# Cron 작업용 백업 스크립트
# =====================================

cd /app

# 백업 실행
/app/scripts/backup/backup-database.sh

# 옵션: S3 업로드 (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY 환경변수 필요)
if [ "$ENABLE_S3_BACKUP" = "true" ]; then
    LATEST_BACKUP=$(ls -t /app/backups/database/*.sql.gz | head -1)
    if [ -n "$LATEST_BACKUP" ]; then
        echo "S3로 백업 업로드 중: $LATEST_BACKUP"
        aws s3 cp "$LATEST_BACKUP" "s3://${S3_BACKUP_BUCKET}/firsteye-backups/" \
            --region "${AWS_REGION:-ap-northeast-2}" \
            --storage-class STANDARD_IA
        
        if [ $? -eq 0 ]; then
            echo "✓ S3 업로드 완료"
        else
            echo "✗ S3 업로드 실패"
        fi
    fi
fi

# 로그 출력
echo "백업 완료: $(date)"
