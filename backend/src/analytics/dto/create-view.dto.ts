import { IsOptional, IsString } from 'class-validator';

export class CreateViewDto {
  @IsOptional()
  @IsString()
  ip?: string;

  @IsOptional()
  @IsString()
  referrer?: string;

  @IsOptional()
  @IsString()
  homepage?: string;

  @IsOptional()
  @IsString()
  device?: string;

  @IsOptional()
  @IsString()
  browser?: string;

  @IsOptional()
  @IsString()
  os?: string;

  @IsOptional()
  @IsString()
  stayTime?: string;

  @IsOptional()
  @IsString()
  uniqueId?: string;
}
