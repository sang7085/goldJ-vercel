'use client';

import { useState } from 'react';
import './LoginContent.scss';
import Image from 'next/image';
import { useAuth } from '@/hooks/useAuth';
import { SignInSchema } from '@/schemas/auth.schemas';

export default function LoginContent({ setStep }: { setStep: (s: any) => void }) {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    id: false,
    password: false,
  });
  const { login } = useAuth();

  const handleLogin = async () => {
    // 유효성 검사
    if (!id.trim()) {
      setErrors({ id: true, password: false });
      return;
    }
    if (!password.trim()) {
      setErrors({ id: false, password: true });
      return;
    }

    setIsLoading(true);
    setErrors({ id: false, password: false });

    try {
      const validated = SignInSchema.safeParse({
        id: id.trim(),
        pwd: password,
      });

      if (!validated.success) {
        setErrors({ id: true, password: true });
        setIsLoading(false);
        return;
      }

      // useAuth의 login 함수 사용
      const result = await login(validated.data, false);

      if (result.success) {
        // 로그인 성공 - 페이지 새로고침으로 상태 업데이트
        window.location.reload();
      } else {
        // alert(result.error || '아이디 또는 비밀번호가 올바르지 않습니다.');
        // alert 제거하고 인풋 아래 에러 메시지로 통일
        setErrors({ id: true, password: true });
      }
    } catch (error) {
      console.error('Login error:', error);
      // alert('로그인 중 오류가 발생했습니다.');
      // alert 제거하고 인풋 아래 에러 메시지로 통일
      setErrors({ id: true, password: true });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="login-content">
      {/* error 클래스 달리면 css 적용됩니다! */}
      <div className={`inp-con id-inp ${errors.id ? 'error' : ''}`}>
        <input
          id="login-id"
          placeholder="아이디"
          value={id}
          onChange={(e) => setId(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
        />
      </div>
      {/* {errors.id && <p className="error-txt">아이디가 올바르지 않습니다.</p>} */}
      <div className={`inp-con password-inp ${errors.password ? 'error' : ''}`}>
        <input
          id="login-password"
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
        />
      </div>
      {/* {errors.password && <p className="error-txt">비밀번호가 올바르지 않습니다.</p>} */}
      {errors.password && <p className="error-txt">아이디 또는 비밀번호가 올바르지 않습니다.</p>}
      <div className="btn-wrap">
        <button
          className="auth-primary"
          onClick={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? '로그인 중...' : '로그인'}
        </button>
      </div>

      <div className="auth-links">
        <button onClick={() => setStep('sign-up-step1')}>회원가입</button>
        <div className="line">|</div>
        <button onClick={() => setStep('find-id')}>아이디 · 비밀번호 찾기</button>
      </div>

      <div className="other-login">
        <div className="tit">SNS계정으로 로그인</div>
        <div className="sns-box">
          <button
            className="sns-btn naver"
            onClick={() => {
              const apiUrl = process.env.NEXT_PUBLIC_API_URL || '/api';
              window.location.href = `${apiUrl}/auth/naver`;
            }}
            disabled={isLoading}
          >
            <div className="img-box">
              <Image src="/images/icons/icon-sns-naver.svg" alt="" width={28} height={28} quality={90} />
            </div>
            <p className="txt">네이버</p>
          </button>
          <button
            className="sns-btn kakao"
            onClick={() => {
              const apiUrl = process.env.NEXT_PUBLIC_API_URL || '/api';
              window.location.href = `${apiUrl}/auth/kakao`;
            }}
            disabled={isLoading}
          >
            <div className="img-box">
              <Image src="/images/icons/icon-sns-kakao.svg" alt="" width={28} height={28} quality={90} />
            </div>
            <p className="txt">카카오톡</p>
          </button>
        </div>
      </div>
    </div>
  );
}
