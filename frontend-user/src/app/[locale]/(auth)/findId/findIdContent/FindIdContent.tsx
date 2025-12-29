'use client';

import { useState, useImperativeHandle, forwardRef } from 'react';
import Image from 'next/image';
import { findId } from '@/lib/api/user';

type Step = 'login' | 'find-id' | 'find-id-success' | 'sign-up-step1' | 'sign-up-step2' | 'auth-alert';
type AlertType = 'temporary-password' | 'id-success' | "id-fail" | "email-success" | "email-fail" | 'sign-up-complete' | 'find-id-fail';

export interface FindIdContentHandle {
  handleFindId: () => void;
}

const FindIdContent = forwardRef<FindIdContentHandle, {
  setStep: (s: Step) => void;
  openAuthAlert?: (type: AlertType) => void;
  onFindIdSuccess?: (id: string, formData: { name: string; hp: string; email: string }) => void;
}>(({ setStep, openAuthAlert, onFindIdSuccess }, ref) => {
  const [name, setName] = useState('');
  const [hp, setHp] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    name: false,
    phone: false,
    email: false,
  });

  const handleFindId = async () => {
    // 유효성 검사
    if (!name.trim()) {
      setErrors({ name: true, phone: false, email: false });
      return;
    }
    if (!hp.trim() || hp.replace(/[^0-9]/g, '').length < 10) {
      setErrors({ name: false, phone: true, email: false });
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrors({ name: false, phone: false, email: true });
      return;
    }

    setIsLoading(true);
    setErrors({ name: false, phone: false, email: false });

    try {
      const response = await findId({
        name: name.trim(),
        hp: hp.replace(/[^0-9]/g, ''),
        email: email.trim(),
      });

      if (response.success && response.data) {
        // 아이디 찾기 성공
        if (onFindIdSuccess) {
          onFindIdSuccess(response.data.id, {
            name: name.trim(),
            hp: hp.replace(/[^0-9]/g, ''),
            email: email.trim(),
          });
        }
        setStep('find-id-success');
      } else {
        // 아이디 찾기 실패 - 모달 알림 사용
        if (openAuthAlert) {
          openAuthAlert('find-id-fail');
        } else {
          alert(response.message || '일치하는 회원 정보를 찾을 수 없습니다.');
        }
        setErrors({ name: true, phone: true, email: true });
      }
    } catch (error) {
      console.error('Find ID error:', error);
      // 네트워크 에러 등은 alert 사용
      alert('아이디 찾기 중 오류가 발생했습니다.');
      setErrors({ name: true, phone: true, email: true });
    } finally {
      setIsLoading(false);
    }
  };

  // ref를 통해 handleFindId 함수 노출
  useImperativeHandle(ref, () => ({
    handleFindId,
  }));

  return (
    <div className="find-id-content">
      {/* 이름 */}
      <div className={`inp-con ${errors.name ? 'error' : ''}`}>
        <div className="tit-wrap">
          <label htmlFor="login-name">
            이름<span className="important">*</span>
          </label>
        </div>
        <div className="inp-wrap">
          <input
            id="login-name"
            placeholder="이름을 입력하세요."
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isLoading}
          />
        </div>
      </div>
      {errors.name && <p className="error-txt">이름이 올바르지 않습니다.</p>}
      {/* 휴대폰 번호 */}
      <div className={`inp-con ${errors.phone ? 'error' : ''}`}>
        <div className="tit-wrap">
          <label htmlFor="login-num">
            휴대폰 번호<span className="important">*</span>
          </label>
        </div>
        <div className="inp-wrap">
          <input
            id="login-num"
            onChange={(e) => {
              const value = e.target.value.replace(/[^0-9]/g, '');
              setHp(value);
            }}
            placeholder="숫자만 입력하세요."
            value={hp}
            disabled={isLoading}
          />
        </div>
      </div>
      {errors.phone && <p className="error-txt">휴대폰 번호를 확인해주세요.</p>}
      {/* 이메일 */}
      <div className={`inp-con ${errors.email ? 'error' : ''}`}>
        <div className="tit-wrap">
          <label htmlFor="login-email">
            이메일<span className="important">*</span>
          </label>
        </div>
        <div className="inp-wrap">
          <input
            id="login-email"
            placeholder="이메일 형식으로 입력해주세요."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />
        </div>
      </div>
      {errors.email && <p className="error-txt">이메일형식이 올바르지 않습니다.</p>}
    </div>
  );
});

FindIdContent.displayName = 'FindIdContent';

export default FindIdContent;
