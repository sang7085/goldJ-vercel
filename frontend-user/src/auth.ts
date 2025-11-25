import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { SignInSchema } from '@/schemas/auth.schemas';
import { signIn as apiSignIn } from '@/lib/api/user';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        id: { label: 'ID', type: 'text' },
        password: { label: 'Password', type: 'password' },
        autoLogin: { label: 'Auto Login', type: 'text' }, // NextAuth는 boolean을 직접 지원하지 않으므로 string으로 전달
      },
      // 로그인 시 사용자 검증
      authorize: async (credentials) => {
        try {
          // 필수 필드 확인
          if (!credentials?.id || !credentials?.password) {
            console.error('Missing required credentials: id or password');
            return null;
          }

          // NextAuth는 'password' 필드를 사용하지만, 스키마는 'pwd'를 기대하므로 매핑
          const credentialsForValidation = {
            id: credentials.id as string,
            pwd: credentials.password as string,
          };

          // Zod로 입력값 검증
          const validated = SignInSchema.safeParse(credentialsForValidation);

          if (!validated.success) {
            console.error('zod 입력값 검증에서 걸림', validated.error);
            return null;
          }

          const { id, pwd } = validated.data;

          // logic to salt and hash password
          const pwHash = pwd; // 비밀번호 암호화 필요
          // const pwHash = saltAndHashPassword(credentials.password);

          // autoLogin 정보 파싱 (없을 수도 있음)
          const autoLogin =
            credentials.autoLogin === 'true' ||
            credentials.autoLogin === true ||
            credentials.autoLogin === '1';

          // 백엔드에 사용자 확인 요청
          const result = await apiSignIn({ id, pwd: pwHash }, autoLogin);
          console.log('API signIn result:', result);

          if (!result || !result.success) {
            console.error('API returned unsuccessful response:', result);
            return null;
          }

          if (!result.data || !result.data.user || !result.data.accessToken) {
            console.error('API returned incomplete data:', result);
            return null;
          }

          // NextAuth가 원하는 형태로 데이터 반환
          return {
            id: result.data.user.id,
            email: result.data.user.email,
            name: result.data.user.name,
            accessToken: result.data.accessToken,
          };
        } catch (error) {
          console.error('Login process failed during API call:', error);
          // 에러 상세 정보 로깅
          if (error instanceof Error) {
            console.error('Error message:', error.message);
            console.error('Error stack:', error.stack);
          }
          return null;
        }
      },
    }),
  ],

  // 세션 설정
  session: {
    strategy: 'jwt', // JWT 토큰 사용
    maxAge: 30 * 24 * 60 * 60, // 기본 30일 (자동 로그인 고려)
  },

  // 사용자 페이지 경로 지정
  pages: {
    signIn: '/sign-in',
    error: '/sign-in',
  },

  cookies: {
    sessionToken: {
      name:
        process.env.NODE_ENV === 'production'
          ? `__Secure-next-auth.session-token`
          : `next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 30 * 24 * 60 * 60, // 30일
      },
    },
  },

  // JWT 콜백 (세션에 데이터 추가)
  callbacks: {
    signIn: async () => {
      return true;
    },

    // JWT가 생성되거나 업데이트될 때 호출 (JWT 토큰에 유저 정보 추가)
    // 반환하는 값은 암호화되어 쿠키에 저장
    async jwt({ token, user }) {
      if (user?.accessToken) {
        token.accessToken = user.accessToken;
      }
      // 자동 로그인 정보는 클라이언트에서 localStorage로 관리하므로
      // JWT에는 별도로 저장하지 않음 (보안상 비밀번호는 절대 저장하지 않음)
      return token;
    },

    // jwt 콜백이 반환하는 token을 받아, 세션이 확인될 때마다 호출 (token의 데이터를 session에 복사)
    // 반환하는 값은 클라이언트에서 확인 가능
    async session({ session, token }) {
      if (token?.accessToken) {
        session.accessToken = token.accessToken;
      }
      return session;
    },

    // 페이지 접근 가능 여부 판단 (middleware에서 처리)
    // authorized({ auth, request }) {
    //   return true
    // },
  },
});
