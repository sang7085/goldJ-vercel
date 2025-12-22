'use client';

import { useEffect, useState } from 'react';
import './FindIdContent.scss';
import Image from 'next/image';

export default function FindIdContent({ setStep }: { setStep: (s: any) => void }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="find-id-content">
      {/* 이름 */}
      <div className={`inp-wrap ${hasError ? 'error' : ''}`}>
        <label htmlFor="login-name">
          이름<span className="important">*</span>
        </label>
        <input id="login-name" placeholder="이름을 입력하세요." />
      </div>
      {hasError && <p className="error-txt">이름이 올바르지 않습니다.</p>}
      {/* 휴대폰 번호 */}
      <div className={`inp-wrap ${hasError ? 'error' : ''}`}>
        <label htmlFor="login-num">
          휴대폰 번호<span className="important">*</span>
        </label>
        <input
          id="login-num"
          onChange={(e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
          }}
          placeholder="숫자만 입력하세요."
        />
      </div>
      {hasError && <p className="error-txt">휴대폰 번호를 확인해주세요.</p>}
      {/* 이메일 */}
      <div className={`inp-wrap ${hasError ? 'error' : ''}`}>
        <label htmlFor="login-email">
          이메일<span className="important">*</span>
        </label>
        <input id="login-email" placeholder="이메일 형식으로 입력해주세요." />
      </div>
      {hasError && <p className="error-txt">이메일형식이 올바르지 않습니다.</p>}
    </div>
  );
}
