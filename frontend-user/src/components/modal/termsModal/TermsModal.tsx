'use client';

import React, { useEffect } from 'react';
import { useAtom } from 'jotai';
import { termsModalAtom } from '@/stores/uiAtoms';
import { useDevice } from '@/hooks/useDevice';
import Image from 'next/image';
import '../modal.scss';

export default function TermsModal() {
  const [isTermsOpen, setTermsOpen] = useAtom(termsModalAtom);

  const isOpen = isTermsOpen;
  const close = () => setTermsOpen(false);

  if (!isOpen) return null;

  return (
    <div className="modal-dimd modal-terms" onClick={close}>
      <div className="modal-wrap lenis-ignore" onClick={(e) => e.stopPropagation()}>
        {/* modal head */}
        <div className="modal-head">
          <h2 className="modal-title">이용약관</h2>
          <button type="button" className="modal-close" onClick={close}>
            <Image src="/images/icons/icon-modal-close.svg" alt="" width={24} height={24} quality={90} />
          </button>
        </div>

        {/* modal body */}
        <div className="modal-body lenis-ignore ">
          <div className="modal-content">
            <div className="tit">제 1장 (총칙)</div>
            <p className="txt">
              제1조 목 적<br />
              이 약관은 골드제이의원(이하 "본원")이 제공하는 모든 서비스 이용조건 및 절차에 관한
              사항과 기타 필요한 사항을 규정함을 목적으로 합니다.
              <br />
              <br />
              제 2조 용어의 정의
              <br />
              (1) 본 약관에서 말하는 ‘서비스’란 본원이 운영하는 홈페이지를 통해 제공하는
              <br />
              상담 신청, 병원 정보 제공 등 비의료적 온라인 서비스를 의미합니다.
              <br />
              <br />
              제3조 약관의 효력과 변경
              <br />
              (1) 본 약관의 내용은 회원 가입시 화면에 게시 등 이용자에게 공지함으로서 효력이
              발생합니다. <br />
              (2) 본원은 정책상 중요 사유가 있을 경우 약관을 변경할 수 있으며, 변경된 약관은 전항과
              같은 방법으로 효력을 발생합니다.
              <br />
              <br />
              제4조 약관 외 준칙 이 약관에 명시되지 않은 사항은 전기통신기본법, 전기통신사업법 및
              기타 관계법령에 규정되어 있을 경우에는 그 규정에 따릅니다.
            </p>
            <div className="tit">제 2 장 (회원 가입과 서비스 이용)</div>
            <p className="txt">
              제1조 이용 계약의 성립
              <br />
              (1) 이용 계약은 이용자의 이용 신청에 대한 본원의 이용 승낙과 이용자의 약관 내용에 대한
              동의로 성립됩니다. <br />
              (2) 회원에 가입하고자 하는 이용자는 본원에서 요청하는 개인신상정보를 제공해야 합니다.
              <br />
              (3) 이용계약은 회원 1인당 1개의 ID로 체결하는 것을 원칙으로 합니다.
              <br />
              <br />
              제2조 서비스 이용
              <br />
              (1) 서비스 이용은 본원의 업무상 또는 기술상 특별한 지장이 없는 한 연중무휴, 1일
              24시간을 원칙으로 합니다. <br />
              (2) 제1항의 이용시간은 정기점검 등의 필요로 인하여 본원이 정한 날 또는 시간은 그러하지
              아니합니다.
            </p>
            <div className="tit">제 3 장 (책임)</div>
            <p className="txt">
              제1조 본원의 책임
              <br />
              본원은 본 약관에서 정한 온라인 서비스와 관련하여
              <br />
              고의 또는 중과실이 없는 경우, 관련 법령이 허용하는 범위 내에서
              <br />
              이용자에게 발생한 손해에 대하여 책임을 부담하지 않습니다.
              <br />
              <br />
              제2조 이용자의 책임
              <br />
              이용자는 회원 계정의 아이디 및 비밀번호에 대한 관리 책임을 부담하며,
              <br />
              이를 소홀히 하여 발생한 불이익에 대해서는 본원의 고의 또는 중과실이 없는 한<br />
              본원이 책임을 부담하지 않습니다.
            </p>
            <div className="tit">제 4 장 (계약 해지 및 서비스 이용제한)</div>
            <p className="txt">
              제 1조 계약 해지 및 이용제한 <br />
              이용자가 이용 계약을 해지 하고자 하는 때에는 이용자 본인이 직접 온라인을 통해 본원에
              해지 신청을 하여야 합니다. <br />
              본원은 이용자가 다음 사항에 해당하는 행위를 하였을 경우 사전 통지 없이 이용 계약을
              해지 하거나 또는 기간을 정하여 서비스 이용을 중지할 수 있습니다.
              <br />
              <br />
              (1) 공공 질서 및 미풍 양속에 반하는 경우 <br />
              (2) 범죄적 행위에 관련되는 경우 <br />
              (3) 이용자가 국익 또는 사회적 공익을 저해할 목적으로 서비스 이용을 계획 또는 실행 할
              경우 <br />
              (4) 타인의 서비스 아이디 및 비밀 번호를 도용한 경우 <br />
              (5) 타인의 명예를 손상시키거나 불이익을 주는 경우 <br />
              (6) 같은 사용자가 다른 아이디로 이중 등록을 한 경우 <br />
              (7) 서비스에 위해를 가하는 등 서비스의 건전한 이용을 저해하는 경우 <br />
              (8) 기타 관련법령이나 본원이 정한 이용조건에 위배되는 경우
              <br />
              <br />
              제 2조 이용자의 게시물 <br />
              본원은 이용자가 게시하거나 등록하는 내용물이 다음 각 사항에 해당된다고 판단되는 경우에
              사전 통지 없이 삭제할 수 있습니다.
              <br />
              <br />
              (1) 타인 또는 본원을 비방하거나 중상모략으로 명예를 손상시키는 내용인 경우 <br />
              (2) 공공질서 및 미풍 양속에 위반되는 내용인 경우 <br />
              (3) 범죄적 행위에 결부된다고 인정되는 내용일 경우 <br />
              (4) 제 3자의 저작권 등 기타 권리를 침해하는 내용인 경우 <br />
              (5) 기타 관계 법령이나 병원에서 정한 규정에 위배되는 경우
            </p>
            <div className="tit">제 5 장 (정보의 제공)</div>
            <p className="txt">
              제1조 정보의 제공<br />
              (1) 본원은 이용자가 서비스 이용 중 필요가 있다고 인정되는 다양한 정보에 대해서는 전자우편이나 서신우편 등의 방법으로 이용자에게 제공할 수 있습니다.
            </p>
            <div className="tit">제 6 장 (손해배상)</div>
            <p className="txt">
              본원은 온라인 서비스의 안정적인 제공을 위해 최선을 다합니다.<br />
              다만, 천재지변, 시스템 장애, 통신 장애 등 본원의 귀책사유가 없는 사유로 발생한 손해에 대해서는 책임을 지지 않습니다.<br />
              본 약관은 병원의 온라인 서비스 이용에 한하여 적용되며, 의료행위 및 진료와 관련된 사항은 의료법 등 관련 법령에 따릅니다.
            </p>
            <div className="tit">제 7 장 (관할법원) 
            </div>
            <p className="txt">
              서비스 이용에 관해 발생한 분쟁에 대해서는 골드제이의원의 소재지를 관할하는 법원으로 합니다.  <br />
              부칙(시행일) <br /><br />
              이 약관은 2025년 0월 0일부터 시행합니다.
            </p>
          </div>
        </div>
        {/* modal footer */}
        <div className="modal-footer"></div>
      </div>
    </div>
  );
}
