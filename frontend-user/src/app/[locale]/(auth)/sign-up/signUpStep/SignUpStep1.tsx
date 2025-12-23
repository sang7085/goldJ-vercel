'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

// 개인정보처리방침 및 이용약관 모달
import { privacyModalAtom, termsModalAtom } from '@/stores/uiAtoms';
import { useSetAtom } from 'jotai';

export default function SignUpStep1({
  agree,
  setAgree,
}: {
  agree: { privacy: boolean; terms: boolean };
  setAgree: (next: { privacy: boolean; terms: boolean }) => void;
}) {

  // 모두동의 체크
  const handleAllCheck = (checked: boolean) => {
    setAgree({
      privacy: checked,
      terms: checked,
    });
  };

  // 개인정보처리방침 체크
  const handlePrivacyCheck = (checked: boolean) => {
    setAgree({ privacy: checked, terms: agree.terms });
  };

  // 개인정보처리방침 불러오기
  const setPrivacyOpen = useSetAtom(privacyModalAtom);

  
  // 이용약관 체크
  const handleTermsCheck = (checked: boolean) => {
    setAgree({ privacy: agree.privacy, terms: checked });
  };

  // 이용약관 불러오기
  const setTermsOpen = useSetAtom(termsModalAtom);

  return (
    <>
      <div className="sign-up-content">
        {/* 개인정보처리방침 */}
        <div className="agree-group">
          <div className={`inp-con`}>
            <div className="tit-wrap">
              <div className="tit">개인정보처리방침</div>
              <button type="button" onClick={() => setPrivacyOpen(true)}>
                약관전체보기
              </button>
            </div>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={agree.privacy}
                onChange={(e) => handlePrivacyCheck(e.target.checked)}
              />
              <p className="txt">동의합니다.</p>
            </label>
          </div>
          {/* 이용약관 */}
          <div className={`inp-con`}>
            <div className="tit-wrap">
              <div className="tit">이용약관</div>
              <button  type="button" onClick={() => setTermsOpen(true)}>약관전체보기</button>
            </div>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={agree.terms}
                onChange={(e) => handleTermsCheck(e.target.checked)}
              />
              <p className="txt">동의합니다.</p>
            </label>
          </div>

          {/* 모두 동의 */}
          <div className="inp-con all-check">
            <label className="checkbox">
              <input
                type="checkbox"
                checked={agree.privacy && agree.terms}
                onChange={(e) => handleAllCheck(e.target.checked)}
              />
              <p className="txt">전체 동의합니다.</p>
            </label>
          </div>
        </div>
      </div>
    </>
  );
}
