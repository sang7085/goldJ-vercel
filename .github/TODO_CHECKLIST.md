# GitHub Actions & 블루-그린 배포 체크리스트

이 파일은 GitHub Actions와 블루-그린 배포를 설정하기 위해 **당신이 해야 할 일**을 정리한 것입니다.

---

## 📋 전체 개요

```
1단계: 서버 준비 (5분)
   ↓
2단계: GitHub Secrets 설정 (2분)
   ↓
3단계: 코드 푸시 (1분)
   ↓
4단계: 첫 배포 실행 (5분)
   ↓
완료! 🎉
```

**총 소요 시간: 약 15-20분**

---

## ✅ 해야 할 일 체크리스트

### 1단계: 서버 준비 (프로덕션 서버에서 작업)

#### 1.1 SSH 키 생성

```bash
# 프로덕션 서버에 SSH 접속
ssh your-username@your-server-ip

# GitHub Actions용 SSH 키 생성
ssh-keygen -t ed25519 -C "github-actions" -f ~/.ssh/github-actions -N ""

# 공개키를 authorized_keys에 추가
cat ~/.ssh/github-actions.pub >> ~/.ssh/authorized_keys

# 권한 설정
chmod 600 ~/.ssh/authorized_keys
chmod 600 ~/.ssh/github-actions
chmod 644 ~/.ssh/github-actions.pub

# 개인키 내용 출력 (복사해두세요!)
cat ~/.ssh/github-actions
```

**출력된 개인키를 복사하세요! (다음 단계에서 사용)**

- [ ] SSH 키 생성 완료
- [ ] 공개키를 authorized_keys에 추가 완료
- [ ] 개인키 내용 복사 완료

---

#### 1.2 배포 디렉토리 생성

```bash
# 배포 디렉토리 생성
sudo mkdir -p /opt/app
sudo chown $USER:$USER /opt/app
cd /opt/app

# 디렉토리 확인
pwd
# 출력: /opt/app
```

- [ ] 배포 디렉토리 생성 완료 (`/opt/app`)

---

#### 1.3 프로덕션 .env 파일 생성

```bash
# 서버에서 실행
cd /opt/app

# .env 파일 생성
cat > .env << 'EOF'
# Active environment
ACTIVE_ENVIRONMENT=blue

# Database (실제 DATABASE URL로 변경하세요!)
DATABASE_URL=postgresql://user:password@your-db-host:5432/firsteye

# Domain (실제 도메인으로 변경하세요!)
DOMAIN=yourdomain.com
SSL_EMAIL=admin@yourdomain.com

# Grafana
GRAFANA_ADMIN_PASSWORD=강력한비밀번호로변경

# Node Environment
NODE_ENV=production
EOF

# 권한 설정
chmod 600 .env

# 확인
cat .env
```

**반드시 변경해야 할 항목:**
- `DATABASE_URL` - 실제 PostgreSQL 연결 문자열
- `DOMAIN` - 실제 도메인명
- `SSL_EMAIL` - 실제 이메일
- `GRAFANA_ADMIN_PASSWORD` - 강력한 비밀번호

- [ ] .env 파일 생성 완료
- [ ] DATABASE_URL 실제 값으로 변경
- [ ] DOMAIN 실제 값으로 변경
- [ ] GRAFANA_ADMIN_PASSWORD 변경

---

#### 1.4 서버 정보 기록

다음 정보를 메모하세요 (GitHub Secrets에 입력할 내용):

```
서버 IP: __________________ (예: 123.45.67.89)
SSH 사용자명: _____________ (예: ubuntu 또는 deploy)
배포 경로: /opt/app
개인키: (1.1에서 복사한 내용)
```

- [ ] 서버 정보 메모 완료

---

### 2단계: GitHub Secrets 설정 (GitHub 웹사이트에서 작업)

#### 2.1 GitHub 저장소로 이동

1. 브라우저에서 GitHub 저장소 접속
2. **Settings** 탭 클릭
3. 왼쪽 메뉴에서 **Secrets and variables** > **Actions** 클릭

- [ ] GitHub Settings > Actions Secrets 페이지 접속

---

#### 2.2 필수 Secrets 추가

**"New repository secret"** 버튼을 클릭하여 다음 4개를 추가하세요:

##### Secret 1: SSH_PRIVATE_KEY
```
Name: SSH_PRIVATE_KEY
Value: (1.1에서 복사한 개인키 내용 전체)
       -----BEGIN OPENSSH PRIVATE KEY-----
       ...
       -----END OPENSSH PRIVATE KEY-----
```
- [ ] SSH_PRIVATE_KEY 추가 완료

##### Secret 2: SSH_HOST
```
Name: SSH_HOST
Value: (서버 IP 또는 도메인)
       예: 123.45.67.89
```
- [ ] SSH_HOST 추가 완료

##### Secret 3: SSH_USER
```
Name: SSH_USER
Value: (SSH 사용자명)
       예: ubuntu 또는 deploy
```
- [ ] SSH_USER 추가 완료

