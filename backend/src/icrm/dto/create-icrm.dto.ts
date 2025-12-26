import { IsOptional, IsString } from 'class-validator';
import { Prisma } from '@prisma/client';

// ICRM 생성용 DTO (seq, createdAt, updatedAt 제외)
export type CreateIcrmDto = Omit<Prisma.ICRMUncheckedCreateInput, 'seq' | 'createdAt' | 'updatedAt'>;

