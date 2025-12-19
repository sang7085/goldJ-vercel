'use client';

import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { findPw } from '@/lib/api/user';
import { FindPwFormType } from '@/schemas/auth.schemas';

type DialogState = {
  open: boolean;
  title: string;
  description: string;
  onConfirm: (() => void) | undefined;
  dialogType?: 'success' | 'error' | 'default';
};

export function useFindPw() {
  const [dialogState, setDialogState] = useState<DialogState>({
    open: false,
    title: '',
    description: '',
    onConfirm: undefined,
    dialogType: 'default',
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: (data: FindPwFormType) => findPw(data),
    onSuccess: result => {
      // 성공 시 화면 전환 (dialog 사용 안 함)
      setIsSuccess(true);
      setSuccessMessage(result.data.message);
    },
    onError: (error: Error) => {
      setIsSuccess(false);
      setSuccessMessage(null);
      setDialogState({
        open: true,
        title: '비밀번호 찾기 실패',
        description: error.message || '일치하는 정보가 없습니다.',
        onConfirm: undefined,
        dialogType: 'error',
      });
    },
  });

  return {
    findPw: mutation.mutate,
    isFinding: mutation.isPending,
    isSuccess,
    successMessage,
    dialogState,
    setDialogState,
  };
}