##### Secret 4: DEPLOY_PATH
```
Name: DEPLOY_PATH
Value: /opt/app
```
- [ ] DEPLOY_PATH 추가 완료

---

#### 2.3 선택적 Secrets (필요시 추가)

##### Slack 알림 (선택사항)
```
Name: SLACK_WEBHOOK_URL
Value: https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```
- [ ] SLACK_WEBHOOK_URL 추가 (선택)

---

### 3단계: 코드 푸시 (로컬 컴퓨터에서 작업)

#### 3.1 변경사항 확인

```bash
# 현재 디렉토리에서 실행
git status

# 생성된 파일들 확인
# .github/workflows/ci.yml
# .github/workflows/deploy-blue-green.yml
# .github/workflows/rollback.yml
# .env
# backend/.env
# 등등...
```

- [ ] git status로 변경사항 확인

---

#### 3.2 .env 파일이 커밋되지 않도록 확인

```bash
# .gitignore 확인
cat .gitignore | grep ".env"

# 출력되어야 함:
# .env
# .env.local
# backend/.env
# 등등...

# Git staged 파일 중 .env가 없는지 확인
git diff --cached --name-only | grep ".env"

# 아무것도 출력되지 않아야 함!
# 만약 .env 파일이 보이면:
git reset HEAD .env
git reset HEAD backend/.env
git reset HEAD frontend-user/.env.local
git reset HEAD frontend-admin/.env.local
```

- [ ] .env 파일이 .gitignore에 포함되어 있음 확인
- [ ] .env 파일이 git에 staged 되지 않았음 확인

---

#### 3.3 코드 커밋 및 푸시

```bash
# 변경사항 추가 (.env 파일 제외)
git add .

# 커밋
git commit -m "feat: Add GitHub Actions CI/CD with Blue-Green Deployment"

# main 브랜치에 푸시
git push origin main
```

- [ ] 코드 커밋 완료
- [ ] main 브랜치에 푸시 완료

---

### 4단계: GitHub Actions 실행 확인 (GitHub 웹사이트)

#### 4.1 CI 파이프라인 자동 실행 확인

```
1. GitHub 저장소 > Actions 탭 클릭
2. "CI Pipeline" 워크플로우가 자동 실행되는지 확인
3. 완료까지 대기 (약 5-8분)
```

**CI 파이프라인이 하는 일:**
- ✅ Backend 린트, 테스트, 빌드
- ✅ Frontend User 린트, 빌드
- ✅ Frontend Admin 린트, 빌드
- ✅ Docker 이미지 빌드 및 GHCR 푸시
- ✅ 보안 스캔 (Trivy)

- [ ] CI 파이프라인 성공 확인 (초록색 체크)

**CI 실패 시:**
- 빨간색 X 클릭하여 로그 확인
- 에러 메시지 읽고 수정
- 다시 푸시

---

### 5단계: 첫 블루 환경 배포 (GitHub 웹사이트)

#### 5.1 Blue-Green Deployment 워크플로우 실행

```
1. GitHub 저장소 > Actions 탭
2. 왼쪽에서 "Blue-Green Deployment" 클릭
3. 오른쪽 "Run workflow" 버튼 클릭
4. 다음과 같이 설정:

   Branch: main
   Target environment (blue or green): blue
   Automatically switch traffic after health checks: true

5. "Run workflow" 녹색 버튼 클릭
```

- [ ] Blue-Green Deployment 워크플로우 실행

---

#### 5.2 배포 진행 상황 모니터링

```
1. 워크플로우가 실행되면 클릭하여 로그 확인
2. 각 단계 확인:
   ✓ Check Current Environment
   ✓ Deploy to blue
   ✓ Health check - Backend
   ✓ Health check - Frontend User
   ✓ Health check - Frontend Admin
   ✓ Switch Traffic to blue
   ✓ Send Deployment Notification
```

**예상 소요 시간: 3-5분**

- [ ] 배포 성공 확인 (모든 단계 초록색 체크)

---

#### 5.3 배포 확인

```bash
# 서버에서 확인
ssh your-username@your-server-ip
cd /opt/app
docker ps

# 다음 컨테이너들이 실행 중이어야 함:
# backend-blue
# frontend-user-blue
# frontend-admin-blue
# nginx
# postgres
# redis
```

또는 브라우저에서:

```
http://your-domain.com/health
또는
http://your-server-ip/health
```

- [ ] 서버에서 컨테이너 실행 확인
- [ ] 브라우저에서 서비스 접속 확인

---

### 6단계: 두 번째 배포 (Green 환경) - 실전 연습

#### 6.1 코드 변경 및 푸시

```bash
# 간단한 변경 (예: README 수정)
echo "# Deployment Test" >> README.md
git add README.md
git commit -m "test: deployment to green environment"
git push origin main
```

- [ ] 코드 변경 및 푸시

---

#### 6.2 CI 완료 대기

```
GitHub Actions > CI Pipeline 성공 확인
```

- [ ] CI 파이프라인 성공

---

#### 6.3 Green 환경에 배포 (자동 전환 OFF)

