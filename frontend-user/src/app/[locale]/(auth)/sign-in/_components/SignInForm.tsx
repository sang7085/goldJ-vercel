'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SignInFormType, SignInSchema } from '@/schemas/auth.schemas';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useState, useEffect } from 'react';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
// import { signInWithCredentials } from '@/actions/auth';
// import { toast } from 'sonner';
import { useSearchParams } from 'next/navigation';
import { useSignIn } from '../_lib/hooks/useSignIn';
import { CustomAlertDialog } from '@/components/common/AlertDialog';
import {
  getSavedId,
  isAutoLoginEnabled,
  saveId,
  removeSavedId,
  setAutoLogin,
  removeAutoLogin,
} from '@/lib/utils';

export function SignInForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl');

  const form = useForm<SignInFormType>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      id: '',
      pwd: '',
    },
    mode: 'onChange',
  });

  const [saveIdChecked, setSaveIdChecked] = useState(false);
  const [autoLoginChecked, setAutoLoginChecked] = useState(false);

  // 저장된 아이디 불러오기
  useEffect(() => {
    const savedId = getSavedId();
    const autoLogin = isAutoLoginEnabled();

    if (savedId) {
      form.setValue('id', savedId);
      setSaveIdChecked(true);
    }

    if (autoLogin) {
      setAutoLoginChecked(true);
      // 자동 로그인이 체크되어 있으면 아이디 저장도 자동으로 체크
      if (savedId) {
        setSaveIdChecked(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { mutate, isPending, dialogState, setDialogState } = useSignIn(
    callbackUrl || undefined,
    saveIdChecked,
    autoLoginChecked
  );
  // const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const onSubmit = (data: SignInFormType) => {
    mutate(data);
  };

  const handleSaveIdChange = (checked: boolean) => {
    setSaveIdChecked(checked);
    if (!checked) {
      // 아이디 저장 해제 시 저장된 아이디 삭제
      removeSavedId();
      // 아이디 저장이 해제되면 자동 로그인도 해제
      if (autoLoginChecked) {
        setAutoLoginChecked(false);
        removeAutoLogin();
      }
    }
  };

  const handleAutoLoginChange = (checked: boolean) => {
    setAutoLoginChecked(checked);
    if (checked) {
      // 자동 로그인 체크 시 아이디 저장도 자동으로 체크
      setSaveIdChecked(true);
    } else {
      // 자동 로그인 해제
      removeAutoLogin();
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <form
        id="form-sign-in"
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        <FieldSet>
          <FieldLegend className="text-h3 text-center mb-16">로그인</FieldLegend>
          <FieldGroup>
            <div className="grid grid-cols-1 gap-4">
              <Controller
                name="id"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name} className="sr-only">
                      아이디<span className="text-primary">*</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      type="text"
                      placeholder="아이디"
                      aria-required="true"
                      maxLength={32}
                    />
                    <div className="h-6">
                      {fieldState.invalid && <FieldError>{fieldState.error?.message}</FieldError>}
                    </div>
                  </Field>
                )}
              />
              <Controller
                name="pwd"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name} className="sr-only">
                      비밀번호<span className="text-primary">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <Input
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        type={isVisible ? 'text' : 'password'}
                        placeholder="비밀번호"
                        aria-required="true"
                        className="pr-16"
                        maxLength={32}
                      />
                      <Button
                        variant="ghost"
                        type="button"
                        size="icon"
                        onClick={() => setIsVisible((prevState) => !prevState)}
                        className="text-muted-foreground focus-visible:ring-ring/50 absolute top-1/2 -translate-y-1/2 right-4 rounded-l-none hover:bg-transparent"
                      >
                        {isVisible ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                        <span className="sr-only">
                          {isVisible ? 'Hide password' : 'Show password'}
                        </span>
                      </Button>
                    </div>

                    <div className="h-6">
                      {fieldState.invalid && <FieldError>{fieldState.error?.message}</FieldError>}
                    </div>
                  </Field>
                )}
              />
            </div>
            <Field className="flex justify-center">
              <Button
                type="submit"
                form="form-sign-in"
                className="w-fit px-20 py-12 text-2xl font-bold rounded-2xl"
                disabled={isPending} // 훅의 로딩 상태 사용
              >
                로그인
                {/* {isPending ? '로그인 중...' : '로그인'} */}
              </Button>
            </Field>
          </FieldGroup>
        </FieldSet>
      </form>

      <div className="flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <Checkbox id="save-id" checked={saveIdChecked} onCheckedChange={handleSaveIdChange} />
          <label
            htmlFor="save-id"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
          >
            아이디 저장
          </label>
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="auto-login"
            checked={autoLoginChecked}
            onCheckedChange={handleAutoLoginChange}
            disabled={!saveIdChecked}
          />
          <label
            htmlFor="auto-login"
            className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
              !saveIdChecked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            자동 로그인
          </label>
        </div>
      </div>

      <CustomAlertDialog
        open={dialogState.open}
        onOpenChange={(open) => setDialogState((prev) => ({ ...prev, open }))}
        title={dialogState.title}
        description={dialogState.description}
        {...(dialogState.onConfirm && { onConfirm: dialogState.onConfirm })}
      />
    </div>
  );
}
