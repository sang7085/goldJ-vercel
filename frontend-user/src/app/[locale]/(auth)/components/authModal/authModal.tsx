'use client';

import './authModal.scss';
import { useAtom } from 'jotai';
import { authModalAtom } from '@/stores/uiAtoms';
import { useEffect, useState, useRef, useCallback } from 'react';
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

  // ID 찾기 성공 결과 저장
  const [foundId, setFoundId] = useState<string>('');
  // ID 찾기 시 입력한 정보 저장 (비밀번호 찾기에 사용)
  const [findIdFormData, setFindIdFormData] = useState<{ name: string; hp: string; email: string } | null>(null);
  const findIdContentRef = useRef<{ handleFindId: () => void } | null>(null);
  
  const handleFindIdClick = () => {
    // FindIdContent의 handleFindId 함수 호출
    if (findIdContentRef.current) {
      findIdContentRef.current.handleFindId();
    }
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

  // 모달 열릴 때마다 step 초기화 및 상태 초기화
  useEffect(() => {
    if (isAuthOpen) {
      setStep('login');
      setFoundId('');
      setFindIdFormData(null);
      setAlertType(null);
      setIsSignUpStep2Valid(false);
      setIdChecked(false);
      setEmailChecked(false);
      // 회원가입 폼 초기화
      setSignUpStep2Form({
        id: '',
        password: '',
        passwordConfirm: '',
        name: '',
        num: '',
        email: '',
      });
      setSignUpAgree({
        privacy: false,
        terms: false,
      });
    }
  }, [isAuthOpen]);

  // sign-up-step2로 이동할 때 중복확인 상태는 유지 (모달 알림 후 돌아올 때 상태 유지)
  // idChecked와 emailChecked가 변경될 때마다 유효성 검사는 위의 useEffect에서 처리됨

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
  
  // 회원가입 Step2 중복확인 완료 여부
  const [isSignUpStep2Valid, setIsSignUpStep2Valid] = useState(false);
  // 중복확인 상태를 authModal에서 관리 (컴포넌트 언마운트 시 상태 유지)
  const [idChecked, setIdChecked] = useState(false);
  const [emailChecked, setEmailChecked] = useState(false);

  // 중복확인 상태 변경 핸들러
  const handleIdCheckedChange = useCallback((checked: boolean) => {
    setIdChecked(checked);
  }, []);

  const handleEmailCheckedChange = useCallback((checked: boolean) => {
    setEmailChecked(checked);
  }, []);

  // idChecked나 emailChecked가 변경될 때마다 유효성 검사
  useEffect(() => {
    setIsSignUpStep2Valid(idChecked && emailChecked);
  }, [idChecked, emailChecked]);

  // onValidationChange를 useCallback으로 메모이제이션하여 안정적인 참조 유지
  const handleValidationChange = useCallback((isValid: boolean) => {
    console.log('authModal handleValidationChange:', isValid);
    setIsSignUpStep2Valid(isValid);
  }, []);

  if (!isAuthOpen) return null;

  return (
    <div className="auth-modal">
      <div
        className={`auth-wrap lenis-ignore ${step === 'auth-alert' ? 'is-alert' : ''} ${step === 'sign-up-step1' ? 'is-sign-up' : ''} ${step === 'sign-up-step2' ? 'is-sign-up2' : ''}`}
      >
        <div className="auth-head">
          <button className="close" onClick={() => setAuthOpen(false)}>
            <Image src="/images/icons/icon-modal-close.svg" alt="" width={24} height={24} quality={90} />
          </button>
          <div className="auth-step">{signUpStep}</div>
          <div className={`auth-tit ${align === 'center' ? 'center' : ''}`}>{title}</div>
        </div>

        <div className="auth-body">
          {step === 'login' && <LoginContent setStep={setStep} />}
          {step === 'find-id' && (
            <FindIdContent
              ref={findIdContentRef}
              setStep={setStep}
              openAuthAlert={openAuthAlert}
              onFindIdSuccess={(id, formData) => {
                setFoundId(id);
                setFindIdFormData(formData);
                setStep('find-id-success');
              }}
            />
          )}
          {step === 'find-id-success' && <FindIdSuccess setStep={setStep} foundId={foundId} />}
          {step === 'sign-up-step1' && (
            <SignUpStep1 agree={signUpAgree} setAgree={setSignUpAgree} />
          )}
          {step === 'sign-up-step2' && (
            <SignUpStep2
              form={signUpStep2Form}
              setForm={setSignUpStep2Form}
              openAuthAlert={openAuthAlert}
              onValidationChange={handleValidationChange}
              idChecked={idChecked}
              emailChecked={emailChecked}
              onIdCheckedChange={handleIdCheckedChange}
              onEmailCheckedChange={handleEmailCheckedChange}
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
                onSignUp={async () => {
                  // 중복확인 완료 여부 확인
                  console.log('onSignUp - isSignUpStep2Valid:', isSignUpStep2Valid);
                  if (!isSignUpStep2Valid) {
                    alert('아이디와 이메일 중복확인을 완료해주세요.');
                    return;
                  }

                  // 회원가입 API 호출
                  try {
                    const { signUp } = await import('@/lib/api/user');
                    const { SignUpSchema } = await import('@/schemas/auth.schemas');
                    
                    // Zod 스키마 검증
                    const validated = SignUpSchema.safeParse({
                      id: signUpStep2Form.id,
                      pwd: signUpStep2Form.password,
                      confirmPwd: signUpStep2Form.passwordConfirm,
                      name: signUpStep2Form.name,
                      hp: signUpStep2Form.num,
                      email: signUpStep2Form.email,
                      privacy: signUpAgree.privacy,
                      terms: signUpAgree.terms,
                    });

                    if (!validated.success) {
                      // Zod 검증 실패 시 중복확인 상태는 유지하고 에러만 표시
                      const errorMessage = validated.error.issues[0]?.message || '입력 정보를 확인해주세요.';
                      alert(errorMessage);
                      return;
                    }

                    const response = await signUp(validated.data);
                    if (response.success && response.data) {
                      // 회원가입 성공 시 토큰 저장 및 자동 로그인 처리
                      if (response.data.accessToken) {
                        localStorage.setItem('user-auth.session-token', response.data.accessToken);
                        localStorage.setItem('user-auth.user', JSON.stringify(response.data.user));
                        // 페이지 새로고침으로 인증 상태 업데이트
                        window.location.reload();
                      } else {
                        // 토큰이 없는 경우 모달 알림 표시
                        openAuthAlert('sign-up-complete');
                      }
                    } else {
                      alert(response.message || '회원가입에 실패했습니다.');
                    }
                  } catch (error) {
                    console.error('Sign up error:', error);
                    alert('회원가입 중 오류가 발생했습니다.');
                  }
                }}
                onFindPwd={async () => {
                  // 비밀번호 찾기 API 호출
                  if (!foundId || !findIdFormData) {
                    alert('아이디 찾기를 먼저 완료해주세요.');
                    return;
                  }

                  try {
                    const { findPwd } = await import('@/lib/api/user');
                    
                    const response = await findPwd({
                      id: foundId,
                      name: findIdFormData.name,
                      hp: findIdFormData.hp,
                      email: findIdFormData.email,
                    });

                    if (response.success && response.data) {
                      // alert(response.data.message || '임시 비밀번호가 이메일로 발송되었습니다.');
                      openAuthAlert('temporary-password');
                    } else {
                      alert(response.message || '비밀번호 찾기에 실패했습니다.');
                    }
                  } catch (error) {
                    console.error('Find password error:', error);
                    alert('비밀번호 찾기 중 오류가 발생했습니다.');
                  }
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
