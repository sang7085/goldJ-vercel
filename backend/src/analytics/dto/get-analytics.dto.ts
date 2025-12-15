import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { ANALYTICS_TYPES, AnalyticsType } from '../analytics.types';
import { Type } from 'class-transformer';

export class GetAnalyticsDto {
  @IsString()
  @IsIn(ANALYTICS_TYPES)
  type: AnalyticsType;

  @IsOptional()
  @IsString()
  startDate?: string; // 'YYYY-MM-DD'

  @IsOptional()
  @IsString()
  endDate?: string; // 'YYYY-MM-DD'

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 8;
}
