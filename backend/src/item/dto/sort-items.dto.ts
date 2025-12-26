import { IsNotEmpty, IsString, IsArray, ValidateNested, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class SortItemDto {
  @IsNotEmpty()
  @IsInt()
  seq: number;

  @IsNotEmpty()
  @IsInt()
  sort: number;
}

export class SortItemsDto {
  @IsNotEmpty()
  @IsString()
  type: string;

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SortItemDto)
  items: SortItemDto[];
}

