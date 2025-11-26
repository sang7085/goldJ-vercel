import { SignUpForm } from '@/app/[locale]/(auth)/sign-up/_components/SignUpForm';

export default function SignUpPage() {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '600px',
        backgroundColor: '#f0f0f0',
      }}
    >
      <SignUpForm />
    </div>
  );
}
