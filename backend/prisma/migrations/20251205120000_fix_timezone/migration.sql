-- 타임존 정보가 없는 TIMESTAMP(3)를 timestamptz(3)로 변환
-- 기존 값은 "UTC 기준 시각"이라고 가정하고, 그대로 UTC로 해석해서 timestamptz로 저장한다.

ALTER TABLE "User"
  ALTER COLUMN "createdAt"
    TYPE timestamptz(3)
    USING "createdAt" AT TIME ZONE 'UTC',
  ALTER COLUMN "updatedAt"
    TYPE timestamptz(3)
    USING "updatedAt" AT TIME ZONE 'UTC';

ALTER TABLE "Board"
  ALTER COLUMN "deletedAt"
    TYPE timestamptz(3)
    USING "deletedAt" AT TIME ZONE 'UTC',
  ALTER COLUMN "createdAt"
    TYPE timestamptz(3)
    USING "createdAt" AT TIME ZONE 'UTC',
  ALTER COLUMN "updatedAt"
    TYPE timestamptz(3)
    USING "updatedAt" AT TIME ZONE 'UTC';

ALTER TABLE "Submission"
  ALTER COLUMN "deletedAt"
    TYPE timestamptz(3)
    USING "deletedAt" AT TIME ZONE 'UTC',
  ALTER COLUMN "createdAt"
    TYPE timestamptz(3)
    USING "createdAt" AT TIME ZONE 'UTC',
  ALTER COLUMN "updatedAt"
    TYPE timestamptz(3)
    USING "updatedAt" AT TIME ZONE 'UTC';

ALTER TABLE "Popup"
  ALTER COLUMN "deletedAt"
    TYPE timestamptz(3)
    USING "deletedAt" AT TIME ZONE 'UTC',
  ALTER COLUMN "createdAt"
    TYPE timestamptz(3)
    USING "createdAt" AT TIME ZONE 'UTC',
  ALTER COLUMN "updatedAt"
    TYPE timestamptz(3)
    USING "updatedAt" AT TIME ZONE 'UTC';

ALTER TABLE "Setting"
  ALTER COLUMN "createdAt"
    TYPE timestamptz(3)
    USING "createdAt" AT TIME ZONE 'UTC',
  ALTER COLUMN "updatedAt"
    TYPE timestamptz(3)
    USING "updatedAt" AT TIME ZONE 'UTC';

ALTER TABLE "SettingScheduleDefault"
  ALTER COLUMN "createdAt"
    TYPE timestamptz(3)
    USING "createdAt" AT TIME ZONE 'UTC',
  ALTER COLUMN "updatedAt"
    TYPE timestamptz(3)
    USING "updatedAt" AT TIME ZONE 'UTC';

ALTER TABLE "Views"
  ALTER COLUMN "timestamp"
    TYPE timestamptz(3)
    USING "timestamp" AT TIME ZONE 'UTC';

ALTER TABLE "Visit"
  ALTER COLUMN "timestamp"
    TYPE timestamptz(3)
    USING "timestamp" AT TIME ZONE 'UTC';


