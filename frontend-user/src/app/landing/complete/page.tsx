'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import styles from './complete.module.scss';

export default function LandingCompletePage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);

  const seq = searchParams.get('seq');

  const goBack = () => {
    if (seq) {
      // router.push(`/landing?seq=${seq}`);
      window.location.href = `/landing?seq=${seq}`;
    } else {
      router.push('/');
    }
  };

  useEffect(() => {
    const button = buttonRef.current;
    const shine = shineRef.current;

    if (!button || !shine) return;

    const handleMouseEnter = () => {
      button.style.transform = 'translateY(-3px) scale(1.05)';
      button.style.boxShadow = '0 12px 35px rgba(255, 215, 0, 0.6), inset 0 2px 10px rgba(255, 255, 255, 0.4)';
      shine.style.left = '100%';
    };

    const handleMouseLeave = () => {
      button.style.transform = 'translateY(0) scale(1)';
      button.style.boxShadow = '0 8px 25px rgba(255, 215, 0, 0.4), inset 0 2px 10px rgba(255, 255, 255, 0.3)';
      shine.style.left = '-100%';
    };

    const handleClick = () => {
      button.style.transform = 'translateY(-1px) scale(0.98)';
      setTimeout(() => {
        button.style.transform = 'translateY(-3px) scale(1.05)';
      }, 100);
    };

    button.addEventListener('mouseenter', handleMouseEnter);
    button.addEventListener('mouseleave', handleMouseLeave);
    button.addEventListener('click', handleClick);

    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
      button.removeEventListener('mouseleave', handleMouseLeave);
      button.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div className={styles.completePage}>
      {/* 배경 장식 요소들 */}
      <div className={styles.decorCircle1}></div>
      <div className={styles.decorCircle2}></div>
      <div className={styles.decorCircle3}></div>

      <div className={styles.card}>
        {/* 상단 장식 라인 */}
        <div className={styles.topLine}></div>

        {/* 체크 아이콘 */}
        <div className={styles.iconWrapper}>
          <div className={styles.iconInner}>
            <svg width="45" height="45" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                stroke="#B8860B"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* 제목 */}
        <h1 className={styles.title}>상담신청이 완료되었습니다!</h1>

        {/* 메시지 박스 */}
        <div className={styles.messageBox}>
          <p className={styles.message}>
            <span className={styles.highlight}>빠른 시일 내에</span> 연락드리겠습니다.
            <br />
            <span className={styles.thanks}>감사합니다.</span>
          </p>
        </div>

        {/* 확인 버튼 */}
        <button
          ref={buttonRef}
          onClick={goBack}
          className={styles.confirmButton}
        >
          <span className={styles.buttonText}>확인</span>
          <div ref={shineRef} className={styles.buttonShine}></div>
        </button>
      </div>
    </div>
  );
}

