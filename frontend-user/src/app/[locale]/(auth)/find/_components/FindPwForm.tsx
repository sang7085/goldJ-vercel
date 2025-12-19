'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FindPwFormType, FindPwSchema } from '@/schemas/auth.schemas';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { CustomAlertDialog } from '@/components/common/AlertDialog';
import { useFindPw } from '../_lib/useFindPw';
import FullRoundedButton from '@/components/common/FullRoundedButton';
import { Spinner } from '@/components/ui/spinner';
import Link from 'next/link';
import CheckLottie from '@/components/lotties/Check';

export function FindPwForm() {
  const { findPw, isFinding, isSuccess, successMessage, dialogState, setDialogState } = useFindPw();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FindPwFormType>({
    resolver: zodResolver(FindPwSchema),
    defaultValues: {
      id: '',
      name: '',
      hp: '',
      email: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = (data: FindPwFormType) => {
    findPw(data);
  };

  const isSubmitDisabled = isFinding || !isValid;

  // 비밀번호 찾기 성공 시 결과 화면 표시
  if (isSuccess) {
    return (
      <div className="flex flex-col items-center gap-8 py-8">
        <div className="flex justify-center items-center bg-primary/10 rounded-full w-28 h-28">
          <CheckLottie />
        </div>
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-2">
            가입시 입력하신 <span className="text-primary font-semibold">메일주소</span>로 <br />
            임시비밀번호를 발송했습니다.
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
            <FieldLabel htmlFor="id" className="text-sm font-medium">
              아이디<span className="text-primary">*</span>
            </FieldLabel>
            <Input
              {...register('id')}
              id="id"
              type="text"
              placeholder="아이디를 입력해주세요"
              maxLength={32}
            />
            {errors.id && <FieldError>{errors.id.message}</FieldError>}
          </Field>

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
              {isFinding ? <Spinner className="size-12" /> : '비밀번호 찾기'}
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
