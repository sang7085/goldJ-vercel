# 소셜 로그인 설정 가이드

카카오와 네이버 소셜 로그인을 설정하기 위한 완벽한 가이드입니다.

## 1. 카카오 소셜 로그인 설정

### 1.1 카카오 개발자 센터 설정

1. **카카오 개발자 센터 접속**
   - https://developers.kakao.com/ 접속 및 로그인

2. **애플리케이션 생성**
   - '내 애플리케이션' → '애플리케이션 추가하기'
   - 애플리케이션 이름 입력 후 생성

3. **플랫폼 설정**
   - '앱 설정' → '플랫폼' 탭
   - 'Web 플랫폼' 추가
   - 사이트 도메인 등록 (예: `http://localhost:3000`, `https://yourdomain.com`)

4. **카카오 로그인 활성화**
   - '제품 설정' → '카카오 로그인' 활성화
   - 'Redirect URI' 설정:
     - 개발: `http://localhost:4000/api/auth/kakao/callback`
     - 운영: `https://yourdomain.com/api/auth/kakao/callback`

5. **동의 항목 설정**
   - '제품 설정' → '카카오 로그인' → '동의항목'
   - 필수 동의: 닉네임, 프로필 사진
   - 선택 동의: 카카오계정(이메일), 전화번호

6. **REST API 키 확인**
   - '앱 설정' → '앱 키' 탭
   - REST API 키 복사 (백엔드 환경 변수에 사용)

### 1.2 카카오 Client Secret 발급 (선택사항)

- 보안 강화를 위해 Client Secret을 발급받을 수 있습니다.
- '제품 설정' → '카카오 로그인' → '보안' 탭에서 Client Secret 생성

## 2. 네이버 소셜 로그인 설정

### 2.1 네이버 개발자 센터 설정

1. **네이버 개발자 센터 접속**
   - https://developers.naver.com/ 접속 및 로그인

2. **기존 애플리케이션 확인 또는 수정**
   - 기존 애플리케이션이 있는 경우: 'Application' → 해당 애플리케이션 선택
   - 레거시 코드에서 확인된 Client ID: `uZD4iN98J9AJHEvKTunN`
   - **중요**: Callback URL을 새로운 백엔드 구조에 맞게 업데이트 필요

3. **Callback URL 업데이트 (필수)**
   - 기존 Callback URL: `https://www.goldjclinic.com/ammember/login_session_naver.php`
   - **새로운 Callback URL로 변경**:
     - 개발: `http://localhost:4000/api/auth/naver/callback`
     - 운영: `https://api.goldjclinic.com/api/auth/naver/callback` 또는 `https://www.goldjclinic.com/api/auth/naver/callback`
   - 'API 설정' → '네이버 로그인' → 'Callback URL' 수정

4. **서비스 URL 설정**
   - 서비스 URL: `https://www.goldjclinic.com` (운영)
   - 개발: `http://localhost:3000`

5. **Client ID와 Client Secret 확인**
   - 기존 Client ID: `uZD4iN98J9AJHEvKTunN` (레거시 코드에서 확인)
   - Client Secret은 네이버 개발자 센터에서 확인 필요

6. **API 권한 설정**
   - 'API 설정' → '네이버 로그인' → '권한 설정'
   - 필요한 권한 선택 (이름, 이메일, 전화번호 등)

## 3. 백엔드 환경 변수 설정

### 3.1 개발 환경

`backend/.env` 파일에 다음 환경 변수를 추가하세요:

```env
# 카카오 소셜 로그인
KAKAO_CLIENT_ID=your_kakao_rest_api_key
KAKAO_CLIENT_SECRET=your_kakao_client_secret (선택사항)
KAKAO_CALLBACK_URL=http://localhost:4000/api/auth/kakao/callback

# 네이버 소셜 로그인 (레거시 코드에서 확인된 Client ID 사용)
NAVER_CLIENT_ID=uZD4iN98J9AJHEvKTunN
NAVER_CLIENT_SECRET=your_naver_client_secret (네이버 개발자 센터에서 확인)
NAVER_CALLBACK_URL=http://localhost:4000/api/auth/naver/callback

# 프론트엔드 URL (소셜 로그인 콜백 후 리다이렉트용)
FRONTEND_URL=http://localhost:3000
```

### 3.2 운영 환경 (GitHub Actions 배포)

운영 환경은 GitHub Actions를 통해 자동으로 환경 변수가 설정됩니다. 다음 GitHub Secrets를 추가해야 합니다:

**GitHub 저장소 > Settings > Secrets and variables > Actions**에서 다음 Secrets 추가:

