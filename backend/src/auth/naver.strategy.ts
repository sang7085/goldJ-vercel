import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy as NaverPassportStrategy } from 'passport-naver';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NaverStrategy extends PassportStrategy(NaverPassportStrategy, 'naver') {
  constructor(private configService: ConfigService) {
    const clientID = configService.get<string>('NAVER_CLIENT_ID');
    const clientSecret = configService.get<string>('NAVER_CLIENT_SECRET');
    const callbackURL = configService.get<string>('NAVER_CALLBACK_URL');

    // 환경 변수가 없으면 Strategy를 생성하지 않음 (AuthModule에서 조건부 등록)
    // 하지만 혹시 모를 경우를 대비해 기본값 제공
    super({
      clientID: clientID || 'dummy',
      clientSecret: clientSecret || 'dummy',
      callbackURL: callbackURL || 'http://localhost:4000/api/auth/naver/callback',
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: (error: any, user?: any) => void,
  ) {
    try {
      const { id, displayName, emails, _json } = profile;
      const user = {
        provider: 'naver',
        providerId: id.toString(),
        email: emails?.[0]?.value || _json?.email || null,
        name: displayName || _json?.name || 'NAVER',
        hp: _json?.mobile?.replace(/[^0-9]/g, '') || null,
        accessToken,
        refreshToken,
      };
      done(null, user);
    } catch (error) {
      done(error, null);
    }
  }
}

