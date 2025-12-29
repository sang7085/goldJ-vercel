import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy as KakaoPassportStrategy } from 'passport-kakao';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class KakaoStrategy extends PassportStrategy(KakaoPassportStrategy, 'kakao') {
  constructor(private configService: ConfigService) {
    const clientID = configService.get<string>('KAKAO_CLIENT_ID');
    const callbackURL = configService.get<string>('KAKAO_CALLBACK_URL');

    // 환경 변수가 없으면 Strategy를 생성하지 않음 (AuthModule에서 조건부 등록)
    // 하지만 혹시 모를 경우를 대비해 기본값 제공
    super({
      clientID: clientID || 'dummy',
      clientSecret: configService.get<string>('KAKAO_CLIENT_SECRET') || undefined,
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

