'use client';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  if (!isOpen) return null;

  return (
    <div className="auth-modal-wrap">
      {/* dim */}
      <div className="auth-modal-dimd" onClick={onClose} />
      
      {/* head */}
      <div className="auth-modal-head">
        <button
          type="button"
          className="auth-modal-close"
          onClick={onClose}
          aria-label="닫기"
        >
          ✕
        </button>
      </div>

      {/* body */}
      <div className="auth-modal-body">
        <div className="content">

        </div>
      </div>

      {/* footer */}
      <div className="auth-modal-footer">
        <div className="content">

        </div>
      </div>
    </div>
  );
}
