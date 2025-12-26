import {
  IsOptional,
  IsString,
  IsInt,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class FilterIcrmDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  itemsPerPage?: number = 10;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  searchType?: string;

  // 필터 필드들
  @IsOptional()
  @IsString()
  month?: string;

  @IsOptional()
  @IsString()
  startdate?: string;

  @IsOptional()
  @IsString()
  enddate?: string;

  @IsOptional()
  @IsString()
  manager1?: string;

  @IsOptional()
  @IsString()
  manager2?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  funnel?: string;

  @IsOptional()
  @IsString()
  proc?: string;

  @IsOptional()
  @IsString()
  call_type?: string;

  @IsOptional()
  @IsString()
  status2?: string;

  @IsOptional()
  @IsString()
  inflow_dt?: string;

  @IsOptional()
  @IsString()
  reserv_dt?: string;

  @IsOptional()
  @IsString()
  recall_dt2?: string;

  @IsOptional()
  @IsString()
  hp?: string;

  @IsOptional()
  @IsString()
  reserv_result?: string;
}

