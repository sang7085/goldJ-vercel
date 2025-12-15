# GitHub Actions 블루-그린 배포 설정 가이드

이 문서는 GitHub Actions를 사용한 블루-그린 배포 전략 설정 방법을 설명합니다.

## 목차

1. [개요](#개요)
2. [사전 준비사항](#사전-준비사항)
3. [GitHub Secrets 설정](#github-secrets-설정)
4. [워크플로우 설명](#워크플로우-설명)
5. [배포 프로세스](#배포-프로세스)
6. [롤백 프로세스](#롤백-프로세스)
7. [문제 해결](#문제-해결)

---

## 개요

### 블루-그린 배포란?

블루-그린 배포는 두 개의 동일한 프로덕션 환경(블루/그린)을 운영하며, 한 환경에서 새 버전을 배포하고 테스트한 후 트래픽을 전환하는 무중단 배포 전략입니다.

### 아키텍처

```
┌─────────────────────────────────────────────────┐
│                    Nginx                         │
│              (Reverse Proxy)                     │
└─────────────┬───────────────────────────────────┘
              │
              ├─► Blue Environment (활성)
              │   ├─ backend-blue:4000
              │   ├─ frontend-user-blue:3000
              │   └─ frontend-admin-blue:3001
              │
              └─► Green Environment (대기)
                  ├─ backend-green:4001
                  ├─ frontend-user-green:3002
                  └─ frontend-admin-green:3003
```

### 워크플로우 구성

1. **CI Pipeline** (`ci.yml`)
   - 코드 린팅 및 테스트
   - Docker 이미지 빌드 및 GHCR 푸시
   - 보안 스캔 (Trivy)

2. **Blue-Green Deployment** (`deploy-blue-green.yml`)
   - 대상 환경 배포 (블루 또는 그린)
   - 헬스 체크
   - 자동/수동 트래픽 전환
   - 구 환경 정리

3. **Rollback** (`rollback.yml`)
   - 이전 환경으로 즉시 롤백
   - 헬스 체크 및 검증
   - 알림 전송

---

## 사전 준비사항

### 1. 서버 준비

프로덕션 서버에 다음이 설치되어 있어야 합니다:

- Docker (20.10 이상)
- Docker Compose (v2 이상)
- OpenSSH Server
- curl

### 2. SSH 키 생성

GitHub Actions에서 서버에 접근하기 위한 SSH 키를 생성합니다.

```bash
# 서버에서 실행
ssh-keygen -t ed25519 -C "github-actions" -f ~/.ssh/github-actions

# 공개키를 authorized_keys에 추가
cat ~/.ssh/github-actions.pub >> ~/.ssh/authorized_keys

# 개인키 출력 (GitHub Secrets에 등록할 내용)
cat ~/.ssh/github-actions
```

### 3. 배포 디렉토리 생성

```bash
# 서버에서 실행
mkdir -p /opt/app
cd /opt/app

# .env 파일 생성
cat > .env << 'EOF'
# Active environment
ACTIVE_ENVIRONMENT=blue

# Database
DATABASE_URL=postgresql://user:password@db-host:5432/dbname

# JWT
JWT_SECRET=your-production-jwt-secret
JWT_REFRESH_SECRET=your-production-refresh-secret

# Redis
REDIS_HOST=redis
REDIS_PORT=6379

# 기타 환경변수들...
EOF

chmod 600 .env
```

---

## GitHub Secrets 설정

GitHub 저장소의 Settings > Secrets and variables > Actions로 이동하여 다음 시크릿을 추가합니다.

### 필수 Secrets

| Secret Name | 설명 | 예시 |
|------------|------|------|
| `SSH_PRIVATE_KEY` | SSH 개인키 (위에서 생성한 것) | `-----BEGIN OPENSSH PRIVATE KEY-----...` |
| `SSH_HOST` | 서버 IP 또는 도메인 | `123.45.67.89` |
| `SSH_USER` | SSH 사용자명 | `ubuntu` 또는 `deploy` |
| `DEPLOY_PATH` | 배포 경로 | `/opt/app` |

### 선택적 Secrets

| Secret Name | 설명 | 기본값 |
|------------|------|--------|
| `SLACK_WEBHOOK_URL` | Slack 알림 웹훅 URL | (비활성화) |
| `SENTRY_DSN` | Sentry 에러 트래킹 DSN | (비활성화) |

### Secrets 설정 방법

1. GitHub 저장소로 이동
2. `Settings` > `Secrets and variables` > `Actions` 클릭
3. `New repository secret` 클릭
4. Name과 Value 입력 후 `Add secret`

---

## 워크플로우 설명

### 1. CI Pipeline (`ci.yml`)

**트리거:**
- `main` 또는 `develop` 브랜치에 push
- `main` 또는 `develop` 브랜치로 PR 생성

**단계:**
1. **Backend CI**
   - Lint 검사
   - Prisma 클라이언트 생성
   - 테스트 실행
   - 빌드

2. **Frontend User/Admin CI**
   - Lint 검사
   - 빌드

3. **Docker Image Build & Push** (main 브랜치만)
   - Docker 이미지 빌드
   - GHCR에 푸시
   - 이미지 태그: `latest`, `main-{sha}`, `{version}`

4. **Security Scan**
   - Trivy로 취약점 스캔
   - GitHub Security 탭에 결과 업로드

### 2. Blue-Green Deployment (`deploy-blue-green.yml`)

**트리거:** 수동 실행 (workflow_dispatch)

**입력 파라미터:**
- `environment`: 배포 대상 환경 (blue/green)
- `auto_switch`: 헬스 체크 후 자동 트래픽 전환 여부

**단계:**

1. **환경 확인**
   - 현재 활성 환경 확인
   - 배포 대상 환경 결정

2. **배포**
   - 배포 스크립트 및 설정 파일 복사
   - 최신 Docker 이미지 pull
   - 대상 환경에 컨테이너 배포
   - 헬스 체크 (각 서비스별 30회 재시도)

3. **트래픽 전환** (auto_switch=true일 때)
   - Nginx 설정 업데이트
   - 트래픽을 새 환경으로 전환
   - 전환 검증

4. **정리**
   - 이전 환경 컨테이너 중지

5. **알림**
   - Slack 알림 전송

### 3. Rollback (`rollback.yml`)

**트리거:** 수동 실행 (workflow_dispatch)

**입력 파라미터:**
- `reason`: 롤백 사유 (필수)

**단계:**

1. **환경 확인**
   - 현재 활성 환경 확인
   - 롤백 대상 환경 결정 (현재의 반대)

2. **롤백 대상 검증**
   - 롤백 환경이 실행 중인지 확인
   - 헬스 체크

3. **롤백 실행**
   - 트래픽을 이전 환경으로 전환
   - 롤백 검증

4. **사후 체크**
   - 최종 헬스 체크

5. **알림**
   - Slack 알림
   - 실패 시 GitHub Issue 자동 생성

---

## 배포 프로세스

### 1. 최초 배포 (Initial Deployment)

```bash
# 1. main 브랜치에 코드 push
git push origin main

# 2. CI 파이프라인 자동 실행
# - 테스트, 빌드, 이미지 푸시가 자동으로 진행됩니다.

# 3. GitHub Actions 페이지에서 "Blue-Green Deployment" 워크플로우 수동 실행
# - environment: blue
# - auto_switch: true

# 4. 배포 완료 후 확인
# https://yourdomain.com 접속하여 확인
```

### 2. 정기 배포 (Regular Deployment)

현재 활성 환경이 **Blue**인 경우:

```bash
# 1. 코드 변경 및 push
git push origin main

# 2. CI 파이프라인 대기 (자동 실행)

# 3. Green 환경에 배포
# GitHub Actions > Blue-Green Deployment 실행
# - environment: green
# - auto_switch: false  # 수동 확인 후 전환

# 4. Green 환경 테스트
# - http://server-ip:4001/health (backend)
# - http://server-ip:3002/api/health (frontend-user)
# - http://server-ip:3003/api/health (frontend-admin)

# 5. 문제 없으면 트래픽 전환
# GitHub Actions > Blue-Green Deployment 실행
# - environment: green
# - auto_switch: true
```

### 3. 자동 배포 (Automated)

헬스 체크 후 자동 전환을 원하는 경우:

```bash
# GitHub Actions > Blue-Green Deployment 실행
# - environment: green (또는 blue)
# - auto_switch: true
```

---

## 롤백 프로세스

### 언제 롤백하나요?

- 배포 후 치명적인 버그 발견
- 성능 저하 발생
- 헬스 체크 실패
- 사용자 리포트 급증

### 롤백 실행

```bash
# 1. GitHub Actions > Rollback 워크플로우 수동 실행
# - reason: "Critical bug in payment module"

# 2. 자동으로 이전 환경으로 트래픽 전환

# 3. 롤백 완료 확인
# - Slack 알림 확인
# - 서비스 정상 동작 확인

# 4. 근본 원인 분석 및 수정
```

### 롤백 후 대응

1. 롤백된 코드 확인
2. 버그 수정
3. 새로운 배포 진행

---

## 고급 설정

### 1. 자동 배포 트리거

특정 브랜치에 push 시 자동 배포하려면 `deploy-blue-green.yml`에 추가:

```yaml
on:
  push:
    branches:
      - main
  workflow_dispatch:
    # ... 기존 설정 유지
```

### 2. 환경별 설정

환경별로 다른 환경 변수를 사용하려면:

```yaml
# .github/workflows/deploy-blue-green.yml
- name: Set environment variables
  run: |
    if [ "${{ github.event.inputs.environment }}" = "blue" ]; then
      echo "ENV_VAR=blue-value" >> $GITHUB_ENV
    else
      echo "ENV_VAR=green-value" >> $GITHUB_ENV
    fi
```

### 3. 승인 프로세스

프로덕션 배포 전 수동 승인을 추가하려면:

1. GitHub > Settings > Environments > production
2. "Required reviewers" 활성화
3. 승인자 추가

### 4. 배포 스케줄링

특정 시간에만 배포하려면:

```yaml
on:
  schedule:
    - cron: '0 2 * * 1'  # 매주 월요일 오전 2시 (UTC)
  workflow_dispatch:
    # ... 기존 설정
```

---

## 모니터링

### 1. 배포 로그 확인

```bash
# GitHub Actions 페이지에서 워크플로우 실행 클릭
# 각 단계별 로그 확인 가능
```

### 2. 서버 로그 확인

```bash
# 서버에서 실행
ssh user@server

# Docker 로그
docker-compose logs -f backend-blue
docker-compose logs -f backend-green

# Nginx 로그
docker-compose logs -f nginx
```

### 3. Grafana 대시보드

```
http://yourdomain.com:3002
```

---

## 문제 해결

### 1. SSH 연결 실패

**증상:**
```
Permission denied (publickey)
```

**해결:**
1. SSH_PRIVATE_KEY Secret 확인
2. 서버의 authorized_keys 확인
3. SSH 사용자 권한 확인

```bash
# 서버에서 확인
ls -la ~/.ssh/authorized_keys
cat ~/.ssh/authorized_keys | grep github-actions
```

### 2. 헬스 체크 실패

**증상:**
```
✗ Backend health check failed
```

**해결:**
1. 서버에서 직접 헬스 체크

```bash
ssh user@server
curl http://localhost:4000/health
curl http://localhost:4001/health
```

2. Docker 로그 확인

```bash
docker logs backend-blue
docker logs backend-green
```

3. 환경 변수 확인

```bash
docker exec backend-blue env | grep DATABASE_URL
```

### 3. Docker 이미지 pull 실패

**증상:**
```
Error response from daemon: pull access denied
```

**해결:**
1. GITHUB_TOKEN 권한 확인
2. 패키지 가시성 확인 (public/private)
3. 수동으로 로그인 테스트

```bash
# 서버에서 실행
echo $GITHUB_TOKEN | docker login ghcr.io -u USERNAME --password-stdin
docker pull ghcr.io/your-org/your-repo-backend:latest
```

### 4. Nginx 설정 오류

**증상:**
```
nginx: [emerg] invalid parameter
```

**해결:**
1. Nginx 설정 파일 확인

```bash
docker exec nginx nginx -t
```

2. 설정 파일 문법 검사

```bash
cat nginx/conf.d/production.conf
```

### 5. 롤백 실패

**증상:**
```
✗ Rollback target environment is not running
```

**해결:**
1. 두 환경 모두 실행 중인지 확인

```bash
docker ps | grep backend
docker ps | grep frontend
```

2. 필요시 대기 환경 수동 시작

```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile green up -d
```

---

## 보안 고려사항

1. **Secrets 관리**
   - 절대 코드에 하드코딩하지 마세요
   - GitHub Secrets 사용
   - 정기적으로 키 rotation

2. **SSH 키**
   - 배포 전용 계정 사용
   - 최소 권한 원칙
   - 키 정기 교체

3. **Docker 이미지**
   - 공식 베이스 이미지 사용
   - 정기적인 보안 스캔
   - 최신 버전 유지

4. **환경 변수**
   - 민감 정보는 Secret으로 관리
   - 로그에 노출되지 않도록 주의

---

## 체크리스트

### 초기 설정

- [ ] 서버에 Docker 설치
- [ ] SSH 키 생성 및 등록
- [ ] GitHub Secrets 설정
- [ ] 배포 디렉토리 생성
- [ ] .env 파일 생성
- [ ] 첫 배포 테스트

### 배포 전

- [ ] 코드 리뷰 완료
- [ ] 테스트 통과 확인
- [ ] CI 파이프라인 성공 확인
- [ ] 배포 시간 확인 (트래픽 적은 시간)
- [ ] 롤백 계획 수립
- [ ] 관련 팀원에게 알림

### 배포 후

- [ ] 헬스 체크 확인
- [ ] 주요 기능 테스트
- [ ] 에러 로그 모니터링
- [ ] 성능 메트릭 확인
- [ ] 배포 완료 알림

---

## 참고 자료

- [GitHub Actions 문서](https://docs.github.com/en/actions)
- [Docker Compose 문서](https://docs.docker.com/compose/)
- [Nginx 문서](https://nginx.org/en/docs/)
- [Blue-Green Deployment Pattern](https://martinfowler.com/bliki/BlueGreenDeployment.html)

---

## 지원

문제가 발생하면:

1. 이 문서의 [문제 해결](#문제-해결) 섹션 확인
2. GitHub Issues 생성
3. Slack 채널에 문의

---

**Last Updated:** 2025-01-10
**Version:** 1.0.0
