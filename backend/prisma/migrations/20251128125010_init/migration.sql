-- CreateEnum
CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN');

-- CreateEnum
CREATE TYPE "BoardType" AS ENUM ('EVENT', 'BOARD', 'NEWS', 'REVIEW', 'YOUTUBE');

-- CreateEnum
CREATE TYPE "SubmissionType" AS ENUM ('RESERVE', 'COUNSEL', 'ADVERT', 'EVENT', 'QUICK');

-- CreateTable
CREATE TABLE "User" (
    "seq" SERIAL NOT NULL,
    "id" TEXT NOT NULL,
    "pwd" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "hp" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'USER',
    "isActive" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("seq")
);

-- CreateTable
CREATE TABLE "Board" (
    "seq" SERIAL NOT NULL,
    "code" "BoardType" NOT NULL,
    "cate" TEXT,
    "title" TEXT NOT NULL,
    "content" TEXT,
    "writer" TEXT,
    "thumbnail" TEXT,
    "attachments" JSONB,
    "etc1" TEXT,
    "etc2" TEXT,
    "etc3" TEXT,
    "hit" INTEGER NOT NULL DEFAULT 0,
    "isActive" INTEGER NOT NULL DEFAULT 1,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Board_pkey" PRIMARY KEY ("seq")
);

-- CreateTable
CREATE TABLE "Submission" (
    "seq" SERIAL NOT NULL,
    "code" "SubmissionType" NOT NULL,
    "cate" TEXT,
    "name" TEXT NOT NULL,
    "hp" TEXT,
    "title" TEXT,
    "content" TEXT,
    "email" TEXT,
    "pwd" TEXT,
    "reserveDate" TIMESTAMP(3),
    "reserveTime" TIMESTAMP(3),
    "attachments" JSONB,
    "etc1" TEXT,
    "etc2" TEXT,
    "etc3" TEXT,
    "ip" TEXT,
    "memo" TEXT,
    "status" TEXT,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Submission_pkey" PRIMARY KEY ("seq")
);

-- CreateTable
CREATE TABLE "Popup" (
    "seq" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT,
    "url" TEXT,
    "width" TEXT,
    "height" TEXT,
    "top" TEXT,
    "left" TEXT,
    "imgPc" TEXT,
    "imgMo" TEXT,
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "sort" INTEGER NOT NULL DEFAULT 0,
    "isActive" INTEGER NOT NULL DEFAULT 1,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Popup_pkey" PRIMARY KEY ("seq")
);

-- CreateTable
CREATE TABLE "Setting" (
    "seq" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "email" TEXT,
    "representative" TEXT,
    "description" TEXT,
    "keywords" TEXT,
    "logo" TEXT,
    "url" TEXT,
    "addr" TEXT,
    "hp" TEXT,
    "sanum" TEXT,
    "fax" TEXT,
    "copyright" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Setting_pkey" PRIMARY KEY ("seq")
);

-- CreateTable
CREATE TABLE "SettingScheduleDefault" (
    "seq" SERIAL NOT NULL,
    "isClosedSun" INTEGER NOT NULL DEFAULT 0,
    "isClosedMon" INTEGER NOT NULL DEFAULT 0,
    "isClosedTue" INTEGER NOT NULL DEFAULT 0,
    "isClosedWed" INTEGER NOT NULL DEFAULT 0,
    "isClosedThu" INTEGER NOT NULL DEFAULT 0,
    "isClosedFri" INTEGER NOT NULL DEFAULT 0,
    "isClosedSat" INTEGER NOT NULL DEFAULT 0,
    "openTimeSun" TEXT,
    "closeTimeSun" TEXT,
    "openTimeMon" TEXT,
    "closeTimeMon" TEXT,
    "openTimeTue" TEXT,
    "closeTimeTue" TEXT,
    "openTimeWed" TEXT,
    "closeTimeWed" TEXT,
    "openTimeThu" TEXT,
    "closeTimeThu" TEXT,
    "openTimeFri" TEXT,
    "closeTimeFri" TEXT,
    "openTimeSat" TEXT,
    "closeTimeSat" TEXT,
    "lunchStart" TEXT,
    "lunchEnd" TEXT,
    "slotIntervalMinutes" INTEGER NOT NULL DEFAULT 60,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SettingScheduleDefault_pkey" PRIMARY KEY ("seq")
);

-- CreateTable
CREATE TABLE "SettingSchedule" (
    "seq" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "isClosed" INTEGER NOT NULL DEFAULT 0,
    "openTime" TEXT,
    "closeTime" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SettingSchedule_pkey" PRIMARY KEY ("seq")
);

-- CreateTable
CREATE TABLE "Views" (
    "seq" SERIAL NOT NULL,
    "ip" TEXT,
    "referrer" TEXT,
    "homepage" TEXT,
    "device" TEXT,
    "browser" TEXT,
    "os" TEXT,
    "date" TIMESTAMP(3),
    "time" TIMESTAMP(3),
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "stayTime" TEXT,
    "uniqueId" TEXT,

    CONSTRAINT "Views_pkey" PRIMARY KEY ("seq")
);

-- CreateTable
CREATE TABLE "Visit" (
    "seq" SERIAL NOT NULL,
    "ip" TEXT,
    "referrer" TEXT,
    "homepage" TEXT,
    "device" TEXT,
    "browser" TEXT,
    "os" TEXT,
    "date" TIMESTAMP(3),
    "time" TIMESTAMP(3),
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "uniqueId" TEXT,

    CONSTRAINT "Visit_pkey" PRIMARY KEY ("seq")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_id_key" ON "User"("id");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "SettingSchedule_date_idx" ON "SettingSchedule"("date");

-- CreateIndex
CREATE UNIQUE INDEX "SettingSchedule_date_key" ON "SettingSchedule"("date");
