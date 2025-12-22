type FindStep = 'login' | 'find-id' | 'find-id-success' | 'sign-up' | 'auth-alert';

type AlertType = 'temporary-password' | 'email-duplicate' | 'simple-info' | 'find-id-fail';

export default function AuthFooter({
  step,
  setStep,
  onFindIdClick,
  openAuthAlert,
  alertType,
  onCloseModal,
}: {
  step: FindStep;
  setStep: (step: FindStep) => void;
  onFindIdClick?: () => void;
  openAuthAlert: (type: AlertType) => void;
  alertType: AlertType | null;
  onCloseModal: () => void;
}) {
  switch (step) {
    case 'find-id':
      return (
        // 정보일치 할 때,
        <button className="auth-primary" onClick={onFindIdClick}>
          아이디 찾기
        </button>

        // 정보일치하지 않을 때,
        // <button className="auth-primary" onClick={() => openAuthAlert('find-id-fail')}>
        //   아이디 찾기
        // </button>
      );

    case 'find-id-success':
      return (
        <>
          <button
            className="auth-primary white-type"
            onClick={() => openAuthAlert('temporary-password')}
          >
            임시 비밀번호 발급
          </button>
          <button className="auth-primary" onClick={() => setStep('login')}>
            로그인
          </button>
        </>
      );

    case 'sign-up':
      return <button className="auth-primary">비밀번호 찾기</button>;

    case 'auth-alert':
      if (!alertType) return null;

      switch (alertType) {
        case 'find-id-fail':
          return (
            <button className="auth-primary" onClick={onCloseModal}>
              확인
            </button>
          );

        case 'temporary-password':
          return (
            <button className="auth-primary" onClick={onCloseModal}>
              확인
            </button>
          );

        case 'email-duplicate':
          return (
            <button className="auth-primary" onClick={() => setStep('find-id')}>
              확인
            </button>
          );

        case 'simple-info':
          return (
            <button className="auth-primary" onClick={() => setStep('login')}>
              확인
            </button>
          );

        default:
          return null;
      }

    default:
      return null;
  }
}
