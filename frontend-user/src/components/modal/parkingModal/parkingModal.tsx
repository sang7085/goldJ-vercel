'use client';

import React, { useEffect } from 'react';
import { useAtom } from 'jotai';
import { modalAtom } from '@/stores/uiAtoms';
import { useLenis } from '@/provider/lenisProvider';
import { useDevice } from '@/hooks/useDevice';
import './parkingModal.scss';
import Image from 'next/image';

const parkingSelectData = [
  {
    label: '주차 불가 승용차 종류',
    list: [
      '체어맨 리무진',
      '체어맨 W 리무진',
      '에쿠스 리무진',
      '제네시스 EQ900',
      'VERITAS',
      '제네시스 G90',
      '에쿠스 (2009년)',
      'BMW 7 시리즈',
      'BENZ S 클래스',
      'NEW AUDI A8',
      '볼보 S90',
      '볼보 S90 플러그인',
    ],
  },
  {
    label: '주차 불가 SUV/RV 종류',
    list: [
      '그랜드 카니발',
      '캐딜락 에스컬레이드',
      '갤로퍼',
      '스타렉스 왜건',
      '스타렉스 밴',
      '스타렉스 어반',
      '더뉴모하비 (2016)',
      '제네시스 GV80',
      'BENZ M 클래스',
      'AUDI Q7',
      '재규어 F-페이스',
      '캐딜락 XT6',
    ],
  },
];

export default function ParkingModal() {
  const [modal, setModal] = useAtom(modalAtom);
  const lenis = useLenis();
  const isDevice = useDevice();

  const isOpen = modal === 'parking';
  const close = () => setModal(null);

  const [activeSelect, setActiveSelect] = React.useState<number | null>(null);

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

  useEffect(() => {
    if (!isOpen) return;

    if (isDevice === 'pc') {
      document.body.setAttribute('data-lenis-prevent', 'true');
    } else {
      const modal = document.querySelector('.modal-wrap');
      modal?.setAttribute('data-lenis-prevent', 'true');
    }

    return () => {
      document.body.removeAttribute('data-lenis-prevent');
      const modal = document.querySelector('.modal-wrap');
      modal?.removeAttribute('data-lenis-prevent');
    };
  }, [isOpen, isDevice]);

  // ✅ return null은 무조건 Hook 아래
  if (!isOpen) return null;

  const toggleSelect = (index: number) => {
    setActiveSelect((prev) => (prev === index ? null : index));
  };

  return (
    <div className="modal-dimd" onClick={close}>
      <div className="modal-wrap" onClick={(e) => e.stopPropagation()}>
        {/* modal head */}
        <div className="modal-head">
          <h2 className="modal-title">병원 내 주차타워 제한 차량 안내</h2>
          <button type="button" className="modal-close" onClick={close}>
            ✕
          </button>
        </div>

        {/* modal body */}
        <div className="modal-body">
          <div className="content">
            <div className="left-box">
              <div className="tit">주차 가능 차량 제원</div>
              <div className="img-box">
                <Image src="/images/sub/img-modal-parking.png" alt="" width={402} height={174} />
              </div>
              <table className="info-table">
                <colgroup>
                  <col style={{ width: '29.16%' }} />
                  <col style={{ width: 'auto' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">구분</th>
                    <th scope="col" className="center">
                      제한 한도(최대치)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">길이</th>
                    <td>5,160mm 이하</td>
                  </tr>
                  <tr>
                    <th scope="row">너비</th>
                    <td>2,050mm 이하</td>
                  </tr>
                  <tr>
                    <th scope="row">무게</th>
                    <td>2,220kg 이하</td>
                  </tr>
                  <tr>
                    <th scope="row" className="color-shadow">
                      높이(일반)
                    </th>
                    <td className="color-shadow">1,712mm 이하 (EQUUS 이하)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="color-shadow">
                      높이(SUV/RV이하)
                    </th>
                    <td className="color-shadow">1,850mm 이하</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="right-box">
              <div className="tit">주차 불가 차량 종류</div>
              <p className="txt">
                주차 불가 차량 목록은 예시이며, 반드시 차량등록증 상의 제원을 확인해 주세요.
              </p>
              <p className="txt">
                <span className="color-shadow">
                  길이 5,160mm 초과 / 높이 1,850mm 초과 차량은 주차가 불가
                </span>
                합니다. <br />
                대부분의 대형 세단 및 SUV/RV 차량이 해당될 수 있습니다.
              </p>
              <div className="select-wrap">
                {parkingSelectData.map((item, idx) => (
                  <div key={idx} className={`select-box ${activeSelect === idx ? 'active' : ''}`}>
                    <button className="select-head" onClick={() => toggleSelect(idx)} type="button">
                      <span className="label">{item.label}</span>
                      <i className="icon-arrow" />
                    </button>

                    <div className="select-body">
                      <ul className="select-list">
                        {item.list.map((car, i) => (
                          <li key={i}>{car}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <p className="txt">
                제원을 확인한 후, 주차 불가 차량에 해당되신다면 인근 유료 주차장을 이용해 주시기를
                바랍니다.
              </p>
              <div className="tit">인근 유료 주차장 요금 안내</div>
              <table className="info-table">
                <colgroup>
                  <col style={{ width: '50%' }} />
                  <col style={{ width: 'auto' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col" className="center">
                      테헤란로 64길 노상공영 주차장
                    </th>
                    <th scope="col" className="center">
                      상제리제센터 B동 주차장
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td scope="row">30분 | 2,400원</td>
                    <td>30분 | 3,000원</td>
                  </tr>
                  <tr>
                    <td scope="row">60분 | 4,800원</td>
                    <td>60분 | 6,000원</td>
                  </tr>
                  <tr>
                    <td scope="row">120분 | 9,600원</td>
                    <td>120분 | 12,000원</td>
                  </tr>
                  <tr>
                    <td scope="row">240분 | 19,200원</td>
                    <td>240분 | 24,000원</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* modal footer */}
        <div className="modal-footer"></div>
      </div>
    </div>
  );
}