```
1. GitHub Actions > "Blue-Green Deployment" > "Run workflow"
2. 설정:
   Target environment: green
   Automatically switch traffic: false  ← 중요!
3. "Run workflow" 클릭
```

**이렇게 하면:**
- Green 환경에 배포됨
- 트래픽은 여전히 Blue로 감 (사용자는 Blue 사용 중)
- Green 환경을 안전하게 테스트할 수 있음

- [ ] Green 환경 배포 (트래픽 전환 없이)

---

#### 6.4 Green 환경 테스트

```bash
# 서버에서 Green 환경 직접 테스트
ssh your-username@your-server-ip

# Green 백엔드 (포트 4001)
curl http://localhost:4001/health

# Green 프론트엔드 User (포트 3002)
curl http://localhost:3002/api/health

# Green 프론트엔드 Admin (포트 3003)
curl http://localhost:3003/api/health
```

- [ ] Green 환경 헬스 체크 성공

---

#### 6.5 트래픽을 Green으로 전환

문제 없으면:

```
1. GitHub Actions > "Blue-Green Deployment" > "Run workflow"
2. 설정:
   Target environment: green
   Automatically switch traffic: true  ← 이번엔 true!
3. "Run workflow" 클릭
```

**결과:**
- 사용자 트래픽이 Green으로 전환됨
- Blue는 대기 상태 (롤백용)

- [ ] 트래픽 Green으로 전환 완료

---

### 7단계: 롤백 연습 (선택사항)

#### 7.1 롤백 실행

```
1. GitHub Actions > "Rollback Deployment" > "Run workflow"
2. Reason for rollback 입력:
   "Testing rollback procedure"
3. "Run workflow" 클릭
```

**결과:**
- 자동으로 Green → Blue로 롤백
- 약 30초 소요

- [ ] 롤백 테스트 완료

---

## 🎯 최종 확인 체크리스트

### 서버 설정
- [ ] SSH 키 생성 및 등록
- [ ] 배포 디렉토리 생성 (/opt/app)
- [ ] .env 파일 생성 및 설정

### GitHub 설정
- [ ] SSH_PRIVATE_KEY Secret 추가
- [ ] SSH_HOST Secret 추가
- [ ] SSH_USER Secret 추가
- [ ] DEPLOY_PATH Secret 추가

### 배포 테스트
- [ ] 코드 main 브랜치 푸시
- [ ] CI 파이프라인 성공
- [ ] Blue 환경 첫 배포 성공
- [ ] Green 환경 배포 성공
- [ ] 트래픽 전환 성공
- [ ] 롤백 테스트 성공 (선택)

---

## 💡 자주 묻는 질문 (FAQ)

### Q1. GitHub Secrets를 잘못 입력했어요
**A:** Settings > Secrets에서 Secret 이름 클릭 > "Update" 버튼으로 수정 가능

### Q2. CI 파이프라인이 실패했어요
**A:**
1. Actions 탭에서 실패한 워크플로우 클릭
2. 빨간색 X가 있는 Job 클릭
3. 로그에서 에러 메시지 확인
4. 수정 후 다시 푸시

### Q3. SSH 연결이 안 돼요
**A:**
```bash
# 서버에서 확인
cat ~/.ssh/authorized_keys | grep github-actions
chmod 600 ~/.ssh/authorized_keys

# 로컬에서 수동 테스트
ssh -i /path/to/github-actions your-user@your-server
```

### Q4. Blue와 Green 중 어떤 게 활성화되어 있나요?
**A:**
```bash
# 서버에서 확인
cat /opt/app/.env | grep ACTIVE_ENVIRONMENT

# 또는 GitHub Actions 로그에서 확인
# "Check Current Environment" 단계 참고
```

### Q5. 배포 없이 트래픽만 전환할 수 있나요?
**A:**
네! 서버에서 수동으로:
```bash
cd /opt/app
./scripts/switch-traffic.sh blue
# 또는
./scripts/switch-traffic.sh green
```

### Q6. 환경 변수를 변경하려면?
**A:**
```bash
# 서버에서
nano /opt/app/.env
# 수정 후 저장

# 컨테이너 재시작
cd /opt/app
docker-compose restart backend-blue backend-green
```

---

## 📚 추가 문서

더 자세한 내용은 다음 문서를 참고하세요:

- **QUICKSTART_DEPLOYMENT.md** - 5분 빠른 시작 가이드
- **GITHUB_ACTIONS_SETUP.md** - 전체 상세 가이드
- **../ENV_SETUP_GUIDE.md** - 환경 변수 설정 가이드
- **../TROUBLESHOOTING.md** - 문제 해결 가이드

---

## ✅ 완료!

모든 체크박스를 완료했다면 GitHub Actions 블루-그린 배포가 완벽하게 설정된 것입니다! 🎉

**이제 할 수 있는 것:**
- ✅ main 브랜치에 푸시하면 자동 CI
- ✅ 클릭 한 번으로 무중단 배포
- ✅ 클릭 한 번으로 30초 안에 롤백
- ✅ Blue/Green 환경 자유롭게 전환

---

**생성일:** 2025-01-12
**버전:** 1.0.0
