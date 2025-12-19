'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SignUpFormType, SignUpSchema } from '@/schemas/auth.schemas';
import { useEffect, useState } from 'react';
// import { useTranslations } from 'next-intl';
import { CustomAlertDialog } from '@/components/common/AlertDialog';
import { useSignUp } from '@/app/[locale]/(auth)/sign-up/_lib/hooks/useSignUp';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import PrivacyDialog from '@/components/dialog/PrivacyDialog';
import { Check, ChevronRightIcon, EyeIcon, EyeOffIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import TermsDialog from '@/components/dialog/TermsDialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import FullRoundedButton from '@/components/common/FullRoundedButton';
import { Spinner } from '@/components/ui/spinner';

export function SignUpForm() {
  // const t = useTranslations('Auth');

  const [step, setStep] = useState<number>(1); // 단계 관리 (1: 약관동의, 2: 정보입력)

  const {
    signUp,
    isSigningUp,
    checkId,
    isCheckingId,
    isIdConfirmed,
    setIsIdConfirmed,
    checkEmail,
    isCheckingEmail,
    isEmailConfirmed,
    setIsEmailConfirmed,
    dialogState,
    setDialogState,
  } = useSignUp();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    getValues,
    setError,
    setValue,
    watch,
    trigger,
  } = useForm<SignUpFormType>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      // 초기값 설정
      id: '',
      pwd: '',
      confirmPwd: '',
      name: '',
      hp: '',
      email: '',
      privacy: false,
      terms: false,
    },
    mode: 'onTouched',
  });

  // =======================
  // WATCHERS & EFFECT
  // =======================

  // 약관 동의 상태 감지
  const isPrivacyChecked = watch('privacy');
  const isTermsChecked = watch('terms');
  const isAllChecked = isPrivacyChecked && isTermsChecked;

  // 입력 필드 변경 시 확인 플래그 초기화
  // ID, Email 필드 수정 시, 다시 중복 체크 하도록 flag = false
  useEffect(() => {
    const subscription = watch((value, { name }: { name?: keyof SignUpFormType }) => {
      if (name === 'id' && isIdConfirmed) setIsIdConfirmed(false);
      if (name === 'email' && isEmailConfirmed) setIsEmailConfirmed(false);
    });
    return () => subscription.unsubscribe();
  }, [watch, isIdConfirmed, isEmailConfirmed, setIsIdConfirmed, setIsEmailConfirmed]);

  // 비밀번호 보기 상태 관리
  const [isVisiblePwd, setIsVisiblePwd] = useState(false);
  const [isVisibleConfirmPwd, setIsVisibleConfirmPwd] = useState(false);

  // =======================
  // HANDLERS
  // =======================

  // 전체 동의 핸들러
  const handleAllAgree = (checked: boolean | string) => {
    const isChecked = checked === true;
    // 두 필드를 동시에 업데이트하고 검증
    setValue('privacy', isChecked, { shouldValidate: true });
    setValue('terms', isChecked, { shouldValidate: true });
  };

  // 다음 단계로 이동
  const handleNextStep = async () => {
    // 약관 필드만 유효성 검사 실행
    const isValid = await trigger(['privacy', 'terms']);
    if (isValid) {
      setStep(2);
    }
  };

  // 최종 제출 (2단계에서 실행)
  const onSubmit = (data: SignUpFormType) => {
    if (!isIdConfirmed) {
      setError('id', { type: 'manual', message: '아이디 중복확인을 완료해주세요.' });
      return;
    } else if (!isEmailConfirmed) {
      setError('email', { type: 'manual', message: '이메일 중복확인을 완료해주세요.' });
      return;
    }
    // 서버로 보내기 전 불필요한 필드 제거
    const { confirmPwd, privacy, terms, ...submitData } = data;
    signUp(submitData as SignUpFormType);
  };

  // 중복 확인 버튼 클릭
  const handleCheckId = () => {
    const id = getValues('id');
    trigger('id');
    if (errors.id?.message) return;
    if (id) checkId(id);
  };

  const handleCheckEmail = () => {
    const email = getValues('email');
    trigger('email');
    if (errors.email?.message) return;
    if (email) checkEmail(email);
  };

  // 회원가입 버튼 비활성화 조건
  const isSubmitDisabled = !isValid || !isIdConfirmed || !isEmailConfirmed;

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-10">
        {step === 1 && (
          <>
            <div>
              <div className="flex flex-col gap-3 mb-12">
                <span className="text-sm font-medium text-primary">STEP1.</span>
                <strong className="text-xl font-medium">아래 약관에 동의해주세요.</strong>
              </div>
              <Field>
                <div className="flex justify-between items-center gap-4 mb-2">
                  <FieldLabel htmlFor="SignUpPrivacy">개인정보처리방침</FieldLabel>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        type="button"
                        variant="ghost"
                        className="w-fit text-sm text-[#A3A3A3] p-0 hover:bg-transparent hover:text-primary hover:underline"
                      >
                        약관전체보기
                        <ChevronRightIcon className="size-6" />
                      </Button>
                    </DialogTrigger>
                    <PrivacyDialog />
                  </Dialog>
                </div>
                <div
                  className={cn(
                    'flex items-center justify-center gap-2 cursor-pointer',
                    'border rounded-xl p-6 font-medium',
                    isPrivacyChecked
                      ? 'border-primary text-primary'
                      : 'border-[#a3a3a3] text-[#a3a3a3]'
                  )}
                  onClick={() => setValue('privacy', !isPrivacyChecked, { shouldValidate: true })}
                >
                  <input
                    {...register('privacy')}
                    id="SignUpPrivacy"
                    type="checkbox"
                    className="hidden"
                  />
                  <Check className="size-6" />
                  <span>동의합니다.</span>
                </div>
                <FieldError>
                  {errors.privacy && (
                    <div className="error-msg text-center">{errors.privacy.message}</div>
                  )}
                </FieldError>
              </Field>
            </div>
            <Field>
              <div className="flex justify-between items-center gap-4 mb-2">
                <FieldLabel htmlFor="signUpTerms">이용약관</FieldLabel>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      className="w-fit text-sm text-[#A3A3A3] p-0 hover:bg-transparent hover:text-primary hover:underline"
                    >
                      약관전체보기
                      <ChevronRightIcon className="size-6" />
                    </Button>
                  </DialogTrigger>
                  <TermsDialog />
                </Dialog>
              </div>
              <div
                className={cn(
                  'flex items-center justify-center gap-2',
                  'border rounded-xl p-6 font-medium',
                  isTermsChecked ? 'border-primary text-primary' : 'border-[#a3a3a3] text-[#a3a3a3]'
                )}
                onClick={() => setValue('terms', !isTermsChecked, { shouldValidate: true })}
              >
                <input {...register('terms')} id="signUpTerms" type="checkbox" className="hidden" />
                <Check className="size-6" />
                <span>동의합니다.</span>
              </div>
              <FieldError>
                {errors.terms && (
                  <div className="error-msg text-center">{errors.terms.message}</div>
                )}
              </FieldError>
            </Field>

            <Field orientation="horizontal" className="py-8">
              <Checkbox
                id="allAgree"
                checked={!!isAllChecked}
                onCheckedChange={checked => handleAllAgree(checked)}
              />
              <FieldLabel
                htmlFor="allAgree"
                className="flex items-center cursor-pointer select-none"
              >
                전체 동의합니다.
              </FieldLabel>
            </Field>
            <div className="flex justify-center">
              <FullRoundedButton type="button" onClick={handleNextStep}>
                다음
              </FullRoundedButton>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <div className="flex flex-col gap-3 mb-12">
                <span className="text-sm font-medium text-primary">STEP2.</span>
                <strong className="text-xl font-medium">회원정보를 입력해주세요.</strong>
              </div>
              <Field>
                <FieldLabel htmlFor="userId" className="text-sm font-medium">
                  아이디<span className="text-primary">*</span>
                </FieldLabel>
                <div className="flex items-center gap-2">
                  <Input
                    {...register('id')}
                    id="userId"
                    type="text"
                    placeholder="아이디를 입력하세요."
                    aria-required="true"
                    maxLength={32}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    onClick={handleCheckId}
                    disabled={isIdConfirmed}
                    className="bg-[#262626] hover:bg-[#262626]/80 !w-40 h-20 rounded-2xl disabled:bg-primary"
                  >
                    {isCheckingId ? (
                      <Spinner className="size-8" />
                    ) : isIdConfirmed ? (
                      '확인완료'
                    ) : (
                      '중복확인'
                    )}
                  </Button>
                </div>
                <FieldError>
                  {errors.id && <div className="error-msg">{errors.id.message}</div>}
                </FieldError>
              </Field>
            </div>
            <Field>
              <FieldLabel htmlFor="password" className="text-sm font-medium">
                비밀번호<span className="text-primary">*</span>
              </FieldLabel>
              <div className="relative">
                <Input
                  {...register('pwd')}
                  id="password"
                  type={isVisiblePwd ? 'text' : 'password'}
                  className="pr-16"
                  placeholder="영문 대/소문자, 숫자, 특수문자 포함 8자리 이상"
                />
                <Button
                  variant="ghost"
                  type="button"
                  size="icon"
                  onClick={() => setIsVisiblePwd(prevState => !prevState)}
                  className="text-muted-foreground focus-visible:ring-ring/50 absolute top-1/2 -translate-y-1/2 right-4 rounded-l-none hover:bg-transparent"
                >
                  {isVisiblePwd ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                  <span className="sr-only">
                    {isVisiblePwd ? 'Hide password' : 'Show password'}
                  </span>
                </Button>
              </div>
              <FieldError>
                {errors.pwd && <div className="error-msg">{errors.pwd.message}</div>}
              </FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="passwordConfirm" className="text-sm font-medium">
                비밀번호 확인<span className="text-primary">*</span>
              </FieldLabel>
              <div className="relative">
                <Input
                  {...register('confirmPwd')}
                  id="passwordConfirm"
                  type={isVisibleConfirmPwd ? 'text' : 'password'}
                  className="pr-16"
                  placeholder="비밀번호를 한번 더 입력해주세요."
                />
                <Button
                  variant="ghost"
                  type="button"
                  size="icon"
                  onClick={() => setIsVisibleConfirmPwd(prevState => !prevState)}
                  className="text-muted-foreground focus-visible:ring-ring/50 absolute top-1/2 -translate-y-1/2 right-4 rounded-l-none hover:bg-transparent"
                >
                  {isVisibleConfirmPwd ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                  <span className="sr-only">
                    {isVisibleConfirmPwd ? 'Hide password' : 'Show password'}
                  </span>
                </Button>
              </div>
              <FieldError>
                {errors.confirmPwd && <div className="error-msg">{errors.confirmPwd.message}</div>}
              </FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="userName" className="text-sm font-medium">
                이름<span className="text-primary">*</span>
              </FieldLabel>
              <Input
                {...register('name')}
                id="userName"
                type="text"
                placeholder="이름을 입력해주세요."
              />
              <FieldError>
                {errors.name && <div className="error-msg">{errors.name.message}</div>}
              </FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="phone" className="text-sm font-medium">
                휴대폰 번호
              </FieldLabel>
              <Input
                {...register('hp')}
                id="phone"
                type="text"
                placeholder="'-' 없이 숫자만 입력해주세요."
              />
              <FieldError>
                {errors.hp && <div className="error-msg">{errors.hp.message}</div>}
              </FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="email" className="text-sm font-medium">
                이메일
              </FieldLabel>
              <div className="flex items-center gap-2">
                <Input
                  {...register('email')}
                  id="email"
                  type="email"
                  className="flex-1"
                  placeholder="이메일을 입력해주세요."
                />
                <Button
                  type="button"
                  onClick={handleCheckEmail}
                  disabled={isEmailConfirmed}
                  className="bg-[#262626] hover:bg-[#262626]/80 !w-40 h-20 rounded-2xl disabled:bg-primary"
                >
                  {isCheckingEmail ? (
                    <Spinner className="size-8" />
                  ) : isEmailConfirmed ? (
                    '확인완료'
                  ) : (
                    '중복확인'
                  )}
                </Button>
              </div>
              <p className="text-sm text-gray-500">
                이메일은 아이디/비밀번호 찾기시에만 사용됩니다.
              </p>
              <FieldError>
                {errors.email && <div className="error-msg">{errors.email.message}</div>}
              </FieldError>
            </Field>
            <Field className="flex-row justify-center items-center gap-4 mt-8">
              <FullRoundedButton type="button" variant="secondary" onClick={() => setStep(1)}>
                이전
              </FullRoundedButton>
              <FullRoundedButton type="submit" disabled={isSubmitDisabled}>
                {isSigningUp ? <Spinner className="size-8" /> : '회원가입'}
              </FullRoundedButton>
            </Field>
          </>
        )}
      </form>
      <CustomAlertDialog
        open={dialogState.open}
        onOpenChange={open => setDialogState(prev => ({ ...prev, open }))}
        title={dialogState.title}
        description={dialogState.description}
        {...(dialogState.onConfirm && { onConfirm: dialogState.onConfirm })}
        variant={dialogState.dialogType ?? 'default'}
      />
    </>
  );
}
