import { IsString, IsNotEmpty, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SignInDto {
  @ApiProperty({ description: '사용자 아이디' })
  @IsString()
  @IsNotEmpty()
  id: string;

  @ApiProperty({ description: '비밀번호' })
  @IsString()
  @IsNotEmpty()
  pwd: string;

  @ApiPropertyOptional({ description: '자동 로그인 여부', default: false })
  @IsOptional()
  @IsBoolean()
  autoLogin?: boolean;
}