| Secret Name | 설명 | 예시 |
|------------|------|------|
| `KAKAO_CLIENT_ID` | 카카오 REST API 키 | `your_kakao_rest_api_key` |
| `KAKAO_CLIENT_SECRET` | 카카오 Client Secret (선택사항) | `your_kakao_client_secret` |
| `NAVER_CLIENT_ID` | 네이버 Client ID | `uZD4iN98J9AJHEvKTunN` (레거시 코드에서 확인) |
| `NAVER_CLIENT_SECRET` | 네이버 Client Secret | `your_naver_client_secret` |

**참고**: 
- 네이버 Client ID는 레거시 코드에서 확인된 값(`uZD4iN98J9AJHEvKTunN`)을 사용
- 네이버 Client Secret은 네이버 개발자 센터에서 확인 필요
- Callback URL은 자동으로 `https://api.goldjclinic.com/api/auth/{provider}/callback` 형태로 설정됨

**운영 환경 (goldjclinic.com)에서는:**
```env
# 카카오 소셜 로그인
KAKAO_CLIENT_ID=your_kakao_rest_api_key
KAKAO_CLIENT_SECRET=your_kakao_client_secret
KAKAO_CALLBACK_URL=https://api.goldjclinic.com/api/auth/kakao/callback

# 네이버 소셜 로그인 (레거시 코드에서 확인된 값)
NAVER_CLIENT_ID=uZD4iN98J9AJHEvKTunN
NAVER_CLIENT_SECRET=your_naver_client_secret (네이버 개발자 센터에서 확인)
NAVER_CALLBACK_URL=https://api.goldjclinic.com/api/auth/naver/callback

# 프론트엔드 URL
FRONTEND_URL=https://goldjclinic.com
```

## 4. 데이터베이스 마이그레이션

Prisma 스키마를 수정했으므로 마이그레이션을 실행해야 합니다:

```bash
cd backend
npx prisma migrate dev --name add_social_login_fields
```

또는 운영 환경에서는:

```bash
npx prisma migrate deploy
```

## 5. 프론트엔드 환경 변수 설정

`frontend-user/.env.local` 파일에 다음 환경 변수를 추가하세요:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

**운영 환경에서는:**
```env
NEXT_PUBLIC_API_URL=https://yourdomain.com/api
```

## 6. 테스트 방법

1. **백엔드 서버 실행**
   ```bash
   cd backend
   npm run start:dev
   ```

2. **프론트엔드 서버 실행**
   ```bash
   cd frontend-user
   npm run dev
   ```

3. **소셜 로그인 테스트**
   - 로그인 페이지에서 카카오 또는 네이버 버튼 클릭
   - 각 플랫폼의 로그인 페이지로 리다이렉트됨
   - 로그인 완료 후 자동으로 앱으로 돌아와서 로그인 상태 확인

## 7. 주의사항

1. **Redirect URI 일치**: 카카오/네이버 개발자 센터에 등록한 Redirect URI와 백엔드의 콜백 URL이 정확히 일치해야 합니다.
   - **중요**: 레거시 코드의 Callback URL(`https://www.goldjclinic.com/ammember/login_session_naver.php`)을 새로운 구조(`https://api.goldjclinic.com/api/auth/naver/callback`)로 반드시 업데이트해야 합니다.

2. **도메인 설정**: 운영 환경에서는 실제 도메인으로 설정해야 합니다.
   - 운영 도메인: `goldjclinic.com`
   - API 도메인: `api.goldjclinic.com` (또는 `www.goldjclinic.com/api`)

3. **HTTPS**: 운영 환경에서는 반드시 HTTPS를 사용해야 합니다.

4. **이메일 동의**: 카카오는 이메일이 선택 동의이므로, 사용자가 이메일 제공을 거부할 수 있습니다. 이 경우 임시 이메일을 생성합니다.

5. **전화번호**: 네이버는 전화번호를 제공하지 않을 수 있습니다.

## 8. 문제 해결

### 카카오 로그인 오류
- Redirect URI가 정확히 일치하는지 확인
- 카카오 로그인이 활성화되어 있는지 확인
- REST API 키가 올바른지 확인

### 네이버 로그인 오류
- Callback URL이 정확히 일치하는지 확인
- Client ID와 Client Secret이 올바른지 확인
- 애플리케이션 상태가 '운영'인지 확인

### 데이터베이스 오류
- 마이그레이션이 정상적으로 실행되었는지 확인
- `provider`와 `providerId`의 유니크 제약 조건 확인

