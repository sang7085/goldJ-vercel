-- ICRM_ITEM 테이블의 seq 시퀀스 확인 및 재설정
-- 이 스크립트는 seq 시퀀스가 손상되었을 때 사용합니다.

-- 1. 현재 시퀀스 값 확인
SELECT currval('"ICRM_ITEM_seq_seq"') AS current_sequence_value;

-- 2. 테이블의 최대 seq 값 확인
SELECT MAX(seq) AS max_seq FROM "ICRM_ITEM";

-- 3. 시퀀스를 최대 seq 값 + 1로 재설정
-- (주의: 이 명령은 테이블의 최대 seq 값보다 시퀀스가 작을 때만 실행하세요)
-- SELECT setval('"ICRM_ITEM_seq_seq"', (SELECT COALESCE(MAX(seq), 0) + 1 FROM "ICRM_ITEM"), false);

-- 4. 시퀀스가 제대로 동작하는지 확인
-- SELECT nextval('"ICRM_ITEM_seq_seq"');

