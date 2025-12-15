import {
  IsString,
  IsOptional,
  IsDateString,
  IsNumber,
  IsIn,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreatePopupDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsString()
  width?: string;

  @IsOptional()
  @IsString()
  height?: string;

  @IsOptional()
  @IsString()
  top?: string;

  @IsOptional()
  @IsString()
  left?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsNumber()
  sort?: number;

  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => {
    if (value === '1' || value === 1) return 1;
    if (value === '0' || value === 0) return 0;
    return Number(value);
  })
  isActive?: number;
}
