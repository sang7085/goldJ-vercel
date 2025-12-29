'use client';

import React, { useEffect } from 'react';
import { useAtom } from 'jotai';
import { paymentModalAtom } from '@/stores/uiAtoms';
import { useDevice } from '@/hooks/useDevice';
import Image from 'next/image';
import '../modal.scss';

export default function PaymentModal() {
  const [isPaymentOpen, setPaymentOpen] = useAtom(paymentModalAtom);

  const isOpen = isPaymentOpen;
  const close = () => setPaymentOpen(false);

  if (!isOpen) return null;

  return (
    <div className="modal-dimd modal-payment" onClick={close}>
      <div className="modal-wrap lenis-ignore" onClick={(e) => e.stopPropagation()}>
        {/* modal head */}
        <div className="modal-head">
          <h2 className="modal-title">비급여수가표</h2>
          <button type="button" className="modal-close" onClick={close}>
            <Image src="/images/icons/icon-modal-close.svg" alt="" width={24} height={24} quality={90} />
          </button>
        </div>

        {/* modal body */}
        <div className="modal-body lenis-ignore ">
          <div className="modal-content">
            <table className="table center small-table">
              <colgroup>
                <col style={{ width: '23.07%' }} />
                <col style={{ width: 'auto' }} />
                <col style={{ width: 'auto' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>항목</th>
                  <th>내용</th>
                  <th>비용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>일반진료</td>
                  <td>상담비</td>
                  <td>55,000원</td>
                </tr>
                <tr>
                  <td>일반진료</td>
                  <td>마르뷰 정밀 상담</td>
                  <td>77,000원</td>
                </tr>
                <tr>
                  <td>서류발급</td>
                  <td>진단서</td>
                  <td>20,000원</td>
                </tr>
                <tr>
                  <td>서류발급</td>
                  <td>영어 진단서</td>
                  <td>30,000원</td>
                </tr>
                <tr>
                  <td>서류발급</td>
                  <td>진료확인서</td>
                  <td>3,000원</td>
                </tr>
                <tr>
                  <td>서류발급</td>
                  <td>초진기록지</td>
                  <td>3,000원</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* modal footer */}
        <div className="modal-footer"></div>
      </div>
    </div>
  );
}
