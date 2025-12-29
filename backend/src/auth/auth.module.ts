import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';
import { KakaoStrategy } from './kakao.strategy';
import { NaverStrategy } from './naver.strategy';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UserService } from 'src/user/user.service';
import { MailModule } from 'src/common/mail/mail.module';

@Module({
  imports: [
    PrismaModule,
    PassportModule,
    ConfigModule,
    MailModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET'),
        signOptions: { expiresIn: configService.get('JWT_EXPIRES_IN') },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy,
    UserService,
    // 환경 변수가 설정된 경우에만 소셜 로그인 Strategy 등록
    ...(process.env.KAKAO_CLIENT_ID && process.env.KAKAO_CALLBACK_URL
      ? [KakaoStrategy]
      : []),
    ...(process.env.NAVER_CLIENT_ID &&
    process.env.NAVER_CLIENT_SECRET &&
    process.env.NAVER_CALLBACK_URL
      ? [NaverStrategy]
      : []),
  ],
  exports: [AuthService],
})
export class AuthModule {}
