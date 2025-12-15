#!/bin/bash

# =====================================
# PostgreSQL 데이터베이스 백업 스크립트
# =====================================

# 설정
BACKUP_DIR="./backups/database"
CONTAINER_NAME="postgres"
DB_NAME="firsteye"
DB_USER="postgres"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="${BACKUP_DIR}/firsteye_${DATE}.sql"
RETENTION_DAYS=7

# 색상 코드
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 백업 디렉토리 생성
mkdir -p "${BACKUP_DIR}"

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}PostgreSQL 데이터베이스 백업 시작${NC}"
echo -e "${GREEN}========================================${NC}"
echo -e "날짜: ${DATE}"
echo -e "데이터베이스: ${DB_NAME}"
echo -e "백업 파일: ${BACKUP_FILE}"
echo ""

# 백업 실행
echo -e "${YELLOW}백업 진행 중...${NC}"
docker exec -t ${CONTAINER_NAME} pg_dump -U ${DB_USER} -d ${DB_NAME} > "${BACKUP_FILE}"

if [ $? -eq 0 ]; then
    # 백업 파일 압축
    echo -e "${YELLOW}압축 진행 중...${NC}"
    gzip "${BACKUP_FILE}"
    BACKUP_FILE="${BACKUP_FILE}.gz"
    
    # 백업 파일 크기 확인
    FILE_SIZE=$(du -h "${BACKUP_FILE}" | cut -f1)
    
    echo -e "${GREEN}✓ 백업 완료!${NC}"
    echo -e "파일 크기: ${FILE_SIZE}"
    echo -e "저장 위치: ${BACKUP_FILE}"
    
    # 오래된 백업 파일 삭제
    echo ""
    echo -e "${YELLOW}${RETENTION_DAYS}일 이상된 백업 파일 삭제 중...${NC}"
    find "${BACKUP_DIR}" -name "*.sql.gz" -type f -mtime +${RETENTION_DAYS} -delete
    
    REMAINING_BACKUPS=$(ls -1 "${BACKUP_DIR}"/*.sql.gz 2>/dev/null | wc -l)
    echo -e "${GREEN}현재 보관 중인 백업 파일: ${REMAINING_BACKUPS}개${NC}"
    
else
    echo -e "${RED}✗ 백업 실패!${NC}"
    rm -f "${BACKUP_FILE}"
    exit 1
fi

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}백업 완료${NC}"
echo -e "${GREEN}========================================${NC}"
