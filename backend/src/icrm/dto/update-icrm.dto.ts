import { IsOptional, IsString } from 'class-validator';
import { Prisma } from '@prisma/client';

// ICRM 수정용 DTO (모든 필드 선택적)
export type UpdateIcrmDto = Partial<Omit<Prisma.ICRMUncheckedUpdateInput, 'seq' | 'createdAt' | 'updatedAt'>>;

