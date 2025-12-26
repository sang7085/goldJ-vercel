/*
  Warnings:

  - Added the required column `code` to the `ICRM` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ICRM" ADD COLUMN     "code" TEXT NOT NULL;
