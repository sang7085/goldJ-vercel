import { IsNotEmpty, IsInt, IsString, IsOptional } from 'class-validator';

export class UpdateItemDto {
  @IsNotEmpty()
  @IsInt()
  seq: number;

  @IsOptional()
  @IsInt()
  status?: number;

  @IsOptional()
  @IsString()
  value?: string;

  @IsOptional()
  @IsInt()
  sort?: number;
}

