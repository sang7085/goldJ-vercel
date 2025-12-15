import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from 'src/prisma/prisma.service';
import { User } from '@prisma/client';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('JWT_SECRET'),
    });
  }

  async validate(payload: any): Promise<User> {
    const user = await this.prisma.user.findUnique({
      where: { seq: payload.sub },
    });

    if (!user) {
      // 해당 토큰은 유효하지 않거나 사용자가 삭제됨.
      throw new UnauthorizedException(
        '토큰에 연결된 사용자를 찾을 수 없습니다.',
      );
    }

    // 사용자 계정 비활성화 체크
    if (!user.isActive) {
      throw new UnauthorizedException('탈퇴한 계정입니다.');
    }

    // 검증 완료: req.user에 User 객체 주입
    // JWT 유효, DB에 존재, 활성화된 상태
    // 비밀번호 제외하고 반환
    const { pwd, ...result } = user;
    return result as User;
  }
}
