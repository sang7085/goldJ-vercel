import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
// import { BoardType } from '@prisma/clientstring
// 게시물 목록 조회 시 사용되는 DTO
export class FilterBoardDto {
  @IsNotEmpty()
  // @IsEnum(BoardType)
  code: string;

  @IsOptional()
  @IsString()
  state?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  search?: string;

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
