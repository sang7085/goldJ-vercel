'use client';

import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { findId } from '@/lib/api/user';
import { FindIdFormType } from '@/schemas/auth.schemas';

type DialogState = {
  open: boolean;
  title: string;
  description: string;
  onConfirm: (() => void) | undefined;
  dialogType?: 'success' | 'error' | 'default';
};

export function useFindId() {
  const [dialogState, setDialogState] = useState<DialogState>({
    open: false,
    title: '',
    description: '',
    onConfirm: undefined,
    dialogType: 'default',
  });

  const [foundId, setFoundId] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: (data: FindIdFormType) => findId(data),
    onSuccess: result => {
      // 성공 시 foundId만 설정하고 화면 전환 (dialog 사용 안 함)
      setFoundId(result.data.id);
    },
    onError: (error: Error) => {
      setFoundId(null);
      setDialogState({
        open: true,
        title: '아이디 찾기 실패',
        description: error.message || '일치하는 정보가 없습니다.',
        onConfirm: undefined,
        dialogType: 'error',
      });
    },
  });

  return {
    findId: mutation.mutate,
    isFinding: mutation.isPending,
    foundId,
    dialogState,
    setDialogState,
  };
}
