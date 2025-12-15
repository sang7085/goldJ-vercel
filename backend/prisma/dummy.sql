-- ==================================================================
-- 이벤트 게시판 더미 데이터
-- ==================================================================
INSERT INTO "Board" (
    "title", 
    "content", 
    "code", 
    "etc1", 
    "etc2", 
    "thumbnail", 
    "attachments", -- 여기가 Json 타입
    "isActive", 
    "createdAt", 
    "updatedAt"
) VALUES 
(
    '2025년 신년 맞이 대박 이벤트', 
    '<p>안녕하세요! 2025년 신년 이벤트입니다.</p><p>아래 이미지를 참고해주세요.</p><img src="https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/attachments/event_detail_01.jpg" /><p>많은 참여 부탁드립니다.</p>', 
    'EVENT', 
    '2025-01-01', 
    '2025-01-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 
    '["https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/attachments/file_01.pdf", "https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/attachments/file_02.pdf"]', -- JSON 배열 문자열
    1, NOW(), NOW()
),
(
    '겨울방학 특별 할인 행사', 
    '<p>겨울방학을 맞아 <strong>특별 할인</strong>을 진행합니다.</p>', 
    'EVENT', 
    '2025-01-05', 
    '2025-02-28', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_02.jpg', 
    '[]', -- 빈 JSON 배열
    1, NOW(), NOW()
),
-- 3.
(
    '신규 가입자 환영 이벤트', 
    '<p>지금 가입하면 쿠폰 증정!</p><img src="https://placehold.co/600x400" />', 
    'EVENT', 
    '2025-01-10', 
    '2025-12-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_03.jpg', 
    '["https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/attachments/file_01.pdf"]',
    1, NOW(), NOW()
),
-- 4.
(
    '발렌타인데이 초콜릿 만들기', 
    '<p>사랑을 전하세요.</p>', 
    'EVENT', 
    '2025-02-01', 
    '2025-02-14', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_04.jpg', 
    '[]', 
    1, NOW(), NOW()
),
-- 5.
(
    '봄맞이 벚꽃 축제 사전 예약', 
    '<p>벚꽃 구경 같이 가요.</p>', 
    'EVENT', 
    '2025-03-01', 
    '2025-04-10', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_05.jpg', 
    '[]', 
    1, NOW(), NOW()
),
-- 6.
(
    '여름 휴가비 지원 프로젝트', 
    '<p>여름 휴가비를 쏩니다!</p>', 
    'EVENT', 
    '2025-06-01', 
    '2025-08-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_06.jpg', 
    '["https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/attachments/file_01.docx"]', 
    1, NOW(), NOW()
),
-- 7.
(
    '가을 독서왕 선발대회', 
    '<p>책 읽기 좋은 계절입니다.</p>', 
    'EVENT', 
    '2025-09-01', 
    '2025-10-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_07.jpg', 
    '[]', 
    1, NOW(), NOW()
),
-- 8.
(
    '할로윈 코스튬 콘테스트', 
    '<p>가장 무서운 분장을 찾아라.</p><img src="https://placehold.co/400x400/orange/white" />', 
    'EVENT', 
    '2025-10-15', 
    '2025-10-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_08.jpg', 
    '[]', 
    1, NOW(), NOW()
),
-- 9.
(
    '블랙 프라이데이 세일', 
    '<p>일년 중 가장 큰 세일!</p>', 
    'EVENT', 
    '2025-11-01', 
    '2025-11-30', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_09.jpg', 
    '[]', 
    1, NOW(), NOW()
),
-- 10.
(
    '크리스마스 선물 증정', 
    '<p>산타가 되어드립니다.</p>', 
    'EVENT', 
    '2025-12-01', 
    '2025-12-25', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_10.jpg', 
    '[]', 
    1, NOW(), NOW()
),
-- 11 ~ 20 (반복 패턴)
(
    '매일매일 출석체크 이벤트', 
    '<p>출석만 해도 포인트가 쌓여요.</p>', 
    'EVENT', 
    '2025-01-01', 
    '2025-12-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_11.jpg', 
    '[]', 
    1, NOW(), NOW()
),
('친구 초대 이벤트', '<p>친구야 같이 하자!</p>', 'EVENT', '2025-02-01', '2025-12-31', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_12.jpg', '[]', 1, NOW(), NOW()),
('리뷰 작성 이벤트', '<p>리뷰 쓰고 선물 받자.</p>', 'EVENT', '2025-03-01', '2025-12-31', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_13.jpg', '[]', 1, NOW(), NOW()),
('VIP 회원 전용 혜택', '<p>VIP만을 위한 특별한 공간.</p>', 'EVENT', '2025-01-01', '2025-06-30', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_14.jpg', '[]', 1, NOW(), NOW()),
('깜짝 게릴라 이벤트', '<p>언제 뜰지 몰라요!</p>', 'EVENT', '2025-05-05', '2025-05-05', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_15.jpg', '[]', 1, NOW(), NOW()),
('주말 한정 특가', '<p>토요일, 일요일만 진행합니다.</p>', 'EVENT', '2025-06-01', '2025-06-02', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_16.jpg', '[]', 1, NOW(), NOW()),
('얼리버드 예매 할인', '<p>일찍 일어나는 새가 싸게 산다.</p>', 'EVENT', '2025-07-01', '2025-07-15', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_17.jpg', '[]', 1, NOW(), NOW()),
('모바일 앱 출시 기념', '<p>앱 다운로드 받고 혜택 받으세요.</p>', 'EVENT', '2025-08-01', '2025-09-30', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_18.jpg', '[]', 1, NOW(), NOW()),
('추석 맞이 송편 빚기', '<p>풍성한 한가위 되세요.</p>', 'EVENT', '2025-09-15', '2025-09-18', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_19.jpg', '[]', 1, NOW(), NOW()),
('연말 정산 가이드', '<p>13월의 월급을 위하여.</p>', 'EVENT', '2025-12-01', '2025-12-31', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_20.jpg', '[]', 1, NOW(), NOW());

-- ==================================================================
-- 소식/언론 게시판 더미
-- ==================================================================
INSERT INTO "Board" (
    "code", 
    "cate", 
    "title", 
    "content", 
    "writer", 
    "thumbnail", 
    "attachments", 
    "etc1", 
    "etc2", 
    "etc3", 
    "isActive", 
    "createdAt", 
    "updatedAt"
) VALUES 
-- 1. HINEWS
('NEWS', 'media', 'HiNews 보도: 최신 의료 기술 동향', '히트뉴스에 보도된 내용입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', CAST('[]' AS jsonb), 'hinews', 'https://google.com', NULL, 1, NOW(), NOW()),
-- 2. HEALTHCHOSUN
('NEWS', 'media', '헬스조선 기사: 안과 수술 후 관리법', '헬스조선에 실린 건강 칼럼입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_02.jpg', CAST('[]' AS jsonb), 'healthchosun', 'https://google.com', NULL, 1, NOW(), NOW()),
-- 3. HEALTHINNEWS
('NEWS', 'media', '헬스인뉴스: 안과 의사 인터뷰', '전문가의 안과 질환 관련 인터뷰 기사입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_03.jpg', CAST('[]' AS jsonb), 'healthinnews', NULL, NULL, 1, NOW(), NOW()),
-- 4. BIOTIMES
('NEWS', 'media', '바이오타임즈: 시력교정 신기술', '바이오타임즈에 실린 새로운 기술 관련 보도입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_04.jpg', CAST('[]' AS jsonb), 'biotimes', NULL, NULL, 1, NOW(), NOW()),
-- 5. MDTODAY
('NEWS', 'media', 'MD투데이: 병원 혁신 사례 소개', '의료 전문 매체 MD투데이에 실린 기사입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_05.jpg', CAST('[]' AS jsonb), 'mdtoday', NULL, NULL, 1, NOW(), NOW()),
-- 6. BLOG
('NEWS', 'media', '공식 블로그: 노안/백내장 자가진단', '병원 공식 블로그에 올라온 게시물입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', CAST('[]' AS jsonb), 'blog', NULL, NULL, 1, NOW(), NOW()),
-- 7. MKECONOMY
('NEWS', 'media', '매경이코노미: 의료 분야 투자 동향', '경제 매체에 보도된 의료 기술 투자 관련 기사입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_02.jpg', CAST('[]' AS jsonb), 'mkeconomy', NULL, NULL, 1, NOW(), NOW()),
-- 8. JHEALTHMEDIA
('NEWS', 'media', 'J헬스미디어: 여름철 눈 건강 유의점', 'J헬스미디어를 통해 배포된 건강 정보입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_03.jpg', CAST('[]' AS jsonb), 'jhealthmedia', NULL, NULL, 1, NOW(), NOW()),
-- 9. THEBIGDATA
('NEWS', 'media', '더 빅데이터: 고객 데이터 활용 사례', '빅데이터 분석 관련 매체에 소개된 내용입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_04.jpg', CAST('[]' AS jsonb), 'thebigdata', NULL, NULL, 1, NOW(), NOW()),
-- 10. MDJOURNAL
('NEWS', 'media', 'MD저널: 안과 진료의 미래', 'MD저널에 실린 미래 의료 기술에 대한 전망입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_05.jpg', CAST('[]' AS jsonb), 'mdjournal', NULL, NULL, 1, NOW(), NOW()),
-- 11. SEGYEBIZ
('NEWS', 'media', '세계비즈: 안과 안전 기준 강화', '병원 안전 기준 강화에 대한 기사입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', CAST('[]' AS jsonb), 'segyebiz', NULL, NULL, 1, NOW(), NOW()),
-- 12. SIMINILBO
('NEWS', 'media', '시민일보: 지역 의료 서비스 확대', '지역 시민일보에 보도된 내용입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_02.jpg', CAST('[]' AS jsonb), 'siminilbo', NULL, NULL, 1, NOW(), NOW()),
-- 13. CHOSUN
('NEWS', 'media', '조선일보: 안구 건조증 관리법', '조선일보에 실린 건강 칼럼입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_03.jpg', CAST('[]' AS jsonb), 'chosun', NULL, NULL, 1, NOW(), NOW()),
-- 14. HANKYUNG
('NEWS', 'media', '한국경제: 시력 교정술 비용 분석', '한국경제에 보도된 시력교정술 관련 분석 기사입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_04.jpg', CAST('[]' AS jsonb), 'hankyung', NULL, NULL, 1, NOW(), NOW());

-- ==================================================================
-- 유튜브브 게시판 더미 데이터
-- ==================================================================
INSERT INTO "Board" (
    "code", 
    "cate", 
    "title", 
    "content", 
    "writer", 
    "thumbnail", 
    "attachments", 
    "etc1", 
    "etc2", 
    "isActive", 
    "createdAt", 
    "updatedAt"
) VALUES 
-- 1. CATARACT
('YOUTUBE', 'cataract', '노안 백내장 수술, 궁금한 점 TOP 5', '노안과 백내장 수술에 대한 모든 것. 놓치지 마세요!', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#노안수술#백내장#유튜브', 1, NOW(), NOW()),
-- 2. DRY
('YOUTUBE', 'dry', '안구건조증, 눈물약 말고 이것 해보세요!', '건조증 완화에 좋은 습관과 관리법입니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#안구건조증#눈물#관리법', 1, NOW(), NOW()),
-- 3. VISION
('YOUTUBE', 'vision', '라식/라섹 말고 스마일라식은 무엇이 다를까?', '최신 시력교정술의 장단점을 비교 분석합니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#스마일라식#시력교정#수술', 1, NOW(), NOW()),
-- 4. GLAUCOMA
('YOUTUBE', 'glaucoma', '침묵의 시력 도둑, 녹내장 초기 증상', '정기 검진이 필요한 이유와 증상을 알아봅니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#녹내장#망막#정기검진', 1, NOW(), NOW()),
-- 5. TALKTALK
('YOUTUBE', 'talktalk', '환자가 직접 말하는 병원 선택 기준', '첫눈애 톡톡, 솔직한 인터뷰 영상', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#첫눈애톡톡#솔직후기#병원', 1, NOW(), NOW()),
-- 6. CATARACT
('YOUTUBE', 'cataract', '백내장 수술 후 주의사항 및 회복 기간', '수술 후 관리가 성공을 좌우합니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#백내장관리#수술후#회복', 1, NOW(), NOW()),
-- 7. DRY
('YOUTUBE', 'dry', '건조증 심할 때 절대 하면 안되는 3가지 행동', '안과 전문의가 경고합니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#안과전문의#건조증주의#나쁜습관', 1, NOW(), NOW()),
-- 8. VISION
('YOUTUBE', 'vision', '시력교정, 검사 전 이것만은 꼭 알아두세요', '검사 준비부터 상담까지 완벽 가이드', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#시력검사#완벽가이드', 1, NOW(), NOW()),
-- 9. GLAUCOMA
('YOUTUBE', 'glaucoma', '빛 번짐과 시야 흐림, 원인이 녹내장일까?', '흔한 증상에 대한 오해와 진실', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#빛번짐#녹내장오해#시야', 1, NOW(), NOW()),
-- 10. TALKTALK
('YOUTUBE', 'talktalk', '직장인이 들려주는 수술 결정 과정', '바쁜 직장인 시력교정 후기', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#직장인후기#수술고민', 1, NOW(), NOW()),
-- 11. CATARACT
('YOUTUBE', 'cataract', '최신 다초점 렌즈의 장단점 A to Z', '내 눈에 맞는 렌즈는 무엇일까요?', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#다초점렌즈#최신기술', 1, NOW(), NOW()),
-- 12. DRY
('YOUTUBE', 'dry', '집에서 쉽게 하는 눈 마사지 방법', '피로 회복과 건조증에 효과적!', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#눈마사지#피로회복', 1, NOW(), NOW()),
-- 13. VISION
('YOUTUBE', 'vision', '각막 두께가 얇다면 꼭 봐야 할 영상', '안전한 교정술 선택을 위한 정보', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#각막두께#안전수술', 1, NOW(), NOW()),
-- 14. GLAUCOMA
('YOUTUBE', 'glaucoma', '안압 높으면 무조건 녹내장일까? Q&A', '안압에 대한 궁금증을 풀어드립니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#안압#녹내장Q&A', 1, NOW(), NOW()),
-- 15. TALKTALK
('YOUTUBE', 'talktalk', '수술을 결심하게 된 결정적인 이유', '망설이는 분들을 위한 이야기', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#결심#이야기', 1, NOW(), NOW()),
-- 16. CATARACT
('YOUTUBE', 'cataract', '40대부터 겪는 노안의 변화와 대처법', '노안을 늦추는 생활 습관', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#40대노안#대처법', 1, NOW(), NOW()),
-- 17. DRY
('YOUTUBE', 'dry', '겨울철 건조함, 가습기만으로는 부족해요!', '실내 습도 관리 팁', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#가습기#실내습도', 1, NOW(), NOW()),
-- 18. VISION
('YOUTUBE', 'vision', '시력교정 후 안구 건조증, 얼마나 심할까?', '수술 후 발생 가능한 부작용 안내', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#수술부작용#건조증', 1, NOW(), NOW()),
-- 19. GLAUCOMA
('YOUTUBE', 'glaucoma', '혹시 나도 모르는 사이에 망막에 문제가?', '망막 질환자가 꼭 알아야 할 것', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#망막질환#주의사항', 1, NOW(), NOW()),
-- 20. TALKTALK
('YOUTUBE', 'talktalk', '병원 선택 시 절대 놓치지 말아야 할 체크리스트', '후회 없는 병원 선택을 위한 조언', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#병원체크리스트#조언', 1, NOW(), NOW());

-- ==================================================================
-- 리뷰 게시판 더미 데이터
-- ==================================================================
INSERT INTO "Board" (
    "code", 
    "cate", 
    "title", 
    "content", 
    "writer", 
    "thumbnail", 
    "attachments", 
    "etc1", 
    "etc2", 
    "etc3", 
    "isActive", 
    "createdAt", 
    "updatedAt"
) VALUES 
-- 1. [cataract] thumb_01.jpg
('REVIEW', 'cataract', '백내장 수술 후 시야가 너무 깨끗해졌어요!', '수술 전 뿌옇던 시야가 사라지고 선명하게 보여서 삶의 질이 달라졌습니다. 원장님께 정말 감사합니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', CAST('[]' AS jsonb), '김민지', '60', NULL, 1, NOW(), NOW()),
-- 2. [vision] thumb_02.jpg
('REVIEW', 'vision', '라섹 후 아침이 달라졌어요!', '안경 없이 아침에 눈을 뜨는 행복! 수술 결정을 후회하지 않습니다. 통증 관리도 잘 해주셨어요.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_02.jpg', CAST('[]' AS jsonb), '홍길동', '27', NULL, 1, NOW(), NOW()),
-- 3. [cataract] thumb_03.jpg
('REVIEW', 'cataract', '노안과 백내장 동시 해결 후기', '노안 때문에 돋보기가 필수였는데, 수술 후 돋보기 없이 생활합니다. 회복도 빨랐어요.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_03.jpg', CAST('[]' AS jsonb), '박철수', '55', NULL, 1, NOW(), NOW()),
-- 4. [vision] thumb_04.jpg
('REVIEW', 'vision', '스마일 라식 후기: 빠른 회복 만족', '회복이 빠르다고 해서 선택했는데 정말 다음날부터 일상생활이 가능했습니다. 만족도 100%입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_04.jpg', CAST('[]' AS jsonb), '김태민', '31', NULL, 1, NOW(), NOW()),
-- 5. [cataract] thumb_05.jpg
('REVIEW', 'cataract', '안심하고 받은 백내장 수술', '수술 과정에 대한 걱정이 많았는데, 상세한 설명 덕분에 안심하고 받을 수 있었습니다. 결과도 만족스럽습니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_05.jpg', CAST('[]' AS jsonb), '이영희', '71', NULL, 1, NOW(), NOW()),
-- 6. [vision] thumb_06.jpg
('REVIEW', 'vision', '렌즈 착용에서 해방된 후기', '오랜 렌즈 착용으로 눈이 건조했는데, 교정술 덕분에 렌즈에서 완전히 해방되었습니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_06.jpg', CAST('[]' AS jsonb), '이하나', '24', NULL, 1, NOW(), NOW()),
-- 7. [cataract] thumb_01.jpg (순환 시작)
('REVIEW', 'cataract', '부모님 백내장 수술 후기', '어머니께서 수술 후 너무 만족해하셔서 자식으로서 기쁩니다. 의료진분들께 감사드립니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', CAST('[]' AS jsonb), '최재현', '45', NULL, 1, NOW(), NOW()),
-- 8. [vision] thumb_02.jpg
('REVIEW', 'vision', '섬세한 검사 후 결정했어요', '수술 전 검사가 매우 꼼꼼해서 신뢰가 갔습니다. 제가 가진 눈 조건에 맞는 최적의 방법을 추천받았습니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_02.jpg', CAST('[]' AS jsonb), '강현우', '35', NULL, 1, NOW(), NOW()),
-- 9. [cataract] thumb_03.jpg
('REVIEW', 'cataract', '수술 후 눈부심과 회복 과정 후기', '초반에 약간의 눈부심이 있었지만, 시간이 지나면서 점차 괜찮아졌습니다. 지금은 완벽합니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_03.jpg', CAST('[]' AS jsonb), '정은주', '63', NULL, 1, NOW(), NOW()),
-- 10. [vision] thumb_04.jpg
('REVIEW', 'vision', '고도근시 시력교정 성공 후기', '고도근시라 걱정했는데, 성공적으로 시력이 교정되었습니다. 더 넓은 세상이 보이는 것 같습니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_04.jpg', CAST('[]' AS jsonb), '서지연', '20', NULL, 1, NOW(), NOW());

-- ==================================================================
-- 팝업 게시판 더미 데이터
-- ==================================================================
INSERT INTO "Popup" (
    "title", 
    "content", 
    "url", 
    "width", 
    "height", 
    "top", 
    "left", 
    "imgPc", 
    "imgMo", 
    "startDate", 
    "endDate", 
    "sort", 
    "isActive", 
    "deletedAt", 
    "createdAt", 
    "updatedAt"
) VALUES 
('필독! 2026년 진료 시간 변경 안내', '2026년 1월부터 진료 시간이 변경됩니다. 자세한 내용을 확인해주세요.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-11-20T00:00:00Z', '2026-01-31T23:59:59Z', 10, 1, NULL, NOW(), NOW()),
('첫눈처럼 맑은 눈, 시력교정 특별 이벤트', '선착순 100명 대상 교정술 할인 이벤트 진행 중!', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-10-01T00:00:00Z', '2025-12-15T23:59:59Z', 20, 1, NULL, NOW(), NOW()),
('2026년 2월 설날 연휴 휴진 안내', '연휴 기간 중 휴진 일정을 미리 확인하시고 예약에 차질 없으시길 바랍니다.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2026-01-01T00:00:00Z', '2026-01-30T23:59:59Z', 30, 1, NULL, NOW(), NOW()),
('여름맞이 최대 50% 할인 이벤트 (종료)', '지난 여름 할인 이벤트는 종료되었습니다. 감사합니다.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2024-06-01T00:00:00Z', '2024-08-31T23:59:59Z', 40, 0, NULL, NOW(), NOW()),
('온라인 상담 신청하시면 1:1 맞춤 상담!', '간편한 온라인 상담을 통해 고객님의 궁금증을 해결하세요.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-11-01T00:00:00Z', '2026-11-01T23:59:59Z', 50, 1, NULL, NOW(), NOW()),
('[비활성화] 테스트용 신규 디자인 팝업', '새로운 팝업 디자인 테스트용입니다.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-11-20T00:00:00Z', '2025-12-20T23:59:59Z', 60, 0, NULL, NOW(), NOW()),
('크리스마스 진료 일정 확인하세요', '12월 25일 휴진 안내입니다.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-12-10T00:00:00Z', '2025-12-31T23:59:59Z', 5, 1, NULL, NOW(), NOW()),
('SNS 채널 팔로우하고 혜택 받기', '인스타그램/유튜브 링크 홍보', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-01-01T00:00:00Z', '2026-01-01T23:59:59Z', 70, 1, NULL, NOW(), NOW()),
('긴급 시스템 점검 완료 안내 (삭제됨)', '지난주 서버 점검 완료 기록입니다.', 'https://www.google.com', NULL, NULL, NULL, NULL, NULL, NULL, '2025-01-01T00:00:00Z', '2025-01-02T23:59:59Z', 80, 1, '2025-11-20T00:00:00Z', NOW(), NOW()),
('✨ 오늘 단 하루! 추가 할인 쿠폰 증정', '페이지 진입 시 쿠폰을 놓치지 마세요.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-11-24T00:00:00Z', '2025-11-24T23:59:59Z', 1, 1, NULL, NOW(), NOW());

UPDATE "Board" SET writer = '관리자' WHERE writer IS NULL;

-- ==================================================================
-- 1. 이벤트 게시판 더미 데이터
-- ==================================================================
INSERT INTO "Board" (
    "title", 
    "content", 
    "code", 
    "etc1", 
    "etc2", 
    "thumbnail", 
    "attachments", 
    "isActive", 
    "createdAt", 
    "updatedAt"
) VALUES 
(
    '2025년 신년 맞이 대박 이벤트', 
    '<p>안녕하세요! 2025년 신년 이벤트입니다.</p><p>아래 이미지를 참고해주세요.</p><img src="https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/attachments/event_detail_01.jpg" /><p>많은 참여 부탁드립니다.</p>', 
    'EVENT', 
    '2025-01-01', 
    '2025-01-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 
    CAST('["https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/attachments/file_01.pdf", "https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/attachments/file_02.pdf"]' AS jsonb), 
    1, NOW(), NOW()
),
(
    '겨울방학 특별 할인 행사', 
    '<p>겨울방학을 맞아 <strong>특별 할인</strong>을 진행합니다.</p>', 
    'EVENT', 
    '2025-01-05', 
    '2025-02-28', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_02.jpg', 
    CAST('[]' AS jsonb), 
    1, NOW(), NOW()
),
(
    '신규 가입자 환영 이벤트', 
    '<p>지금 가입하면 쿠폰 증정!</p><img src="https://placehold.co/600x400" />', 
    'EVENT', 
    '2025-01-10', 
    '2025-12-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_03.jpg', 
    CAST('["https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/attachments/file_01.pdf"]' AS jsonb),
    1, NOW(), NOW()
),
(
    '발렌타인데이 초콜릿 만들기', 
    '<p>사랑을 전하세요.</p>', 
    'EVENT', 
    '2025-02-01', 
    '2025-02-14', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_04.jpg', 
    CAST('[]' AS jsonb), 
    1, NOW(), NOW()
),
(
    '봄맞이 벚꽃 축제 사전 예약', 
    '<p>벚꽃 구경 같이 가요.</p>', 
    'EVENT', 
    '2025-03-01', 
    '2025-04-10', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_05.jpg', 
    CAST('[]' AS jsonb), 
    1, NOW(), NOW()
),
(
    '여름 휴가비 지원 프로젝트', 
    '<p>여름 휴가비를 쏩니다!</p>', 
    'EVENT', 
    '2025-06-01', 
    '2025-08-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_06.jpg', 
    CAST('["https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/attachments/file_01.docx"]' AS jsonb), 
    1, NOW(), NOW()
),
(
    '가을 독서왕 선발대회', 
    '<p>책 읽기 좋은 계절입니다.</p>', 
    'EVENT', 
    '2025-09-01', 
    '2025-10-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_07.jpg', 
    CAST('[]' AS jsonb), 
    1, NOW(), NOW()
),
(
    '할로윈 코스튬 콘테스트', 
    '<p>가장 무서운 분장을 찾아라.</p><img src="https://placehold.co/400x400/orange/white" />', 
    'EVENT', 
    '2025-10-15', 
    '2025-10-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_08.jpg', 
    CAST('[]' AS jsonb), 
    1, NOW(), NOW()
),
(
    '블랙 프라이데이 세일', 
    '<p>일년 중 가장 큰 세일!</p>', 
    'EVENT', 
    '2025-11-01', 
    '2025-11-30', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_09.jpg', 
    CAST('[]' AS jsonb), 
    1, NOW(), NOW()
),
(
    '크리스마스 선물 증정', 
    '<p>산타가 되어드립니다.</p>', 
    'EVENT', 
    '2025-12-01', 
    '2025-12-25', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_10.jpg', 
    CAST('[]' AS jsonb), 
    1, NOW(), NOW()
),
(
    '매일매일 출석체크 이벤트', 
    '<p>출석만 해도 포인트가 쌓여요.</p>', 
    'EVENT', 
    '2025-01-01', 
    '2025-12-31', 
    'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_11.jpg', 
    CAST('[]' AS jsonb), 
    1, NOW(), NOW()
),
('친구 초대 이벤트', '<p>친구야 같이 하자!</p>', 'EVENT', '2025-02-01', '2025-12-31', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_12.jpg', CAST('[]' AS jsonb), 1, NOW(), NOW()),
('리뷰 작성 이벤트', '<p>리뷰 쓰고 선물 받자.</p>', 'EVENT', '2025-03-01', '2025-12-31', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_13.jpg', CAST('[]' AS jsonb), 1, NOW(), NOW()),
('VIP 회원 전용 혜택', '<p>VIP만을 위한 특별한 공간.</p>', 'EVENT', '2025-01-01', '2025-06-30', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_14.jpg', CAST('[]' AS jsonb), 1, NOW(), NOW()),
('깜짝 게릴라 이벤트', '<p>언제 뜰지 몰라요!</p>', 'EVENT', '2025-05-05', '2025-05-05', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_15.jpg', CAST('[]' AS jsonb), 1, NOW(), NOW()),
('주말 한정 특가', '<p>토요일, 일요일만 진행합니다.</p>', 'EVENT', '2025-06-01', '2025-06-02', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_16.jpg', CAST('[]' AS jsonb), 1, NOW(), NOW()),
('얼리버드 예매 할인', '<p>일찍 일어나는 새가 싸게 산다.</p>', 'EVENT', '2025-07-01', '2025-07-15', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_17.jpg', CAST('[]' AS jsonb), 1, NOW(), NOW()),
('모바일 앱 출시 기념', '<p>앱 다운로드 받고 혜택 받으세요.</p>', 'EVENT', '2025-08-01', '2025-09-30', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_18.jpg', CAST('[]' AS jsonb), 1, NOW(), NOW()),
('추석 맞이 송편 빚기', '<p>풍성한 한가위 되세요.</p>', 'EVENT', '2025-09-15', '2025-09-18', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_19.jpg', CAST('[]' AS jsonb), 1, NOW(), NOW()),
('연말 정산 가이드', '<p>13월의 월급을 위하여.</p>', 'EVENT', '2025-12-01', '2025-12-31', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_20.jpg', CAST('[]' AS jsonb), 1, NOW(), NOW());

-- ==================================================================
-- 2. 소식/언론 게시판 더미
-- ==================================================================
INSERT INTO "Board" (
    "code", 
    "cate", 
    "title", 
    "content", 
    "writer", 
    "thumbnail", 
    "attachments", 
    "etc1", 
    "etc2", 
    "etc3", 
    "isActive", 
    "createdAt", 
    "updatedAt"
) VALUES 
('NEWS', 'news', '첫눈애, 2025년 혁신 의료기술 대상 수상', '저희 병원이 혁신적인 의료기술 부문에서 대상을 수상했습니다. 앞으로도 고객 만족을 위해 노력하겠습니다.', '관리자', '', CAST('[]' AS jsonb), NULL, NULL, NULL, 1, NOW(), NOW()),
('NEWS', 'news', '새로운 의료진 합류 소식 및 인사말', '안과 분야의 권위 있는 원장님이 새로 합류하여 진료를 시작합니다.', '관리자', '', CAST('[]' AS jsonb), NULL, NULL, NULL, 1, NOW(), NOW()),
('NEWS', 'news', '겨울철 안구 관리, 이렇게 하세요!', '건조하고 추운 날씨에 눈을 건강하게 지키는 방법을 안내합니다.', '관리자', '', CAST('[]' AS jsonb), NULL, NULL, NULL, 1, NOW(), NOW()),
('NEWS', 'news', '시스템 업데이트 및 서비스 일시 중단 안내', '더 나은 서비스를 위해 시스템 점검이 있을 예정입니다. 이용에 참고 바랍니다.', '관리자', '', CAST('[]' AS jsonb), NULL, NULL, NULL, 1, NOW(), NOW()),
('NEWS', 'news', '최신 시력교정 장비 도입 완료', '보다 정확하고 안전한 시술을 위해 최신 장비를 도입했습니다.', '관리자', '', CAST('[]' AS jsonb), NULL, NULL, NULL, 1, NOW(), NOW()),

('NEWS', 'media', 'OO일보: 노안 수술의 새로운 트렌드 보도', '최신 노안 교정술에 대한 심층 기사가 보도되었습니다. (자세한 내용은 링크 참조)', '관리자', '', CAST('[]' AS jsonb), 'healthchosun', NULL, NULL, 1, NOW(), NOW()),
('NEWS', 'media', '메디컬 투데이: 안구건조증, 방치하면 안 되는 이유', '안구 건강에 대한 전문가의 조언입니다.', '관리자', '', CAST('[]' AS jsonb), 'mdtoday', NULL, NULL, 1, NOW(), NOW()),
('NEWS', 'media', '바이오 타임즈: 시력교정, 안전성이 최우선', '시력교정술 선택 시 고려해야 할 점에 대한 기사입니다.', '관리자', '', CAST('[]' AS jsonb), 'biotimes', NULL, NULL, 1, NOW(), NOW()),
('NEWS', 'media', '세계비즈: 병원, AI 도입으로 진료 혁신', 'AI를 활용한 안과 진료 혁신 사례에 대한 보도입니다.', '관리자', '', CAST('[]' AS jsonb), 'segyebiz', NULL, NULL, 1, NOW(), NOW()),
('NEWS', 'media', '한경닷컴: 4차 산업과 의료의 만남', '첨단 기술을 접목한 의료 시스템에 대한 소개입니다.', '관리자', '', CAST('[]' AS jsonb), 'chosun', NULL, NULL, 1, NOW(), NOW());

-- ==================================================================
-- 3. 유튜브 게시판 더미 데이터 (20개)
-- ==================================================================
INSERT INTO "Board" (
    "code", 
    "cate", 
    "title", 
    "content", 
    "writer", 
    "thumbnail", 
    "attachments", 
    "etc1", 
    "etc2", 
    "isActive", 
    "createdAt", 
    "updatedAt"
) VALUES 
('YOUTUBE', 'cataract', '노안 백내장 수술, 궁금한 점 TOP 5', '노안과 백내장 수술에 대한 모든 것. 놓치지 마세요!', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#노안수술#백내장#유튜브', 1, NOW(), NOW()),
('YOUTUBE', 'dry', '안구건조증, 눈물약 말고 이것 해보세요!', '건조증 완화에 좋은 습관과 관리법입니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#안구건조증#눈물#관리법', 1, NOW(), NOW()),
('YOUTUBE', 'vision', '라식/라섹 말고 스마일라식은 무엇이 다를까?', '최신 시력교정술의 장단점을 비교 분석합니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#스마일라식#시력교정#수술', 1, NOW(), NOW()),
('YOUTUBE', 'glaucoma', '침묵의 시력 도둑, 녹내장 초기 증상', '정기 검진이 필요한 이유와 증상을 알아봅니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#녹내장#망막#정기검진', 1, NOW(), NOW()),
('YOUTUBE', 'talktalk', '환자가 직접 말하는 병원 선택 기준', '첫눈애 톡톡, 솔직한 인터뷰 영상', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#첫눈애톡톡#솔직후기#병원', 1, NOW(), NOW()),
('YOUTUBE', 'cataract', '백내장 수술 후 주의사항 및 회복 기간', '수술 후 관리가 성공을 좌우합니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#백내장관리#수술후#회복', 1, NOW(), NOW()),
('YOUTUBE', 'dry', '건조증 심할 때 절대 하면 안되는 3가지 행동', '안과 전문의가 경고합니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#안과전문의#건조증주의#나쁜습관', 1, NOW(), NOW()),
('YOUTUBE', 'vision', '시력교정, 검사 전 이것만은 꼭 알아두세요', '검사 준비부터 상담까지 완벽 가이드', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#시력검사#완벽가이드', 1, NOW(), NOW()),
('YOUTUBE', 'glaucoma', '빛 번짐과 시야 흐림, 원인이 녹내장일까?', '흔한 증상에 대한 오해와 진실', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#빛번짐#녹내장오해#시야', 1, NOW(), NOW()),
('YOUTUBE', 'talktalk', '직장인이 들려주는 수술 결정 과정', '바쁜 직장인 시력교정 후기', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#직장인후기#수술고민', 1, NOW(), NOW()),
('YOUTUBE', 'cataract', '최신 다초점 렌즈의 장단점 A to Z', '내 눈에 맞는 렌즈는 무엇일까요?', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#다초점렌즈#최신기술', 1, NOW(), NOW()),
('YOUTUBE', 'dry', '집에서 쉽게 하는 눈 마사지 방법', '피로 회복과 건조증에 효과적!', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#눈마사지#피로회복', 1, NOW(), NOW()),
('YOUTUBE', 'vision', '각막 두께가 얇다면 꼭 봐야 할 영상', '안전한 교정술 선택을 위한 정보', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#각막두께#안전수술', 1, NOW(), NOW()),
('YOUTUBE', 'glaucoma', '안압 높으면 무조건 녹내장일까? Q&A', '안압에 대한 궁금증을 풀어드립니다.', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#안압#녹내장Q&A', 1, NOW(), NOW()),
('YOUTUBE', 'talktalk', '수술을 결심하게 된 결정적인 이유', '망설이는 분들을 위한 이야기', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#결심#이야기', 1, NOW(), NOW()),
('YOUTUBE', 'cataract', '40대부터 겪는 노안의 변화와 대처법', '노안을 늦추는 생활 습관', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#40대노안#대처법', 1, NOW(), NOW()),
('YOUTUBE', 'dry', '겨울철 건조함, 가습기만으로는 부족해요!', '실내 습도 관리 팁', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#가습기#실내습도', 1, NOW(), NOW()),
('YOUTUBE', 'vision', '시력교정 후 안구 건조증, 얼마나 심할까?', '수술 후 발생 가능한 부작용 안내', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#수술부작용#건조증', 1, NOW(), NOW()),
('YOUTUBE', 'glaucoma', '혹시 나도 모르는 사이에 망막에 문제가?', '망막 질환자가 꼭 알아야 할 것', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#망막질환#주의사항', 1, NOW(), NOW()),
('YOUTUBE', 'talktalk', '병원 선택 시 절대 놓치지 말아야 할 체크리스트', '후회 없는 병원 선택을 위한 조언', '관리자', '', CAST('[]' AS jsonb), 'pzt6SmvGpXk', '#병원체크리스트#조언', 1, NOW(), NOW());

-- ==================================================================
-- 4. 리뷰 게시판 더미 데이터
-- ==================================================================
INSERT INTO "Board" (
    "code", 
    "cate", 
    "title", 
    "content", 
    "writer", 
    "thumbnail", 
    "attachments", 
    "etc1", 
    "etc2", 
    "etc3", 
    "isActive", 
    "createdAt", 
    "updatedAt"
) VALUES 
('REVIEW', 'cataract', '백내장 수술 후 시야가 너무 깨끗해졌어요!', '수술 전 뿌옇던 시야가 사라지고 선명하게 보여서 삶의 질이 달라졌습니다. 원장님께 정말 감사합니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', CAST('[]' AS jsonb), '김민지', '60', NULL, 1, NOW(), NOW()),
('REVIEW', 'vision', '라섹 후 아침이 달라졌어요!', '안경 없이 아침에 눈을 뜨는 행복! 수술 결정을 후회하지 않습니다. 통증 관리도 잘 해주셨어요.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_02.jpg', CAST('[]' AS jsonb), '홍길동', '27', NULL, 1, NOW(), NOW()),
('REVIEW', 'cataract', '노안과 백내장 동시 해결 후기', '노안 때문에 돋보기가 필수였는데, 수술 후 돋보기 없이 생활합니다. 회복도 빨랐어요.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_03.jpg', CAST('[]' AS jsonb), '박철수', '55', NULL, 1, NOW(), NOW()),
('REVIEW', 'vision', '스마일 라식 후기: 빠른 회복 만족', '회복이 빠르다고 해서 선택했는데 정말 다음날부터 일상생활이 가능했습니다. 만족도 100%입니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_04.jpg', CAST('[]' AS jsonb), '김태민', '31', NULL, 1, NOW(), NOW()),
('REVIEW', 'cataract', '안심하고 받은 백내장 수술', '수술 과정에 대한 걱정이 많았는데, 상세한 설명 덕분에 안심하고 받을 수 있었습니다. 결과도 만족스럽습니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_05.jpg', CAST('[]' AS jsonb), '이영희', '71', NULL, 1, NOW(), NOW()),
('REVIEW', 'vision', '렌즈 착용에서 해방된 후기', '오랜 렌즈 착용으로 눈이 건조했는데, 교정술 덕분에 렌즈에서 완전히 해방되었습니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_06.jpg', CAST('[]' AS jsonb), '이하나', '24', NULL, 1, NOW(), NOW()),
('REVIEW', 'cataract', '부모님 백내장 수술 후기', '어머니께서 수술 후 너무 만족해하셔서 자식으로서 기쁩니다. 의료진분들께 감사드립니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', CAST('[]' AS jsonb), '최재현', '45', NULL, 1, NOW(), NOW()),
('REVIEW', 'vision', '섬세한 검사 후 결정했어요', '수술 전 검사가 매우 꼼꼼해서 신뢰가 갔습니다. 제가 가진 눈 조건에 맞는 최적의 방법을 추천받았습니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_02.jpg', CAST('[]' AS jsonb), '강현우', '35', NULL, 1, NOW(), NOW()),
('REVIEW', 'cataract', '수술 후 눈부심과 회복 과정 후기', '초반에 약간의 눈부심이 있었지만, 시간이 지나면서 점차 괜찮아졌습니다. 지금은 완벽합니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_03.jpg', CAST('[]' AS jsonb), '정은주', '63', NULL, 1, NOW(), NOW()),
('REVIEW', 'vision', '고도근시 시력교정 성공 후기', '고도근시라 걱정했는데, 성공적으로 시력이 교정되었습니다. 더 넓은 세상이 보이는 것 같습니다.', '관리자', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_04.jpg', CAST('[]' AS jsonb), '서지연', '20', NULL, 1, NOW(), NOW());

-- ==================================================================
-- 5. 팝업 게시판 더미 데이터
-- ==================================================================
INSERT INTO "Popup" (
    "title", 
    "content", 
    "url", 
    "width", 
    "height", 
    "top", 
    "left", 
    "imgPc", 
    "imgMo", 
    "startDate", 
    "endDate", 
    "sort", 
    "isActive", 
    "deletedAt", 
    "createdAt", 
    "updatedAt"
) VALUES 
('필독! 2026년 진료 시간 변경 안내', '2026년 1월부터 진료 시간이 변경됩니다. 자세한 내용을 확인해주세요.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-11-20T00:00:00Z', '2026-01-31T23:59:59Z', 10, 1, NULL, NOW(), NOW()),
('첫눈처럼 맑은 눈, 시력교정 특별 이벤트', '선착순 100명 대상 교정술 할인 이벤트 진행 중!', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-10-01T00:00:00Z', '2025-12-15T23:59:59Z', 20, 1, NULL, NOW(), NOW()),
('2026년 2월 설날 연휴 휴진 안내', '연휴 기간 중 휴진 일정을 미리 확인하시고 예약에 차질 없으시길 바랍니다.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2026-01-01T00:00:00Z', '2026-01-30T23:59:59Z', 30, 1, NULL, NOW(), NOW()),
('여름맞이 최대 50% 할인 이벤트 (종료)', '지난 여름 할인 이벤트는 종료되었습니다. 감사합니다.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2024-06-01T00:00:00Z', '2024-08-31T23:59:59Z', 40, 0, NULL, NOW(), NOW()),
('온라인 상담 신청하시면 1:1 맞춤 상담!', '간편한 온라인 상담을 통해 고객님의 궁금증을 해결하세요.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-11-01T00:00:00Z', '2026-11-01T23:59:59Z', 50, 1, NULL, NOW(), NOW()),
('[비활성화] 테스트용 신규 디자인 팝업', '새로운 팝업 디자인 테스트용입니다.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-11-20T00:00:00Z', '2025-12-20T23:59:59Z', 60, 0, NULL, NOW(), NOW()),
('크리스마스 진료 일정 확인하세요', '12월 25일 휴진 안내입니다.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-12-10T00:00:00Z', '2025-12-31T23:59:59Z', 5, 1, NULL, NOW(), NOW()),
('SNS 채널 팔로우하고 혜택 받기', '인스타그램/유튜브 링크 홍보', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-01-01T00:00:00Z', '2026-01-01T23:59:59Z', 70, 1, NULL, NOW(), NOW()),
('긴급 시스템 점검 완료 안내 (삭제됨)', '지난주 서버 점검 완료 기록입니다.', 'https://www.google.com', NULL, NULL, NULL, NULL, NULL, NULL, '2025-01-01T00:00:00Z', '2025-01-02T23:59:59Z', 80, 1, '2025-11-20T00:00:00Z', NOW(), NOW()),
('✨ 오늘 단 하루! 추가 할인 쿠폰 증정', '페이지 진입 시 쿠폰을 놓치지 마세요.', 'https://www.google.com', NULL, NULL, NULL, NULL, 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', 'https://firsteye-s3-bucket-251113114922.s3.ap-northeast-2.amazonaws.com/thumbnails/thumb_01.jpg', '2025-11-24T00:00:00Z', '2025-11-24T23:59:59Z', 1, 1, NULL, NOW(), NOW());

UPDATE "Board" SET writer = '관리자' WHERE writer IS NULL;

-- Views 더미데이터 100개
INSERT INTO "Views" (
  "ip",
  "referrer",
  "homepage",
  "device",
  "browser",
  "os",
  "date",
  "time",
  "stayTime",
  "uniqueId"
)
SELECT
  format('192.168.0.%s', (g % 200) + 1) AS "ip",
  (ARRAY[
    'https://google.com',
    'https://naver.com',
    'https://daum.net',
    'https://facebook.com'
  ])[1 + (g % 4)] AS "referrer",
  (ARRAY[
    '/',
    '/about',
    '/reserve',
    '/cataract',
    '/smile',
    '/contact'
  ])[1 + (g % 6)] AS "homepage",
  (ARRAY['desktop', 'mobile', 'tablet'])[1 + (g % 3)] AS "device",
  (ARRAY['Chrome', 'Safari', 'Edge', 'Firefox'])[1 + (g % 4)] AS "browser",
  (ARRAY['Windows', 'macOS', 'iOS', 'Android'])[1 + (g % 4)] AS "os",
  (now()::date - (g % 30))::timestamp AS "date",                  -- 최근 30일
  (now()::date + make_interval(hours => (g % 24))) AS "time",     -- 0~23시
  concat((10 + (g % 120)), 's') AS "stayTime",                    -- 10~129초
  concat('view-uid-', g) AS "uniqueId"
FROM generate_series(1, 100) AS g;

-- Visit 더미데이터 100개
INSERT INTO "Visit" (
  "ip",
  "referrer",
  "homepage",
  "device",
  "browser",
  "os",
  "date",
  "time",
  "uniqueId"
)
SELECT
  format('10.0.0.%s', (g % 200) + 1) AS "ip",
  (ARRAY[
    'https://google.com',
    'https://naver.com',
    'https://kakao.com',
    'https://youtube.com'
  ])[1 + (g % 4)] AS "referrer",
  (ARRAY[
    '/',
    '/about',
    '/reserve',
    '/vision',
    '/review',
    '/contact'
  ])[1 + (g % 6)] AS "homepage",
  (ARRAY['desktop', 'mobile', 'tablet'])[1 + (g % 3)] AS "device",
  (ARRAY['Chrome', 'Safari', 'Edge', 'Firefox'])[1 + (g % 4)] AS "browser",
  (ARRAY['Windows', 'macOS', 'iOS', 'Android'])[1 + (g % 4)] AS "os",
  (now()::date - (g % 30))::timestamp AS "date",                  -- 최근 30일
  (now()::date + make_interval(hours => (g % 24))) AS "time",     -- 0~23시
  concat('visit-uid-', g) AS "uniqueId"
FROM generate_series(1, 100) AS g;