import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy as KakaoPassportStrategy } from 'passport-kakao';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class KakaoStrategy extends PassportStrategy(KakaoPassportStrategy, 'kakao') {
  constructor(private configService: ConfigService) {
    const clientID = configService.get<string>('KAKAO_CLIENT_ID');
    const clientSecret = configService.get<string>('KAKAO_CLIENT_SECRET');
    const callbackURL = configService.get<string>('KAKAO_CALLBACK_URL');

    // 환경 변수가 없으면 OAuth2Strategy 초기화 실패를 방지하기 위해 더미 값 사용
    // 실제 사용 시 validate에서 환경 변수 검증 수행
    super({
      clientID: clientID || '__KAKAO_NOT_CONFIGURED__',
      clientSecret: clientSecret || '__KAKAO_NOT_CONFIGURED__',
      callbackURL: callbackURL || 'http://localhost:4000/api/auth/kakao/callback',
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
      const clientID = this.configService.get<string>('KAKAO_CLIENT_ID');
      if (!clientID || clientID === '__KAKAO_NOT_CONFIGURED__') {
        return done(new Error('Kakao OAuth is not configured. Please set KAKAO_CLIENT_ID environment variable.'), null);
      }

      const { id, _json } = profile;
      const kakaoAccount = _json.kakao_account || {};
      const profileInfo = kakaoAccount.profile || {};
      
      const user = {
        provider: 'kakao',
        providerId: id.toString(),
        email: kakaoAccount.email || null,
        name: profileInfo.nickname || profileInfo.name || 'KAKAO',
        hp: kakaoAccount.phone_number?.replace(/[^0-9]/g, '') || null,
        accessToken,
        refreshToken,
      };
      done(null, user);
    } catch (error) {
      done(error, null);
    }
  }
}

