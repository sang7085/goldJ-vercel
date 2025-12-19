import { SignUpForm } from '@/app/[locale]/(auth)/sign-up/_components/SignUpForm';

export default function SignUpPage() {
  return (
    <div className="w-full pt-[18vh] pb-28 flex justify-center items-center auth-bg">
      <div className="w-full max-w-[calc(100%-30px)] sm:max-w-[500px] mx-auto border border-gray-100 bg-white rounded-[4rem] pt-20 pb-16 px-10 shadow-lg">
        <SignUpForm />
      </div>
    </div>
  );
}
