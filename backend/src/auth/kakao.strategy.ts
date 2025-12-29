import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy as KakaoPassportStrategy } from 'passport-kakao';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class KakaoStrategy extends PassportStrategy(KakaoPassportStrategy, 'kakao') {
  constructor(private configService: ConfigService) {
    super({
      clientID: configService.get<string>('KAKAO_CLIENT_ID'),
      clientSecret: configService.get<string>('KAKAO_CLIENT_SECRET'),
      callbackURL: configService.get<string>('KAKAO_CALLBACK_URL'),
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

