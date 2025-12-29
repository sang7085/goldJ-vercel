import { Role } from '@prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsStrongPassword,
  Matches,
  IsEmail,
  IsNumber,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  id: string;

  @IsOptional()
  @IsString()
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>_\-+=\[\]\\\/`~]).{8,}$/,
    {
      message:
        '비밀번호는 최소 8자 이상 입력해주세요. (영문 대/소문자, 숫자, 특수문자 포함)',
    },
  )
  pwd?: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsEmail({}, { message: '유효한 이메일을 입력해주세요' })
  email: string;

  @IsOptional()
  @IsString()
  @Matches(/^01([0|1|6|7|8|9])[0-9]{3,4}[0-9]{4}$/, {
    message: '유효한 휴대폰 번호 형식이 아닙니다.',
  })
  hp?: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => {
    if (value === '1' || value === 1) return 1;
    if (value === '0' || value === 0) return 0;
    return Number(value);
  })
  isActive?: number;

  @IsOptional()
  @IsString()
  provider?: string;

  @IsOptional()
  @IsString()
  providerId?: string;
}
