#!/bin/bash

# =====================================
# PostgreSQL 데이터베이스 복원 스크립트
# =====================================

# 색상 코드
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 설정
BACKUP_DIR="./backups/database"
CONTAINER_NAME="postgres"
DB_NAME="firsteye"
DB_USER="postgres"

# 사용법 표시
if [ $# -eq 0 ]; then
    echo -e "${RED}사용법: $0 <backup_file>${NC}"
    echo ""
    echo -e "${YELLOW}사용 가능한 백업 파일:${NC}"
    ls -lh "${BACKUP_DIR}"/*.sql.gz 2>/dev/null || echo "백업 파일이 없습니다."
    exit 1
fi

BACKUP_FILE=$1

# 백업 파일 존재 확인
if [ ! -f "${BACKUP_FILE}" ]; then
    echo -e "${RED}✗ 백업 파일을 찾을 수 없습니다: ${BACKUP_FILE}${NC}"
    exit 1
fi

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}PostgreSQL 데이터베이스 복원 시작${NC}"
echo -e "${GREEN}========================================${NC}"
echo -e "백업 파일: ${BACKUP_FILE}"
echo -e "데이터베이스: ${DB_NAME}"
echo ""

# 경고 메시지
echo -e "${RED}경고: 현재 데이터베이스의 모든 데이터가 삭제됩니다!${NC}"
read -p "계속하시겠습니까? (yes/no): " CONFIRM

if [ "$CONFIRM" != "yes" ]; then
    echo -e "${YELLOW}복원이 취소되었습니다.${NC}"
    exit 0
fi

# 임시 파일 생성
TEMP_FILE="/tmp/restore_${DB_NAME}.sql"

# 압축 해제
echo -e "${YELLOW}압축 해제 중...${NC}"
gunzip -c "${BACKUP_FILE}" > "${TEMP_FILE}"

# 데이터베이스 재생성
echo -e "${YELLOW}데이터베이스 재생성 중...${NC}"
docker exec -t ${CONTAINER_NAME} psql -U ${DB_USER} -c "DROP DATABASE IF EXISTS ${DB_NAME};"
docker exec -t ${CONTAINER_NAME} psql -U ${DB_USER} -c "CREATE DATABASE ${DB_NAME};"

# 복원 실행
echo -e "${YELLOW}복원 진행 중...${NC}"
cat "${TEMP_FILE}" | docker exec -i ${CONTAINER_NAME} psql -U ${DB_USER} -d ${DB_NAME}

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ 복원 완료!${NC}"
    rm -f "${TEMP_FILE}"
else
    echo -e "${RED}✗ 복원 실패!${NC}"
    rm -f "${TEMP_FILE}"
    exit 1
fi

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}복원 완료${NC}"
echo -e "${GREEN}========================================${NC}"
