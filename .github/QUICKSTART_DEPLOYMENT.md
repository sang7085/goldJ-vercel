# GitHub Actions 블루-그린 배포 빠른 시작 가이드

5분 안에 GitHub Actions 블루-그린 배포를 설정하는 방법을 설명합니다.

## 1단계: 서버 준비 (2분)

### SSH 키 생성

```bash
# 프로덕션 서버에서 실행
ssh-keygen -t ed25519 -C "github-actions" -f ~/.ssh/github-actions -N ""

# 공개키를 authorized_keys에 추가
cat ~/.ssh/github-actions.pub >> ~/.ssh/authorized_keys

# 개인키 출력 (복사하세요)
cat ~/.ssh/github-actions
```

### 배포 디렉토리 생성

```bash
# 프로덕션 서버에서 실행
sudo mkdir -p /opt/app
sudo chown $USER:$USER /opt/app
cd /opt/app
```

## 2단계: GitHub Secrets 설정 (1분)

GitHub 저장소 > Settings > Secrets and variables > Actions

다음 4개 Secret 추가:

| Name | Value |
|------|-------|
| `SSH_PRIVATE_KEY` | (1단계에서 복사한 개인키 전체) |
| `SSH_HOST` | 서버 IP (예: `123.45.67.89`) |
| `SSH_USER` | SSH 사용자명 (예: `ubuntu`) |
| `DEPLOY_PATH` | `/opt/app` |

## 3단계: 서버에 .env 파일 생성 (1분)

```bash
# 프로덕션 서버에서 실행
cd /opt/app

cat > .env << 'EOF'
# Active environment
ACTIVE_ENVIRONMENT=blue

# Database (실제 값으로 변경하세요)
DATABASE_URL=postgresql://user:password@your-db-host:5432/dbname

# JWT (반드시 변경하세요!)
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this

# Session
SESSION_SECRET=your-super-secret-session-key-change-this

# Redis
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=

# CORS
CORS_ORIGIN=https://yourdomain.com,https://admin.yourdomain.com

# SMTP (실제 값으로 변경하세요)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@yourdomain.com

# Swagger
SWAGGER_ENABLED=false
SWAGGER_PATH=api/docs

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=100

# Logging
LOG_LEVEL=info
LOG_DIR=./logs

# Sentry (선택사항)
SENTRY_DSN=
SENTRY_ENVIRONMENT=production
EOF

chmod 600 .env
```

## 4단계: 첫 배포 (1분)

### A. 코드를 main 브랜치에 푸시

```bash
# 로컬에서 실행
git add .
git commit -m "Setup GitHub Actions deployment"
git push origin main
```

### B. CI 파이프라인 확인

GitHub 저장소 > Actions 탭에서 CI 워크플로우가 성공적으로 완료되었는지 확인합니다.

### C. 블루 환경에 배포

1. GitHub 저장소 > Actions > "Blue-Green Deployment" 클릭
2. "Run workflow" 클릭
3. 다음 설정:
   - `environment`: **blue**
   - `auto_switch`: **true** (자동 트래픽 전환)
4. "Run workflow" 버튼 클릭

### D. 배포 완료 확인

약 3-5분 후 배포가 완료됩니다.

```bash
# 프로덕션 서버에서 확인
cd /opt/app
docker ps  # 컨테이너 실행 확인
curl http://localhost/health  # 헬스 체크
```

## 완료!

이제 블루-그린 배포가 설정되었습니다.

---

## 다음 배포하기

두 번째 배포부터는 더 간단합니다:

```bash
# 1. 코드 변경 및 푸시
git push origin main

# 2. GitHub Actions에서 "Blue-Green Deployment" 실행
#    - environment: green (현재가 blue라면)
#    - auto_switch: false (수동 테스트 후 전환)

# 3. Green 환경 테스트
curl http://your-server-ip:4001/health
curl http://your-server-ip:3002/api/health

# 4. 문제 없으면 트래픽 전환
#    - GitHub Actions에서 "Blue-Green Deployment" 다시 실행
#    - environment: green
#    - auto_switch: true
```

---

## 롤백하기

문제 발생 시 즉시 롤백:

```bash
# GitHub Actions > "Rollback" 워크플로우 실행
# reason: "Critical bug found in payment module"
```

30초 이내에 이전 환경으로 복구됩니다.

---

## 문제 해결

### SSH 연결 실패

```bash
# 서버에서 SSH 키 확인
cat ~/.ssh/authorized_keys | grep github-actions

# 없다면 다시 추가
cat ~/.ssh/github-actions.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

### 헬스 체크 실패

```bash
# 서버에서 로그 확인
cd /opt/app
docker-compose logs backend-blue
docker-compose logs frontend-user-blue

# 컨테이너 상태 확인
docker ps -a
```

### Docker 이미지 pull 실패

GitHub Container Registry의 패키지 가시성을 확인하세요:

1. GitHub 저장소 > Packages
2. 각 패키지 클릭 > Package settings
3. "Change visibility" > Public 또는 Private 설정

Private인 경우, Personal Access Token이 필요합니다.

---

## 더 알아보기

- 상세 가이드: [GITHUB_ACTIONS_SETUP.md](./GITHUB_ACTIONS_SETUP.md)
- 프로젝트 구조: [PROJECT-STRUCTURE.md](../PROJECT-STRUCTURE.md)
- 배포 가이드: [SETUP.md](../SETUP.md)

---

## 체크리스트

배포 전 확인사항:

- [ ] SSH 키 생성 및 등록
- [ ] GitHub Secrets 4개 모두 설정
- [ ] 서버에 .env 파일 생성
- [ ] 실제 값으로 환경 변수 변경 (DATABASE_URL, JWT_SECRET 등)
- [ ] main 브랜치에 코드 푸시
- [ ] CI 파이프라인 성공 확인
- [ ] 블루 환경 배포 실행
- [ ] 서비스 접속 테스트

---

**설정 시간:** ~5분
**첫 배포 시간:** ~3-5분
**이후 배포 시간:** ~2-3분
**롤백 시간:** ~30초

Happy Deploying! 🚀
