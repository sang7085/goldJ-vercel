'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { checkIdAvailability, checkEmailAvailability } from '@/lib/api/user';

// alert 공통팝업
type Step =
  | 'login'
  | 'find-id'
  | 'find-id-success'
  | 'sign-up-step1'
  | 'sign-up-step2'
  | 'auth-alert';

type AlertType = 'temporary-password' | 'id-success' | 'id-fail' | "email-success" | "email-fail" | 'sign-up-complete' | 'find-id-fail';

export default function SignUpStep2({
  form,
  setForm,
  openAuthAlert,
  onValidationChange,
  idChecked: externalIdChecked,
  emailChecked: externalEmailChecked,
  onIdCheckedChange,
  onEmailCheckedChange,
}: {
  form: {
    id: string;
    password: string;
    passwordConfirm: string;
    name: string;
    num: string;
    email: string;
  };
  setForm: React.Dispatch<React.SetStateAction<typeof form>>;
  openAuthAlert: (type: AlertType) => void;
  onValidationChange?: (isValid: boolean) => void;
  idChecked?: boolean;
  emailChecked?: boolean;
  onIdCheckedChange?: (checked: boolean) => void;
  onEmailCheckedChange?: (checked: boolean) => void;
}) {
  const [errors, setErrors] = useState({
    id: false,
    password: false,
    passwordConfirm: false,
    name: false,
    num: false,
    email: false,
  });
  const [isCheckingId, setIsCheckingId] = useState(false);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  
  // 외부에서 상태를 관리하는 경우 외부 상태 사용, 아니면 내부 상태 사용
  const [internalIdChecked, setInternalIdChecked] = useState(false);
  const [internalEmailChecked, setInternalEmailChecked] = useState(false);
  
  const idChecked = externalIdChecked !== undefined ? externalIdChecked : internalIdChecked;
  const emailChecked = externalEmailChecked !== undefined ? externalEmailChecked : internalEmailChecked;

  const setIdChecked = (checked: boolean) => {
    if (onIdCheckedChange) {
      onIdCheckedChange(checked);
    } else {
      setInternalIdChecked(checked);
    }
  };

  const setEmailChecked = (checked: boolean) => {
    if (onEmailCheckedChange) {
      onEmailCheckedChange(checked);
    } else {
      setInternalEmailChecked(checked);
    }
  };

  // 중복확인 완료 여부를 부모에게 알림
  useEffect(() => {
    if (onValidationChange) {
      const isValid = idChecked && emailChecked;
      console.log('SignUpStep2 validation check:', { idChecked, emailChecked, isValid });
      onValidationChange(isValid);
    }
  }, [idChecked, emailChecked, onValidationChange]);

  const handleCheckId = async () => {
    if (!form.id.trim()) {
      alert('아이디를 입력해주세요.');
      setErrors((prev) => ({ ...prev, id: true }));
      return;
    }

    setIsCheckingId(true);
    setErrors((prev) => ({ ...prev, id: false }));

    try {
      const response = await checkIdAvailability(form.id.trim());
      if (response.success && response.data) {
        if (response.data.available) {
          setIdChecked(true);
          openAuthAlert('id-success');
          // useEffect에서 자동으로 상태 업데이트됨
        } else {
          setIdChecked(false);
          openAuthAlert('id-fail');
          // useEffect에서 자동으로 상태 업데이트됨
        }
      } else {
        // API 에러는 모달이 없으므로 alert 사용
        alert(response.message || '아이디 중복 확인에 실패했습니다.');
        setErrors((prev) => ({ ...prev, id: true }));
      }
    } catch (error) {
      console.error('Check ID error:', error);
      // 네트워크 에러는 모달이 없으므로 alert 사용
      alert('아이디 중복 확인 중 오류가 발생했습니다.');
      setErrors((prev) => ({ ...prev, id: true }));
    } finally {
      setIsCheckingId(false);
    }
  };

  const handleCheckEmail = async () => {
    if (!form.email.trim() || !form.email.includes('@')) {
      // 모달이 없으므로 alert 사용
      alert('올바른 이메일 형식을 입력해주세요.');
      setErrors((prev) => ({ ...prev, email: true }));
      return;
    }

    setIsCheckingEmail(true);
    setErrors((prev) => ({ ...prev, email: false }));

    try {
      const response = await checkEmailAvailability(form.email.trim());
      if (response.success && response.data) {
        if (response.data.available) {
          setEmailChecked(true);
          openAuthAlert('email-success');
          // useEffect에서 자동으로 업데이트됨
        } else {
          setEmailChecked(false);
          openAuthAlert('email-fail');
          // useEffect에서 자동으로 업데이트됨
        }
      } else {
        // API 에러는 모달이 없으므로 alert 사용
        alert(response.message || '이메일 중복 확인에 실패했습니다.');
        setErrors((prev) => ({ ...prev, email: true }));
      }
    } catch (error) {
      console.error('Check Email error:', error);
      // 네트워크 에러는 모달이 없으므로 alert 사용
      alert('이메일 중복 확인 중 오류가 발생했습니다.');
      setErrors((prev) => ({ ...prev, email: true }));
    } finally {
      setIsCheckingEmail(false);
    }
  };

  return (
    <div className="find-id-content">
      {/* 아이디 */}
      <div className={`inp-con id-inp ${errors.id ? 'error' : ''}`}>
        <div className="tit-wrap">
          <label htmlFor="inp-login-id">
            아이디<span className="important">*</span>
          </label>
        </div>
        <div className="inp-wrap">
          <input
            id="inp-login-id "
            placeholder="아이디를 입력하세요."
            value={form.id}
            onChange={(e) => {
              const newId = e.target.value;
              setForm((prev) => ({ ...prev, id: newId }));
              // 아이디가 변경되면 중복확인 상태 초기화
              if (idChecked && newId !== form.id) {
                setIdChecked(false);
              }
            }}
          />
          <button onClick={handleCheckId} disabled={isCheckingId}>
            {isCheckingId ? '확인 중...' : '중복확인'}
          </button>
        </div>
      </div>
      {errors.id && <p className="error-txt">아이디 형식이 올바르지 않습니다.</p>}

      {/* 비밀번호 */}
      <div className={`inp-con id-inp ${errors.password ? 'error' : ''}`}>
        <div className="tit-wrap">
          <label htmlFor="inp-password1">
            비밀번호<span className="important">*</span>
          </label>
        </div>
        <div className="inp-wrap">
          <input
            id="inp-password1 "
            type="password"
            placeholder="영문 대/소문자, 숫자, 특수문자 포함 8자리 이상 입력"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          />
        </div>
      </div>
      {errors.password && <p className="error-txt">비밀번호 형식이 올바르지 않습니다.</p>}

      {/* 비밀번호 확인 */}
      <div className={`inp-con id-inp ${errors.passwordConfirm ? 'error' : ''}`}>
        <div className="tit-wrap">
          <label htmlFor="inp-password2">
            비밀번호 확인<span className="important">*</span>
          </label>
        </div>
        <div className="inp-wrap">
          <input
            id="inp-password2 "
            type="password"
            placeholder="비밀번호를 한번 더 입력하세요."
            value={form.passwordConfirm}
            onChange={(e) => setForm((prev) => ({ ...prev, passwordConfirm: e.target.value }))}
          />
        </div>
      </div>
      {errors.passwordConfirm && <p className="error-txt">비밀번호 형식이 올바르지 않습니다.</p>}

      {/* 이름 */}
      <div className={`inp-con id-inp`}>
        <div className="tit-wrap">
          <label htmlFor="inp-name">
            이름<span className="important">*</span>
          </label>
        </div>
        <div className="inp-wrap">
          <input
            id="inp-name "
            placeholder="이름을 입력하세요."
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          />
        </div>
      </div>

      {/* 휴대폰 번호 */}
      <div className={`inp-con id-inp`}>
        <div className="tit-wrap">
          <label htmlFor="inp-num">
            휴대폰 번호<span className="important">*</span>
          </label>
        </div>
        <div className="inp-wrap">
          <input
            id="inp-num"
            placeholder="숫자만 입력하세요."
            value={form.num}
            onChange={(e) => setForm((prev) => ({ ...prev, num: e.target.value }))}
          />
        </div>
      </div>

      {/* 이메일 */}
      <div className={`inp-con id-inp ${errors.email ? 'error' : ''}`}>
        <div className="tit-wrap">
          <label htmlFor="inp-email">
            이메일<span className="important">*</span>
          </label>
          <p className="txt">이메일은 아이디/비밀번호 찾기시에만 사용됩니다.</p>
        </div>
        <div className="inp-wrap">
          <input
            id="inp-email"
            placeholder="숫자만 입력하세요."
            value={form.email}
            onChange={(e) => {
              const newEmail = e.target.value;
              setForm((prev) => ({ ...prev, email: newEmail }));
              // 이메일이 변경되면 중복확인 상태 초기화
              if (emailChecked && newEmail !== form.email) {
                setEmailChecked(false);
                // useEffect에서 자동으로 onValidationChange 호출됨
              }
            }}
          />
          <button onClick={handleCheckEmail} disabled={isCheckingEmail}>
            {isCheckingEmail ? '확인 중...' : '중복확인'}
          </button>
        </div>
      </div>
      {errors.email && <p className="error-txt">이메일 형식으로 입력해주세요.</p>}
    </div>
  );
}
