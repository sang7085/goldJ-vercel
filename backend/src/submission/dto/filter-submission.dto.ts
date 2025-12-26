import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
// import { SubmissionType } from '@prisma/client';

export class FilterSubmissionDto {
  @IsNotEmpty()
  // @IsEnum(SubmissionType)
  code: string;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  itemsPerPage?: number = 10;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  pagingLimit?: number = 10;

  @IsOptional()
  @IsBoolean()
  isAdmin?: boolean;
}
