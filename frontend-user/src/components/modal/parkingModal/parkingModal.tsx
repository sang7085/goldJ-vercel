'use client';

import React, { useEffect } from 'react';
import { useAtom } from 'jotai';
import { modalAtom } from '@/stores/uiAtoms';
import { useLenis } from '@/provider/lenisProvider';
import './parkingModal.scss';

export default function ParkingModal() {
  const [modal, setModal] = useAtom(modalAtom);
  const lenis = useLenis();

  const isOpen = modal === 'parking';
  const close = () => setModal(null);

// 모달 열릴 시 lenis stop start
  useEffect(() => {
    if (!lenis) return;

    if (isOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }

    return () => {
      lenis.start();
    };
  }, [isOpen, lenis]);

  if (!isOpen) return null;

  return (
    <div className="modal-dimd" onClick={close}>
      <div
        className="modal-wrap"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* modal head */}
        <div className="modal-head">
          <h2 className="modal-title">입차 제한 차량 안내</h2>
          <button
            type="button"
            className="modal-close"
            onClick={close}
            aria-label="닫기"
          >
            ✕
          </button>
        </div>

        {/* modal body */}
        <div className="modal-body">
          <p className="desc">
            병원 내 주차타워는 <strong>기계식 주차</strong>로 운영되어,
            아래 조건에 해당하는 차량은 입차가 제한될 수 있습니다.
          </p>

          <ul className="limit-list">
            <li>전고 1.6m 이상 차량</li>
            <li>전폭 1.9m 이상 차량</li>
            <li>전장 5.2m 이상 차량</li>
            <li>SUV / RV / 대형 세단 일부 차종</li>
          </ul>

          <p className="notice">
            ※ 정확한 입차 가능 여부는 현장 관리자의 안내에 따라 달라질 수 있습니다.
          </p>
        </div>

        {/* modal footer */}
        <div className="modal-footer">
          <button type="button" className="primary-btn" onClick={close}>
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
