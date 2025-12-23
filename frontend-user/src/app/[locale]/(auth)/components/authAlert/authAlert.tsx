'use client';

import { ReactNode } from 'react';

type AlertType = 'temporary-password' | 'id-success' | "id-fail" | "email-success" | "email-fail" | 'sign-up-complete' | "find-id-fail";

const alertMessageMap: Record<AlertType, ReactNode> = {
  'temporary-password': <>가입시 입력하신 <span>메일주소</span>로<br/> 임시비밀번호를 발송했습니다.</>,
  'id-success': '사용가능한 아이디 입니다.',
  "id-fail": <>이미 사용중인 아이디입니다.<br/> 다른 이메일을 입력해주세요.</>,
  "email-success": '사용가능한 이메일 입니다.',
  "email-fail": <>이미 사용중인 이메일입니다.<br/> 다른 이메일을 입력해주세요.</>,
  'sign-up-complete': '가입이 완료되었습니다.',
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