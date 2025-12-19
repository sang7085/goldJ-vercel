import { SignInForm } from '@/app/[locale]/(auth)/sign-in/_components/SignInForm';
import { Link } from '@/lib/i18n/navigation';

export default function LoginPage() {
  return (
    <div className="w-full pt-[18vh] pb-28 flex justify-center items-center auth-bg">
      <div className="w-full max-w-[calc(100%-30px)] sm:max-w-[500px] mx-auto border border-gray-100 bg-white rounded-[4rem] pt-20 pb-16 px-10 shadow-lg">
        <div className="w-full max-w-[400px] mx-auto flex flex-col gap-12 justify-center items-center">
          <SignInForm />
          <div className="flex justify-center items-center gap-6">
            <Link
              href="/sign-up"
              className="text-sm font-medium text-[#a3a3a3] p-1 hover:underline hover:text-primary hover:bg-primary/10 transition-all duration-300"
            >
              회원가입
            </Link>
            <span className="text-sm text-[#a3a3a3] font-thin leading-none">|</span>
            <Link
              href="/find"
              className="text-sm font-medium text-[#a3a3a3] p-1 hover:underline hover:text-primary hover:bg-primary/10 transition-all duration-300"
            >
              아이디 · 비밀번호 찾기
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
