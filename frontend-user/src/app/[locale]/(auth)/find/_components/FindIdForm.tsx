'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FindIdFormType, FindIdSchema } from '@/schemas/auth.schemas';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { CustomAlertDialog } from '@/components/common/AlertDialog';
import { useFindId } from '../_lib/useFindId';
import FullRoundedButton from '@/components/common/FullRoundedButton';
import { Spinner } from '@/components/ui/spinner';
import Link from 'next/link';
import CheckLottie from '@/components/lotties/Check';

export function FindIdForm() {
  const { findId, isFinding, foundId, dialogState, setDialogState } = useFindId();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FindIdFormType>({
    resolver: zodResolver(FindIdSchema),
    defaultValues: {
      name: '',
      hp: '',
      email: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = (data: FindIdFormType) => {
    findId(data);
  };

  const isSubmitDisabled = isFinding || !isValid;

  // 아이디를 찾은 경우 결과 화면 표시
  if (foundId) {
    return (
      <div className="flex flex-col items-center gap-8 py-8">
        <div className="flex justify-center items-center bg-primary/10 rounded-full w-28 h-28">
          <CheckLottie />
        </div>
        <div className="flex flex-col items-center gap-2 w-full text-center font-medium">
          <p className="text-lg text-gray-600 mb-2">아이디를 확인해주세요.</p>
          <p className="text-2xl font-semibold text-primary bg-[#F5F5F5] w-full px-4 py-4 rounded-lg">
            {foundId}
          </p>
        </div>
        <div className="flex flex-col gap-3 w-full mt-4">
          <Link href="/sign-in" className="w-full flex justify-center">
            <FullRoundedButton>로그인하기</FullRoundedButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <Field>
            <FieldLabel htmlFor="name" className="text-sm font-medium">
              이름<span className="text-primary">*</span>
            </FieldLabel>
            <Input
              {...register('name')}
              id="name"
              type="text"
              placeholder="이름을 입력해주세요"
              maxLength={20}
            />
            {errors.name && <FieldError>{errors.name.message}</FieldError>}
          </Field>

          <Field>
            <FieldLabel htmlFor="hp" className="text-sm font-medium">
              휴대폰 번호<span className="text-primary">*</span>
            </FieldLabel>
            <Input
              {...register('hp')}
              id="hp"
              type="tel"
              placeholder="'-' 없이 숫자만 입력해주세요."
              maxLength={11}
            />
            {errors.hp && <FieldError>{errors.hp.message}</FieldError>}
          </Field>

          <Field>
            <FieldLabel htmlFor="email" className="text-sm font-medium">
              이메일<span className="text-primary">*</span>
            </FieldLabel>
            <Input
              {...register('email')}
              id="email"
              type="email"
              placeholder="이메일을 입력해주세요"
            />
            {errors.email && <FieldError>{errors.email.message}</FieldError>}
          </Field>

          <div className="flex justify-center mt-6">
            <FullRoundedButton type="submit" disabled={isSubmitDisabled}>
              {isFinding ? <Spinner className="size-12" /> : '아이디 찾기'}
            </FullRoundedButton>
          </div>
        </form>

        <CustomAlertDialog
          open={dialogState.open}
          onOpenChange={open => setDialogState(prev => ({ ...prev, open }))}
          title={dialogState.title}
          description={dialogState.description}
          {...(dialogState.onConfirm && { onConfirm: dialogState.onConfirm })}
          variant={dialogState.dialogType ?? 'default'}
        />
      </div>
    </>
  );
}
