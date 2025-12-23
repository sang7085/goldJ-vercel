'use client';

import { useEffect, useState } from 'react';
import './LoginContent.scss';
import Image from 'next/image';

export default function LoginContent({ setStep }: { setStep: (s: any) => void }) {
  const [errors, setErrors] = useState({
    id: false,
    password: false,
  });

  return (
    <div className="login-content">
      {/* error 클래스 달리면 css 적용됩니다! */}
      <div className={`inp-con id-inp ${errors.id ? 'error' : ''}`}>
        <input id="login-id" placeholder="아이디" />
      </div>
      {errors.id && <p className="error-txt">아이디가 올바르지 않습니다.</p>}
      <div className={`inp-con password-inp ${errors.password ? 'error' : ''}`}>
        <input id="login-password" type="password" placeholder="비밀번호" />
      </div>
      {errors.password && <p className="error-txt">비밀번호가 올바르지 않습니다.</p>}
      <div className="btn-wrap">
        <button className="auth-primary">로그인</button>
      </div>

      <div className="auth-links">
        <button onClick={() => setStep('sign-up-step1')}>회원가입</button>
        <div className="line">|</div>
        <button onClick={() => setStep('find-id')}>아이디 · 비밀번호 찾기</button>
      </div>

      <div className="other-login">
        <div className="tit">SNS계정으로 로그인</div>
        <div className="sns-box">
          <button className="sns-btn naver">
            <div className="img-box">
              <Image src="/images/icons/icon-sns-naver.svg" alt="" width={28} height={28} />
            </div>
            <p className="txt">네이버</p>
          </button>
          <button className="sns-btn kakao">
            <div className="img-box">
              <Image src="/images/icons/icon-sns-kakao.svg" alt="" width={28} height={28} />
            </div>
            <p className="txt">카카오톡</p>
          </button>
        </div>
      </div>
    </div>
  );
}
