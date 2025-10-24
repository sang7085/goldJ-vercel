## frontend 실행

<pre>
<code>cd frontend
npm install
npm run dev</code>
</pre>

<br>

## 브랜치 명명 규칙

- feat/기능명 (새로운 기능)
- fix/버그명 (버그 수정)
- refactor/개선명 (코드 리팩토링)
- docs/문서명 (문서 작성)
- style/스타일명 (코드 스타일)
- test/테스트명 (테스트 코드)
- chore/유지보수명 (빌드, 패키지 업데이트)

ex)
<code>feat/main-specialSection</code>
<code>feat/main-aboutPage</code>

<br>

## 커밋메세지 작성 규칙

- feat: 새로운 기능
- fix: 버그 수정
- docs: 문서 변경
- style: 코드 스타일 (포맷팅, 세미콜론 등)
- refactor: 코드 리팩토링
- perf: 성능 개선
- test: 테스트 추가
- chore: 빌드, 의존성 업데이트

ex)
<code>"feat: 메인p oo섹션 구현 완료"</code>
<code>"fix: 로그인모달 버그 수정"</code>

<br>

## PR 작성 방법 및 과정

1. 저장소 접속
2. "Pull requests" 탭 클릭
3. "New pull request" 버튼
4. base: main, compare: feature/user-authentication 선택
5. PR 제목과 설명 작성
6. "Create pull request" 클릭
7. PR 우측 "Reviewers" 섹션 클릭하여 리뷰어 선택
8. 리뷰어가 PR 확인 후 이슈 없을 시 승인 및 병합

#### PR 제목 작성

ex)
<code>[FEATURE] 커뮤니티 페이지 구현</code>
<code>[FIX] 로그인 페이지 버그 수정</code>
<code>[DOCS] API 문서 업데이트</code>

#### PR 내용 작성

작업한 내용 간단히만 작성 부탁드립니다 :)
