'use client';

import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { checkIdAvailability, checkEmailAvailability, signUp } from '@/lib/api/user';
import { SignUpFormType } from '@/schemas/auth.schemas';
import { signIn as nextAuthSignIn } from 'next-auth/react';

type DialogState = {
  open: boolean;
  title: string;
  description: string;
  onConfirm: (() => void) | undefined;
  dialogType?: 'success' | 'error' | 'default';
};

export function useSignUp() {
  const router = useRouter();

  const [dialogState, setDialogState] = useState<DialogState>({
    open: false,
    title: '',
    description: '',
    onConfirm: undefined,
    dialogType: 'default',
  });

  // 중복 체크 완료 flag
  const [isIdConfirmed, setIsIdConfirmed] = useState(false);
  const [isEmailConfirmed, setIsEmailConfirmed] = useState(false);

  const signUpMutation = useMutation({
    mutationFn: (data: SignUpFormType) => signUp(data),

    onSuccess: (result, variables) => {
      // console.log('회원가입 성공s', result, variables);

      nextAuthSignIn(
        'credentials',
        {
          id: variables.id,
          password: variables.pwd,
          redirect: false,
        },
        result
      );

      setDialogState({
        open: true,
        title: '회원가입 완료',
        description: '가입이 완료되었습니다.',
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
        title: '회원가입 실패',
        description: error.message,
        onConfirm: undefined,
        dialogType: 'error',
      });
    },
  });

  // ID 중복 체크
  const checkIdMutation = useMutation({
    mutationFn: checkIdAvailability,
    onSuccess: result => {
      // console.log('idChk', result);
      // console.log('test', result.available);

      if (result.data.available) {
        setDialogState({
          open: true,
          title: '아이디 확인',
          description: '사용 가능한 아이디입니다.',
          onConfirm: undefined,
        });
        setIsIdConfirmed(true);
      } else {
        setDialogState({
          open: true,
          title: '아이디 확인',
          description: '이미 사용중인 아이디입니다. \n 다른 아이디를 입력해주세요.',
          onConfirm: undefined,
        });
        setIsIdConfirmed(false);
      }
    },
    onError: error => {
      setDialogState({
        open: true,
        title: '아이디 확인',
        description: error.message,
        onConfirm: undefined,
      });
      setIsIdConfirmed(false);
    },
  });

  // Email 중복 체크
  const checkEmailMutation = useMutation({
    mutationFn: checkEmailAvailability,
    onSuccess: result => {
      // console.log('emailChk', result);
      if (result.data.available) {
        setDialogState({
          open: true,
          title: '이메일 확인',
          description: '사용 가능한 이메일입니다.',
          onConfirm: undefined,
        });
        setIsEmailConfirmed(true);
      } else {
        setDialogState({
          open: true,
          title: '이메일 확인',
          description: '이미 사용중인 이메일입니다. \n 다른 이메일을 입력해주세요.',
          onConfirm: undefined,
        });
        setIsEmailConfirmed(false);
      }
    },
    onError: error => {
      setDialogState({
        open: true,
        title: '이메일 확인',
        description: error.message,
        onConfirm: undefined,
      });
      setIsEmailConfirmed(false);
    },
  });

  return {
    // Sign Up
    signUp: signUpMutation.mutate,
    isSigningUp: signUpMutation.isPending,

    // ID Check
    checkId: checkIdMutation.mutate,
    isCheckingId: checkIdMutation.isPending,
    isIdConfirmed,
    setIsIdConfirmed,

    // Email Check
    checkEmail: checkEmailMutation.mutate,
    isCheckingEmail: checkEmailMutation.isPending,
    isEmailConfirmed,
    setIsEmailConfirmed,

    // Dialog
    dialogState,
    setDialogState,
  };
}
