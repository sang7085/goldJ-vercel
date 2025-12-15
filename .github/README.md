# GitHub Actions 워크플로우

이 디렉토리는 GitHub Actions를 사용한 CI/CD 파이프라인과 블루-그린 배포 전략을 포함합니다.

## 📋 워크플로우 목록

### 1. CI Pipeline (`ci.yml`)

**목적:** 코드 품질 검증 및 Docker 이미지 빌드

**트리거:**
- `main`, `develop` 브랜치 push
- `main`, `develop` 브랜치로의 Pull Request

**작업:**
- ✅ Lint 검사 (ESLint, Prettier)
- 🧪 테스트 실행
- 🏗️ 빌드
- 🐳 Docker 이미지 빌드 및 GHCR 푸시
- 🔒 보안 스캔 (Trivy)

**소요 시간:** 약 5-8분

---

### 2. Blue-Green Deployment (`deploy-blue-green.yml`)

**목적:** 무중단 블루-그린 배포

**트리거:** 수동 실행 (workflow_dispatch)

**파라미터:**
- `environment`: blue 또는 green
- `auto_switch`: 자동 트래픽 전환 여부

**작업:**
1. 현재 활성 환경 확인
2. 대상 환경에 배포
3. 헬스 체크 (Backend, Frontend User, Frontend Admin)
4. 트래픽 전환 (선택적)
5. 구 환경 정리
6. Slack 알림 전송

**소요 시간:** 약 3-5분

---

### 3. Rollback (`rollback.yml`)

**목적:** 이전 환경으로 즉시 롤백

**트리거:** 수동 실행 (workflow_dispatch)

**파라미터:**
- `reason`: 롤백 사유 (필수)

**작업:**
1. 현재 활성 환경 확인
2. 롤백 대상 환경 검증
3. 헬스 체크
4. 트래픽 전환
5. 사후 검증
6. Slack 알림 및 Issue 생성

**소요 시간:** 약 30초-1분

---

## 🚀 빠른 시작

### 5분 안에 설정하기

전체 설정 과정은 [QUICKSTART_DEPLOYMENT.md](./QUICKSTART_DEPLOYMENT.md)를 참고하세요.

**요약:**

1. **서버 준비**
   ```bash
   ssh-keygen -t ed25519 -C "github-actions" -f ~/.ssh/github-actions -N ""
   cat ~/.ssh/github-actions.pub >> ~/.ssh/authorized_keys
   ```

2. **GitHub Secrets 설정**
   - `SSH_PRIVATE_KEY`
   - `SSH_HOST`
   - `SSH_USER`
   - `DEPLOY_PATH`

3. **첫 배포**
   ```bash
   git push origin main
   # GitHub Actions > Blue-Green Deployment 실행
   ```

---

## 📖 상세 문서

- **[QUICKSTART_DEPLOYMENT.md](./QUICKSTART_DEPLOYMENT.md)** - 5분 빠른 시작 가이드
- **[GITHUB_ACTIONS_SETUP.md](./GITHUB_ACTIONS_SETUP.md)** - 전체 설정 및 사용법 (추천)

---

## 🔐 필수 GitHub Secrets

| Secret | 설명 | 예시 |
|--------|------|------|
| `SSH_PRIVATE_KEY` | 서버 접속용 SSH 개인키 | `-----BEGIN OPENSSH...` |
| `SSH_HOST` | 프로덕션 서버 IP/도메인 | `123.45.67.89` |
| `SSH_USER` | SSH 사용자명 | `ubuntu`, `deploy` |
| `DEPLOY_PATH` | 배포 디렉토리 경로 | `/opt/app` |
| `SLACK_WEBHOOK_URL` | Slack 알림 웹훅 (선택) | `https://hooks.slack.com/...` |

---

## 🌊 블루-그린 배포 흐름

```
┌─────────────────┐
│   Git Push      │
│   (main)        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  CI Pipeline    │
│  - Test         │
│  - Build        │
│  - Push Image   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐      ┌──────────────┐
│  Deploy Green   │──────▶│ Health Check │
│  (Manual)       │      └──────┬───────┘
└─────────────────┘             │
                                │ ✅
                                ▼
                        ┌───────────────┐
                        │ Switch Traffic│
                        │  Blue → Green │
                        └───────┬───────┘
                                │
                                ▼
                        ┌───────────────┐
                        │ Stop Blue Env │
                        │  (Optional)   │
                        └───────────────┘
```

