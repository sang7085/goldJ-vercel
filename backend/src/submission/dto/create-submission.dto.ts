// import { SubmissionType } from '@prisma/client';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';

export class CreateSubmissionDto {
  @IsNotEmpty()
  // @IsEnum(SubmissionType)
  code: string;

  @IsOptional()
  @IsString()
  cate?: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^01([0|1|6|7|8|9])-[0-9]{3,4}-[0-9]{4}$/, {
    message: '유효한 휴대폰 번호 형식이 아닙니다.',
  })
  hp: string;

  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  pwd?: string;

  @IsOptional()
  @IsString()
  reserveDate?: string;

  @IsOptional()
  @IsString()
  reserveTime?: string;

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
  ip?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  attachments?: string[];
}
