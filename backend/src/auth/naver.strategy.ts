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

    // 환경 변수가 없으면 OAuth2Strategy 초기화 실패를 방지하기 위해 더미 값 사용
    // 실제 사용 시 validate에서 환경 변수 검증 수행
    super({
      clientID: clientID || '__NAVER_NOT_CONFIGURED__',
      clientSecret: clientSecret || '__NAVER_NOT_CONFIGURED__',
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
      // 환경 변수가 없으면 에러 반환
      const clientID = this.configService.get<string>('NAVER_CLIENT_ID');
      if (!clientID || clientID === '__NAVER_NOT_CONFIGURED__') {
        return done(new Error('Naver OAuth is not configured. Please set NAVER_CLIENT_ID environment variable.'), null);
      }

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

