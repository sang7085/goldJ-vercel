'use client';

import './authModal.scss';
import { useAtom } from 'jotai';
import { authModalAtom } from '@/stores/uiAtoms';
import { useEffect, useState } from 'react';
import LoginContent from '../../sign-in/loginContent/LoginContent';
import FindIdContent from '../../findId/findIdContent/FindIdContent';
import FindIdSuccess from '../../findId/findIdSuccess/FindIdSuccess';
import SignUpStep1 from '../../sign-up/signUpStep/SignUpStep1';
import SignUpStep2 from '../../sign-up/signUpStep/SignUpStep2';
import AuthAlert from '../authAlert/authAlert';
import AuthFooter from '../authFooter/authFooter';
import Image from 'next/image';

// auth step
const authStep = {
  login: {
    title: '로그인',
    align: 'center',
    footer: null,
    signUpStep: null,
  },
  'find-id': {
    title: '회원정보를 입력해주세요.',
    align: 'left',
    footer: 'type1',
    signUpStep: null,
  },
  'find-id-success': {
    title: '아이디를 확인해주세요.',
    align: 'left',
    footer: 'type2',
    signUpStep: null,
  },
  'sign-up-step1': {
    title: '아래 약관에 동의해주세요.',
    align: 'left',
    footer: 'type1',
    signUpStep: 'STEP1',
  },
  'sign-up-step2': {
    title: '회원정보를 입력해주세요.',
    align: 'left',
    footer: 'type2',
    signUpStep: 'STEP2',
  },
  'auth-alert': {
    title: null,
    align: 'left',
    footer: 'type1',
    signUpStep: null,
  },
} as const;

// alert 종류
type AlertType = 'temporary-password' | 'id-success' | "id-fail" | "email-success" | "email-fail" | 'sign-up-complete' | 'find-id-fail';

export default function AuthModal() {
  // const [modal, setModal] = useAtom(authModalAtom);
  const [isAuthOpen, setAuthOpen] = useAtom(authModalAtom);

  // Step 컴포넌트 분리 처음은 login으로
  const [step, setStep] = useState<
    'login' | 'find-id' | 'find-id-success' | 'sign-up-step1' | 'sign-up-step2' | 'auth-alert'
  >('login');

  // ID 찾기 성공 / 실패
  const handleFindIdClick = () => {
    // 지금은 무조건 성공 화면만
    setStep('find-id-success');
  };

  // authStep에서 동적으로 클래스 들어가야 할 때
  const { title, align, footer, signUpStep } = authStep[step];

  // alertType 폼 관려
  const [alertType, setAlertType] = useState<AlertType | null>(null);
  const openAuthAlert = (type: AlertType) => {
    setAlertType(type);
    setStep('auth-alert');
  };

  // alert 확인 버튼 눌렀을 때 닫기
  const closeAuthModal = () => {
    setAlertType(null);
    setStep('login');
    setAuthOpen(false);
  };

  // 모달 열릴 때마다 step 초기화
  useEffect(() => {
    if (isAuthOpen) {
      setStep('login');
    }
  }, [isAuthOpen]);

  // 회원가입 step2 중복확인 눌렀을 때 input 초기화 방지
  const [signUpStep2Form, setSignUpStep2Form] = useState({
    id: '',
    password: '',
    passwordConfirm: '',
    name: '',
    num: '',
    email: '',
  });

  // 회원가입 모두 체크 되었을 때 넘어가게
  const [signUpAgree, setSignUpAgree] = useState({
    privacy: false,
    terms: false,
  });
  const isSignUpStep1Valid = signUpAgree.privacy && signUpAgree.terms;

  if (!isAuthOpen) return null;

  return (
    <div className="auth-modal">
      <div
        className={`auth-wrap lenis-ignore ${step === 'auth-alert' ? 'is-alert' : ''} ${step === 'sign-up-step1' ? 'is-sign-up' : ''} ${step === 'sign-up-step2' ? 'is-sign-up2' : ''}`}
      >
        <div className="auth-head">
          <button className="close" onClick={() => setAuthOpen(false)}>
            <Image src="/images/icons/icon-modal-close.svg" alt="" width={24} height={24} />
          </button>
          <div className="auth-step">{signUpStep}</div>
          <div className={`auth-tit ${align === 'center' ? 'center' : ''}`}>{title}</div>
        </div>

        <div className="auth-body">
          {step === 'login' && <LoginContent setStep={setStep} />}
          {step === 'find-id' && <FindIdContent setStep={setStep} />}
          {step === 'find-id-success' && <FindIdSuccess setStep={setStep} />}
          {step === 'sign-up-step1' && (
            <SignUpStep1 agree={signUpAgree} setAgree={setSignUpAgree} />
          )}
          {step === 'sign-up-step2' && (
            <SignUpStep2
              form={signUpStep2Form}
              setForm={setSignUpStep2Form}
              openAuthAlert={openAuthAlert}
            />
          )}
          {step === 'auth-alert' && alertType && <AuthAlert type={alertType} />}
        </div>

        {footer && (
          <div className={`auth-footer`}>
            <div className={`btn-wrap ${footer}`}>
              <AuthFooter
                step={step}
                setStep={setStep}
                alertType={alertType}
                onFindIdClick={handleFindIdClick}
                openAuthAlert={openAuthAlert}
                onCloseModal={closeAuthModal}
                signUpStep1Valid={isSignUpStep1Valid}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
