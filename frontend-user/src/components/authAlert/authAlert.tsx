'use client';

import { ReactNode } from 'react';

type AlertType = 'temporary-password' | 'email-duplicate' | 'simple-info' | "find-id-fail";

const alertMessageMap: Record<AlertType, ReactNode> = {
  'temporary-password': <>가입시 입력하신 <span>메일주소</span>로 임시비밀번호를 발송했습니다.</>,
  'email-duplicate': '이미 사용 중인 이메일입니다.다른 이메일을 입력해주세요.',
  'simple-info': '안내 메시지입니다.',
  "find-id-fail" : "일치하는 정보가 없습니다.",
};

export default function AuthAlert({ type }: { type: AlertType }) {
    return (
      <div className="auth-alert">
        <p className="alert-message">
          {alertMessageMap[type]}
        </p>
      </div>
    );
  }