---

## 📊 배포 전략

### 전략 1: 안전한 배포 (권장)

```yaml
# 1단계: Green에 배포 (트래픽 전환 없음)
environment: green
auto_switch: false

# 2단계: Green 환경 테스트
# - 포트 직접 접속하여 테스트
# - http://server:4001/health

# 3단계: 문제 없으면 트래픽 전환
environment: green
auto_switch: true
```

### 전략 2: 빠른 배포

```yaml
# 한 번에 배포 및 전환
environment: green
auto_switch: true
```

### 전략 3: 자동 배포 (고급)

`deploy-blue-green.yml`에 push 트리거 추가:

```yaml
on:
  push:
    branches:
      - main
```

---

## 🔄 일반적인 시나리오

### 시나리오 1: 정기 배포

```bash
# 1. 코드 변경
git commit -m "feat: add new feature"
git push origin main

# 2. CI 완료 대기 (자동)

# 3. Green 배포 (수동)
# GitHub Actions > Blue-Green Deployment
# - environment: green
# - auto_switch: false

# 4. 테스트 후 트래픽 전환 (수동)
# - auto_switch: true
```

### 시나리오 2: 핫픽스

```bash
# 1. 긴급 수정
git commit -m "fix: critical bug"
git push origin main

# 2. 빠른 배포
# - environment: green
# - auto_switch: true
```

### 시나리오 3: 롤백

```bash
# GitHub Actions > Rollback
# reason: "Database migration failed"
```

---

## 🐛 트러블슈팅

### SSH 연결 오류

```bash
# 서버에서 확인
cat ~/.ssh/authorized_keys | grep github-actions
chmod 600 ~/.ssh/authorized_keys
```

### 헬스 체크 실패

```bash
# 로그 확인
docker-compose logs backend-blue
docker-compose logs backend-green
```

### 이미지 Pull 실패

```bash
# GHCR 로그인 테스트
echo $GITHUB_TOKEN | docker login ghcr.io -u USERNAME --password-stdin
```

자세한 해결 방법: [GITHUB_ACTIONS_SETUP.md#문제-해결](./GITHUB_ACTIONS_SETUP.md#문제-해결)

---

## 📈 모니터링

### GitHub Actions

- **Actions 탭**: 모든 워크플로우 실행 기록
- **Deployments**: 배포 히스토리 및 환경 상태

### 서버 모니터링

```bash
# Docker 상태
docker ps

# 로그 확인
docker-compose logs -f backend-blue
docker-compose logs -f backend-green

# Grafana
http://your-domain:3002
```

---

## 🎯 성능

| 작업 | 소요 시간 |
|------|-----------|
| CI 파이프라인 | 5-8분 |
| 블루-그린 배포 | 3-5분 |
| 트래픽 전환 | 5-10초 |
| 롤백 | 30초-1분 |
| 총 배포 시간 | 8-13분 |

---

## ✅ 체크리스트

### 초기 설정

- [ ] SSH 키 생성 및 서버 등록
- [ ] GitHub Secrets 4개 설정
- [ ] 서버에 .env 파일 생성
- [ ] 환경 변수 실제 값으로 변경
- [ ] 첫 배포 성공 확인

### 배포 전

- [ ] 코드 리뷰 완료
- [ ] CI 파이프라인 통과
- [ ] 배포 시간대 확인
- [ ] 롤백 계획 수립
- [ ] 팀 공지

### 배포 후

- [ ] 헬스 체크 확인
- [ ] 주요 기능 테스트
- [ ] 에러 로그 모니터링
- [ ] 성능 메트릭 확인
- [ ] 배포 완료 공지

---

## 🤝 기여

워크플로우 개선 아이디어가 있다면 Pull Request를 보내주세요!

---

## 📞 지원

- 📖 [상세 문서](./GITHUB_ACTIONS_SETUP.md)
- 🐛 [Issues](https://github.com/your-org/your-repo/issues)
- 💬 Slack: #devops

---

**Version:** 1.0.0
**Last Updated:** 2025-01-10

테스트