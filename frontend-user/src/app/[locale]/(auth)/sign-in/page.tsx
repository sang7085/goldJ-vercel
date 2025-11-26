import { SignInForm } from '@/app/[locale]/(auth)/sign-in/_components/SignInForm';
import { Link } from '@/lib/i18n/navigation';

export default function LoginPage() {
  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '400px',
        }}
      >
        <SignInForm />
      </div>

      <div>
        <Link href="/sign-up">회원가입</Link>
        <Link href="/find">아이디 · 비밀번호 찾기</Link>
      </div>
    </>
  );
}
