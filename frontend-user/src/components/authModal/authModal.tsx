'use client';

import './authModal.scss';
import { useAtom } from 'jotai';
import { modalAtom } from '@/stores/uiAtoms';
import { useEffect, useState } from 'react';
import LoginContent from '../loginContent/LoginContent';
import FindIdContent from '../findIdContent/FindIdContent';
import FindIdSuccess from '../findIdSuccess/FindIdSuccess';
import AuthAlert from '../authAlert/authAlert';
import AuthFooter from '../authFooter/authFooter';
import Image from 'next/image';

const authStep = {
  login: {
    title: '로그인',
    align: 'center',
    footer: null,
  },
  'find-id': {
    title: '회원정보를 입력해주세요.',
    align: 'left',
    footer: 'type1',
  },
  'find-id-success': {
    title: '아이디를 확인해주세요.',
    align: 'left',
    footer: 'type2',
  },
  'sign-up': {
    title: '아래 약관에 동의해주세요.',
    align: 'left',
    footer: 'type1',
  },
  'auth-alert': {
    title: null,
    align: 'left',
    footer: 'type1',
  },
} as const;

type AlertType = 'temporary-password' | 'email-duplicate' | 'simple-info' | "find-id-fail";

export default function AuthModal() {
  const [modal, setModal] = useAtom(modalAtom);

  // Step 컴포넌트 분리 처음은 login으로 
  const [step, setStep] = useState<
    'login' | 'find-id' | 'find-id-success' | 'sign-up' | 'auth-alert'
  >('login');

  // ID 찾기 성공 / 실패
  const handleFindIdClick = () => {
    // 지금은 무조건 성공 화면만
    setStep('find-id-success');
  };

  // authStep에서 동적으로 클래스 들어가야 할 때
  const { title, align, footer } = authStep[step];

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
    setModal(null);
  };

  // 모달 열릴 때마다 step 초기화
  useEffect(() => {
    if (modal === 'auth') {
      setStep('login');
    }
  }, [modal]);

  useEffect(() => {
    if (modal === 'auth') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [modal]);

  if (modal !== 'auth') return null;

  return (
    <div className="auth-modal">
      <div className={`auth-wrap ${step === 'auth-alert' ? 'is-alert' : ''}`}>
        <div className="auth-head">
          <button className="close" onClick={() => setModal(null)}>
            <Image src="/images/icons/icon-modal-close.svg" alt="" width={24} height={24} />
          </button>
          <div className={`auth-tit ${align === 'center' ? 'center' : ''}`}>{title}</div>
        </div>

        <div className="auth-body">
          {step === 'login' && <LoginContent setStep={setStep} />}
          {step === 'find-id' && <FindIdContent setStep={setStep} />}
          {step === 'find-id-success' && <FindIdSuccess setStep={setStep} />}
          {step === 'auth-alert' && alertType && <AuthAlert type={alertType} />}
        </div>

        {footer && (
          <div className={`auth-footer`}>
            <div className={`btn-wrap ${footer}`}>
              <AuthFooter step={step} setStep={setStep} alertType={alertType} onFindIdClick={handleFindIdClick} openAuthAlert={openAuthAlert} onCloseModal={closeAuthModal} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
