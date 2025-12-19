// import { BoardType } from '@prisma/client';
import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateBoardDto {
  @IsNotEmpty()
  // @IsEnum(BoardType)
  code: string;

  @IsOptional()
  @IsString()
  cate?: string;

  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  content: string;

  @IsNotEmpty()
  @IsString()
  writer: string;

  @IsOptional()
  @IsString()
  thumbnail?: string;

  @IsOptional()
  attachments?: any;

  @IsOptional()
  @IsString()
  etc1?: string;

  @IsOptional()
  @IsString()
  etc2?: string;

  @IsOptional()
  @IsString()
  etc3?: string;

  @IsOptional()
  @IsString()
  etc4?: string;

  @IsOptional()
  @IsString()
  etc5?: string;

  @IsOptional()
  @IsString()
  etc6?: string;

  @IsOptional()
  @IsString()
  etc7?: string;

  @IsOptional()
  @IsString()
  etc8?: string;

  @IsOptional()
  @IsString()
  etc9?: string;

  @IsOptional()
  @IsString()
  etc10?: string;

  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => {
    if (value === '1' || value === 1) return 1;
    if (value === '0' || value === 0) return 0;
    return Number(value);
  })
  isActive?: number;
}
