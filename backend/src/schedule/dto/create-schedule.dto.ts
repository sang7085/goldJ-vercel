import {
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateScheduleDto {
  @IsDateString()
  date: string;

  @IsInt()
  @Min(0)
  @Max(1)
  @Type(() => Number)
  isClosed: number;

  @IsString()
  @IsOptional()
  openTime?: string;

  @IsString()
  @IsOptional()
  closeTime?: string;
}
