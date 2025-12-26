// step 팝업 ex) 로그인, 아이디 찾기, 아이디 찾기 성공, 회원가입 등
type FindStep =
  | 'login'
  | 'find-id'
  | 'find-id-success'
  | 'sign-up-step1'
  | 'sign-up-step2'
  | 'auth-alert';

// alert 공통팝업
type AlertType =
  | 'temporary-password'
  | 'id-success'
  | 'id-fail'
  | 'email-success'
  | 'email-fail'
  | 'sign-up-complete'
  | 'find-id-fail';

export default function AuthFooter({
  step,
  setStep,
  onFindIdClick,
  openAuthAlert,
  alertType,
  onCloseModal,
  signUpStep1Valid,
  onSignUp,
  onFindPwd,
}: {
  step: FindStep;
  setStep: (step: FindStep) => void;
  onFindIdClick?: () => void;
  openAuthAlert: (type: AlertType) => void;
  alertType: AlertType | null;
  onCloseModal: () => void;
  signUpStep1Valid?: boolean;
  onSignUp?: () => void;
  onFindPwd?: () => void;
}) {
  // 아이디 찾기
  switch (step) {
    case 'find-id':
      // FindIdContent의 ref를 통해 handleFindId 호출
      return (
        <button className="auth-primary" onClick={onFindIdClick}>
          아이디 찾기
        </button>
      );

    // 아이디찾기 성공
    case 'find-id-success':
      return (
        <>
          <button
            className="auth-primary white-type"
            onClick={() => {
              if (onFindPwd) {
                onFindPwd();
              } else {
                openAuthAlert('temporary-password');
              }
            }}
          >
            임시 비밀번호 발급
          </button>
          <button className="auth-primary" onClick={() => setStep('login')}>
            로그인
          </button>
        </>
      );

    // 회원가입 step1
    case 'sign-up-step1':
      return (
        <button
          className="auth-primary"
          onClick={() => {
            // 모두 동의 안되면 return
            if (!signUpStep1Valid) return;
            setStep('sign-up-step2');
          }}
        >
          다음
        </button>
      );

    // 회원가입 step2
    case 'sign-up-step2':
      return (
        <>
          <button className="auth-primary white-type" onClick={() => setStep('sign-up-step1')}>
            이전
          </button>
          <button
            className="auth-primary"
            onClick={() => {
              if (onSignUp) {
                onSignUp();
              } else {
                openAuthAlert('sign-up-complete');
              }
            }}
          >
            가입하기
          </button>
        </>
      );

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

        //아이디 중복 확인 성공
        case 'id-success':
          return (
            <button className="auth-primary" onClick={() => setStep('sign-up-step2')}>
              확인
            </button>
          );
          
        //아이디 중복 확인 실패
        case 'id-fail':
          return (
            <button className="auth-primary" onClick={() => setStep('sign-up-step2')}>
              확인
            </button>
          );

        // 이메일 중복 확인 성공
        case 'email-success':
          return (
            <button className="auth-primary" onClick={() => setStep('sign-up-step2')}>
              확인
            </button>
          );
        // 이메일 중복 확인 실패
        case 'email-fail':
          return (
            <button className="auth-primary" onClick={() => setStep('sign-up-step2')}>
              확인
            </button>
          );

        case 'sign-up-complete':
          return (
            <button className="auth-primary" onClick={() => setStep('login')}>
              로그인
            </button>
          );

        default:
          return null;
      }

    default:
      return null;
  }
}
