import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsEmail,
  Matches,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class FindPwdDto {
  @ApiProperty({ description: '아이디' })
  @IsString()
  @IsNotEmpty()
  id: string;

  @ApiProperty({ description: '이름' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: '휴대폰 번호' })
  @Matches(/^01([0|1|6|7|8|9])[0-9]{3,4}[0-9]{4}$/, {
    message: '유효한 휴대폰 번호 형식이 아닙니다.',
  })
  @IsNotEmpty()
  hp: string;

  @ApiProperty({ description: '이메일' })
  @IsString()
  @IsEmail()
  email: string;
}
