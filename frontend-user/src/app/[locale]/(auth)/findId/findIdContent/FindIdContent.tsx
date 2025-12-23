'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function FindIdContent({ setStep }: { setStep: (s: any) => void }) {
  const [errors, setErrors] = useState({
    name: false,
    phone: false,
    email: false,
  });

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
          <input id="login-name" placeholder="이름을 입력하세요." />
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
              e.target.value = e.target.value.replace(/[^0-9]/g, '');
            }}
            placeholder="숫자만 입력하세요."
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
          <input id="login-email" placeholder="이메일 형식으로 입력해주세요." />
        </div>
      </div>
      {errors.email && <p className="error-txt">이메일형식이 올바르지 않습니다.</p>}
    </div>
  );
}
