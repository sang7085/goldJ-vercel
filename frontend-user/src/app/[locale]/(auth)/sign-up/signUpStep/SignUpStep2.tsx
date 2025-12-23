'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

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
}) {
  const [errors, setErrors] = useState({
    id: false,
    password: false,
    passwordConfirm: false,
    name: false,
    num: false,
    email: false,
  });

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
            onChange={(e) => setForm((prev) => ({ ...prev, id: e.target.value }))}
          />
          {/* 아이디 중복확인 성공 */}
          <button onClick={() => openAuthAlert('id-success')}>중복확인</button>
          {/* 아이디 중복확인 실패 */}
          {/* <button onClick={() => openAuthAlert('id-fail')}>중복확인</button> */}
        </div>
      </div>
      {errors.id && <p className="error-txt">아이디형식이 올바르지 않습니다.</p>}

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
            placeholder="영, 숫자 포함 8자리 이상 입력하세요."
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          />
        </div>
      </div>
      {errors.password && <p className="error-txt">비밀번호형식이 올바르지 않습니다.</p>}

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
      {errors.passwordConfirm && <p className="error-txt">비밀번호형식이 올바르지 않습니다.</p>}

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
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          />
          {/* 이메일 중복확인 성공 */}
          <button onClick={() => openAuthAlert('email-success')}>중복확인</button>
          {/* 이메일 중복확인 실패 */}
          {/* <button onClick={() => openAuthAlert('email-fail')}>중복확인</button> */}
        </div>
      </div>
      {errors.email && <p className="error-txt">이메일 형식으로 입력해주세요.</p>}
    </div>
  );
}
