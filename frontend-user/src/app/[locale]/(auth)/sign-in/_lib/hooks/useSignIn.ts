import { useMutation } from '@tanstack/react-query';
// import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { signIn as nextAuthSignIn } from 'next-auth/react';
import { SignInFormType } from '@/schemas/auth.schemas';
import { useState } from 'react';
import { saveId, removeSavedId, setAutoLogin, removeAutoLogin } from '@/lib/utils/storage';

type DialogState = {
  open: boolean;
  title: string;
  description: string;
  onConfirm: (() => void) | undefined;
  dialogType?: 'success' | 'error' | 'default';
};

export function useSignIn(
  callbackUrl?: string,
  saveIdChecked: boolean = false,
  autoLoginChecked: boolean = false
) {
  const router = useRouter();

  const [dialogState, setDialogState] = useState<DialogState>({
    open: false,
    title: '',
    description: '',
    onConfirm: undefined,
    dialogType: 'default',
  });

  const mutation = useMutation({
    mutationFn: async (data: SignInFormType) => {
      const result = await nextAuthSignIn('credentials', {
        id: data.id,
        password: data.pwd,
        autoLogin: String(autoLoginChecked), // NextAuth는 boolean을 직접 지원하지 않으므로 string으로 전달
        redirect: false,
      });

      if (!result || !result.ok || result.error) {
        console.error('SignIn Error:', result?.error);
        throw new Error('아이디 또는 비밀번호가 올바르지 않습니다.');
      }

      return result;
    },

    onSuccess: (result, variables) => {
      // console.log('로그인 성공', result);
      // nextAuthSignIn('credentials', {
      //     id: variables.id,
      //     password: variables.pwd,
      //     redirect: false
      // }, result);

      // 아이디 저장 처리
      if (saveIdChecked) {
        saveId(variables.id);
      } else {
        removeSavedId();
      }

      // 자동 로그인 처리
      if (autoLoginChecked && saveIdChecked) {
        setAutoLogin(true);
      } else {
        removeAutoLogin();
      }

      if (callbackUrl) {
        router.refresh();
        router.push(callbackUrl);
        return;
      }

      setDialogState({
        open: true,
        title: '로그인 성공',
        description: '정상적으로 로그인되었습니다.',
        onConfirm: () => {
          router.refresh();
          router.push('/');
        },
        dialogType: 'success',
      });
    },
    onError: error => {
      setDialogState({
        open: true,
        title: '로그인 실패',
        description: error.message,
        onConfirm: undefined,
        dialogType: 'error',
      });
    },
  });

  return {
    ...mutation,
    dialogState,
    setDialogState,
  };
}
