import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateStayTimeDto {
  @ApiProperty({ description: '고유 사용자 ID' })
  @IsNotEmpty()
  @IsString()
  uniqueId: string;

  @ApiProperty({ description: '체류시간 카테고리' })
  @IsNotEmpty()
  @IsString()
  stayTime: string;
}
