'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SignUpFormType, SignUpSchema } from '@/schemas/auth.schemas';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { CustomAlertDialog } from '@/components/common/AlertDialog';
import { useSignUp } from '@/app/[locale]/(auth)/sign-up/_lib/hooks/useSignUp';

export function SignUpForm() {
  // const t = useTranslations('Auth');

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
    formState: { errors, isSubmitting },
    getValues,
    setError,
    watch,
    trigger,
  } = useForm<SignUpFormType>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: { // 초기값 설정
      id: '',
      pwd: '',
      confirmPwd: '',
      name: '',
      hp: '',
      email: '',
    },
    mode: 'onTouched', 
  });
  
  // =======================
  // LIFECYCLE & HANDLERS
  // =======================

  // 입력 필드 변경 시 확인 플래그 초기화
  // ID, Email 필드 수정 시, 다시 중복 체크 하도록 flag = false
  useEffect(() => {
    const subscription = watch((value, { name }: { name?: keyof SignUpFormType }) => {
        if (name === 'id' && isIdConfirmed) setIsIdConfirmed(false);
        if (name === 'email' && isEmailConfirmed) setIsEmailConfirmed(false);
    });
    return () => subscription.unsubscribe();
  }, [watch, isIdConfirmed, isEmailConfirmed, setIsIdConfirmed, setIsEmailConfirmed]);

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
    signUp(submitData as any);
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
    if(email) checkEmail(email);
  }

  const isSubmitDisabled = isSigningUp || isSubmitting || !isIdConfirmed || !isEmailConfirmed;

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        <div>
          <label htmlFor="privacy">개인정보처리방침</label>
          <input {...register('privacy')} id="privacy" type="checkbox" />
          {errors.privacy && <div className="error-msg">{errors.privacy.message}</div>}
        </div>
        <div>
          <label htmlFor="terms">이용약관</label>
          <input {...register('terms')} id="terms" type="checkbox" />
          {errors.terms && <div className="error-msg">{errors.terms.message}</div>}
        </div>
        <div>
          <label htmlFor="userId">아이디</label>
          <input {...register('id')} id="userId" type="text" />
          <button type="button" onClick={handleCheckId} disabled={isCheckingId}>
            {isCheckingId ? '확인 중...' : '중복확인'}
          </button>
          {errors.id && <div className="error-msg">{errors.id.message}</div>}
        </div>
        <div>
          <label htmlFor="password">비밀번호</label>
          <input {...register('pwd')} id="password" type="password" />
          {errors.pwd && <div className="error-msg">{errors.pwd.message}</div>}
        </div>
        <div>
          <label htmlFor="passwordConfirm">비밀번호 확인</label>
          <input {...register('confirmPwd')} id="passwordConfirm" type="password" />
          {errors.confirmPwd && <div className="error-msg">{errors.confirmPwd.message}</div>}
        </div>
        <div>
          <label htmlFor="userName">이름</label>
          <input {...register('name')} id="userName" type="text" />
          {errors.name && <div className="error-msg">{errors.name.message}</div>}
        </div>
        <div>
          <label htmlFor="phone">휴대폰 번호</label>
          <input {...register('hp')} id="phone" type="text" />
          {errors.hp && <div className="error-msg">{errors.hp.message}</div>}
        </div>
        <div>
          <label htmlFor="email">이메일</label>
          <input {...register('email')} id="email" type="email" />
          <button type="button" onClick={handleCheckEmail} disabled={isCheckingEmail}>
            {isCheckingEmail ? '확인 중...' : '중복확인'}
          </button>
          <p>이메일은 아이디/비밀번호 찾기시에만 사용됩니다.</p>
          {errors.email && <div className="error-msg">{errors.email.message}</div>}
        </div>
        <button type="submit" disabled={isSubmitDisabled}>
          회원가입
          {/* {isSigningUp ? '가입 중...' : '회원가입'} */}
        </button>
      </form>
      <CustomAlertDialog
        open={dialogState.open}
        onOpenChange={(open) => setDialogState((prev) => ({ ...prev, open }))}
        title={dialogState.title}
        description={dialogState.description}
        {...(dialogState.onConfirm && { onConfirm: dialogState.onConfirm })}
      />
    </>
  );
}