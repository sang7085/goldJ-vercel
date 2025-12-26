import { IsNotEmpty, IsString, IsInt, Min } from 'class-validator';

export class AddItemDto {
  @IsNotEmpty()
  @IsString()
  type: string;

  @IsNotEmpty()
  @IsString()
  value: string;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  sort: number;
}

