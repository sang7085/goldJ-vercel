'use client';

import React, { useEffect } from 'react';
import { useAtom } from 'jotai';
import { patientModalAtom } from '@/stores/uiAtoms';
import { useDevice } from '@/hooks/useDevice';
import Image from 'next/image';
import '../modal.scss';

export default function PatientModal() {
  const [isPatientOpen, setPatientOpen] = useAtom(patientModalAtom);

  const isOpen = isPatientOpen;
  const close = () => setPatientOpen(false);

  if (!isOpen) return null;

  return (
    <div className="modal-dimd modal-patient" onClick={close}>
      <div className="modal-wrap lenis-ignore" onClick={(e) => e.stopPropagation()}>
        {/* modal head */}
        <div className="modal-head">
          <h2 className="modal-title">환자의 권리와 의무</h2>
          <button type="button" className="modal-close" onClick={close}>
            <Image src="/images/icons/icon-modal-close.svg" alt="" width={24} height={24} quality={90} />
          </button>
        </div>

        {/* modal body */}
        <div className="modal-body lenis-ignore ">
          <div className="modal-content">
            <div className="tit">환자권리장전</div>
            <p className="txt">모든 환자는 인간으로서 존엄과 가치를 지니고, 건강한 삶을 영위하기 위해 다음과 같은 권리를 가지며 이에 따른 책임과 의무를 가진다.</p>
            <div className="bullet-list-wrap">
              <div className="bullet-list">국민건강보험법에 의해 건강보험심사평가원에 요양급여비용 청구를 위한 진료기록 제출</div>
              <div className="bullet-list">통계작성/학술연구를 위하여 필요한 경우 특정 개인을 알아볼 수 없는 형태로 가공하여 제공</div>
              <div className="bullet-list">법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우 제출 등</div>
            </div>
            <div className="tit">환자의 권리</div>
            <p className="txt">
              ① 환자는 인간으로서의 존엄과 가치를 바탕으로 인격을 존중 받을 권리가 있다.<br/>
              ② 환자는 국적, 성별, 연령, 종교, 경제·사회적 지위, 질병의 종류 등 어떤 이유로도 차별 받지 않으며, 평등한 의료 서비스를 받을 권리가 있다.<br/>
              ③ 환자는 최선의 진료를 위하여 지정의 및 의료기관을 선택할 권리가 있다.<br/>
              ④ 환자는 적법한 자격을 갖춘 의료인으로부터 의료행위를 제공받을 권리가 있다.<br/>
              ⑤ 환자 및 보호자는 환자의 진료기록에 관한 정보 및 기록을 요구할 권리가 있다.<br/>
              ⑥ 환자 및 보호자는 환자의 질병상태 및 치료 행위의 목적, 방법, 내용과 그 결과에 대해 설명을 듣고, 치료 방법 또는 치료 거부에 대해 선택할 권리가 있다.<br/>
              ⑦ 환자 및 보호자는 의료행위와 관련된 문서에 서명하기 전에 그 내용에 대해 설명을 들을 권리가 있다.<br/>
              ⑧ 환자 및 보호자는 의료행위에 소요된 의료비 내역에 대해 알 권리가 있다.<br/>
              ⑨ 환자는 질병. 치료에 관련된 정보 및 사생활에 관한 모든 비밀을 침해 받지 않을 권리가 있다.<br/>
              ⑩ 환자 및 보호자는 병원 내 의료서비스를 포함한 기타 사항에 대해 불만이 있을 경우, 의견을 표현하고 그에 대하여 답변을 들을 권리가 있다.
            </p>
            <div className="tit">환자의 책임</div>
            <p className="txt">
              ① 환자는 현재 증상, 과거 병력, 약물 치료 및 기타 기록 등 진료에 관련된 사안을 직접 또는 법적 대리인을 통해 의료진에게 제공할 책임이 있다.<br/>
              ② 본인의 치료와 관련해 모르는 점이 있을 때, 확인 할 책임이 있다.<br/>
              ③ 환자는 의료진이 권장한 치료 계획에 참여하고, 치료에 협력할 책임이 있다.<br/>
              ④ 환자는 치료 계획 불응 시 발생한 결과에 대한 책임이 있다.<br/>
              ⑤ 환자는 다른 환자 및 의료진을 존중하며, 병원의 자산을 중요시 할 책임이 있다.<br/>
              ⑥ 환자는 치료와 관련된 재정적 의무를 다할 책임이 있다.<br/>
              ⑦ 환자는 병원의 규칙 및 규정에 따를 책임이 있다.
            </p>
          </div>
        </div>
        {/* modal footer */}
        <div className="modal-footer"></div>
      </div>
    </div>
  );
}
