-- AlterTable: 소셜 로그인 필드 추가
ALTER TABLE "User" 
ADD COLUMN "provider" TEXT,
ADD COLUMN "providerId" TEXT,
ALTER COLUMN "pwd" DROP NOT NULL,
ALTER COLUMN "hp" DROP NOT NULL;

-- CreateIndex: provider와 providerId 조합으로 유니크 제약 추가
CREATE UNIQUE INDEX "User_provider_providerId_key" ON "User"("provider", "providerId") WHERE "provider" IS NOT NULL AND "providerId" IS NOT NULL;

