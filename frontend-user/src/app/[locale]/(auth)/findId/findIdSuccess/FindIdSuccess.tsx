'use client';

import './FindIdSuccess.scss';

type Step = 'login' | 'find-id' | 'find-id-success' | 'sign-up-step1' | 'sign-up-step2' | 'auth-alert';

export default function FindIdSuccess({
  setStep,
  foundId,
}: {
  setStep: (s: Step) => void;
  foundId?: string;
}) {
  return (
    <div className="find-id-success">
      <div className="box-content">
        <span>{foundId || '아이디'}</span>
      </div>
    </div>
  );
}
