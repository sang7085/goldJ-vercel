-- Add POPUP value to BoardType enum if missing
ALTER TYPE "BoardType" ADD VALUE IF NOT EXISTS 'POPUP';

