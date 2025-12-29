'use client';

import React, { useEffect } from 'react';
import { useAtom } from 'jotai';
import { privacyModalAtom } from '@/stores/uiAtoms';
import { useDevice } from '@/hooks/useDevice';
import Image from 'next/image';
import '../modal.scss';

export default function PrivacyModal() {
  const [isprivacyOpen, setPrivacyOpen] = useAtom(privacyModalAtom);
  
  const isOpen = isprivacyOpen;
  const close = () => setPrivacyOpen(false);

  if (!isOpen) return null;

  return (
    <div className="modal-dimd modal-privacy" onClick={close}>
      <div className="modal-wrap lenis-ignore" onClick={(e) => e.stopPropagation()}>
        {/* modal head */}
        <div className="modal-head">
          <h2 className="modal-title">개인정보취급방침</h2>
          <button type="button" className="modal-close" onClick={close}>
            <Image src="/images/icons/icon-modal-close.svg" alt="" width={24} height={24} quality={90} />
          </button>
        </div>

        {/* modal body */}
        <div className="modal-body lenis-ignore ">
          <div className="modal-content">
            <p className="txt">
              골드제이의원은(이하 “본원”이라 합니다)은 이용자의 개인정보 보호를 매우 중요하게
              생각하며, 「개인정보보호법」, 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 등
              관련 법령을 준수하고 있습니다. 이에 따라 본원은 개인정보처리방침을 제정하고 이를
              홈페이지를 통해 공개하여, 이용자가 제공한 개인정보가 어떠한 용도와 방식으로 이용되고
              있으며 어떻게 안전하게 보호되고 있는지 알려드립니다. 본 방침은 법령·지침·내부방침
              변경에 따라 수시로 수정될 수 있으며, 변경 시 홈페이지 공지사항을 통해 공지합니다.
            </p>
            <div className="tit">개인정보수집과 이용에 대한 안내는 아래와 같습니다.</div>
            <div className="terms">
              <p className="txt">
                1. 수집하는 개인정보의 항목 및 수집방법 <br />
                2. 개인정보의 수집 및 이용목적 <br />
                3. 개인정보의 제3자 제공 <br />
                4. 개인정보의 보유 및 이용기간 <br />
                5. 개인정보의 파기 절차 및 방법 <br />
                6. 이용자 및 법정대리인의 권리와 행사 방법 <br />
                7. 동의 철회 및 회원 탈퇴 <br />
                8. 개인정보 자동 수집 장치(쿠키)의 설치 및 거부 <br />
                9. 영상정보처리기기 운영·관리에 관한 사항 <br />
                10. 개인정보의 안전성 확보 조치 <br />
                11. 개인정보 처리의 위탁 <br />
                12. 개인정보 보호책임자 <br />
                13. 정책 변경에 따른 고지의 의무
              </p>
            </div>
            <div className="tit">1. 수집하는 개인정보의 항목 및 수집방법</div>
            <p className="txt">
              본원은 진료 및 홈페이지 서비스를 제공하기 위해 필요한 최소한의 개인정보만을
              수집합니다.
              <br />만 14세 미만 아동의 경우 법정대리인의 동의를 통해 개인정보를 수집합니다.
            </p>
            <table className="table">
              <colgroup>
                <col style={{ width: '26.7%' }} />
                <col style={{ width: 'auto' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th scope="row">수집 항목</th>
                  <td>
                    <div className="bullet-list-wrap">
                      <div className="bullet-list">
                        회원가입 : 이름, 아이디, 비밀번호, 휴대폰 번호, 이메일
                      </div>
                      <div className="bullet-list">빠른 상담 : 이름, 연락처</div>
                      <div className="bullet-list">
                        자동 수집 항목 : IP 주소, 쿠키, 접속 로그, 브라우저 정보, 서비스 이용기록 등
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>수집 방법</th>
                  <td>
                    <div className="bullet-list-wrap">
                      <div className="bullet-list">
                        홈페이지를 통한 입력, 자동 수집 장치(쿠키 등), 상담 접수 시 수집
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="tit">2. 개인정보의 수집 및 이용목적</div>
            <p className="txt">본원은 수집한 개인정보를 다음의 목적을 위해 활용합니다.</p>
            <div className="bullet-list-wrap">
              <div className="bullet-list">진료예약 및 조회, 진료를 위한 본인 확인</div>
              <div className="bullet-list">서비스 이용에 따른 본인 식별 및 불만 처리</div>
              <div className="bullet-list">고지사항 전달 및 민원 응대</div>
              <div className="bullet-list">진료비 청구, 수납, 환불, 제증명서 발급</div>
              <div className="bullet-list">신규 서비스 및 이벤트 안내</div>
              <div className="bullet-list">접속 빈도, 서비스 이용 통계 분석</div>
              <div className="bullet-list">진료 및 안내, 결과 통보</div>
              <div className="bullet-list important">
                ※ 단, 본원은 이벤트·프로모션 등 광고성 정보 발송시 「정보통신망법」 제50조에 따라
                이용자의 사전 동의를 받은 경우에만 발송합니다.
              </div>
              <div className="bullet-list important">
                ※ 정보주체는 개인정보의 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 다만,
                필수 항목에 대한 동의를 거부할 경우 서비스 이용(상담, 예약 등)이 제한될 수 있습니다.
                선택 항목에 대한 동의를 거부하더라도 기본 서비스 이용에는 제한이 없습니다.
              </div>
            </div>
            <div className="tit">3. 개인정보의 제3자 제공</div>
            <p className="txt">
              본원은 원칙적으로 이용자의 개인정보를 외부에 제공하지 않습니다. 다만, 다음의 경우에는
              예외로 합니다.
            </p>
            <div className="bullet-list-wrap">
              <div className="bullet-list">이용자의 사전 동의를 받은 경우</div>
              <div className="bullet-list">법령에 의거하여 수사기관이나 공공기관이 요청한 경우</div>
              <div className="bullet-list">
                국민건강보험법 등 관계 법률에 따른 진료비 청구 목적의 제출
              </div>
              <div className="bullet-list">
                통계·학술연구 목적으로 특정 개인을 식별할 수 없는 형태로 제공하는 경우
              </div>
            </div>
            <div className="tit">4. 개인정보의 보유 및 이용기간</div>
            <p className="txt">
              본원은 수집 목적이 달성되거나 보유기간이 종료된 경우 지체 없이 파기합니다.
            </p>
            <div className="bullet-list-wrap">
              <div className="bullet-list">회원 정보 : 회원 탈퇴 후 30일 이내 파기</div>
              <div className="bullet-list">
                진료정보 : 의료법 시행규칙 제15조에 따라 진료기록 10년 보존
              </div>
              <div className="bullet-list">소비자 불만 및 분쟁 처리 기록 : 3년</div>
              <div className="bullet-list">신용정보 이용 기록 : 3년</div>
              <div className="bullet-list">본인확인 기록 : 6개월</div>
              <div className="bullet-list">방문(접속) 기록 : 3개월</div>
              <div className="bullet-list">
                단, 전자상거래법 등 관련 법령에 따라 일정 기간 보존이 필요한 경우는 해당 기간 동안
                보관
              </div>
            </div>
            <div className="tit">5. 개인정보의 파기 절차 및 방법</div>
            <div className="bullet-list-wrap">
              <div className="bullet-list">보유기간 경과 또는 처리 목적 달성 시 지체 없이 파기</div>
              <div className="bullet-list">전자적 파일: 복구 불가능한 기술적 방법으로 삭제</div>
              <div className="bullet-list">출력물: 분쇄기 또는 소각을 통해 파기</div>
            </div>
            <div className="tit">6. 이용자 및 법정대리인의 권리와 행사 방법</div>
            <div className="bullet-list-wrap">
              <div className="bullet-list">개인정보 열람, 정정, 삭제, 처리정지 요청 가능</div>
              <div className="bullet-list">권리 행사는 서면, 전화, 이메일 등으로 가능</div>
              <div className="bullet-list">
                만 14세 미만 아동의 경우 법정대리인이 개인정보에 대한 권리 행사
              </div>
            </div>
            <div className="tit">7. 동의 철회 및 회원 탈퇴</div>
            <div className="bullet-list-wrap">
              <div className="bullet-list">
                이용자는 언제든 개인정보 제공에 대한 동의를 철회할 수 있습니다.
              </div>
              <div className="bullet-list">회원 탈퇴 시 모든 개인정보는 즉시 삭제됩니다.</div>
              <div className="bullet-list">
                이용자는 개인정보 수집 및 이용에 동의하지 않을 권리가 있습니다.
              </div>
              <div className="bullet-list">
                다만, 동의 거부 시 서비스 이용(예약, 상담 등)에 제한이 있을 수 있습니다.
              </div>
            </div>
            <div className="tit">8. 개인정보 자동 수집 장치(쿠키)의 설치 및 거부</div>
            <p className="txt">
              본원은 귀하의 정보를 수시로 저장하고 찾아내는 ‘쿠키(cookie)’ 등을 운용합니다. 쿠키란
              의원의 웹사이트를 운영하는데 이용되는 서버가 귀하의 브라우저에 보내는 아주 작은 텍스트
              파일로서 귀하의 컴퓨터 하드디스크에 저장됩니다. 본원은(는) 다음과 같은 목적을 위해
              쿠키를 사용합니다.
            </p>
            <table className="table">
              <colgroup>
                <col style={{ width: '26.7%' }} />
                <col style={{ width: 'auto' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th scope="row">쿠키 등 사용 목적</th>
                  <td>
                    <div className="bullet-list-wrap">
                      <div className="bullet-list">로그인 유지 및 보안</div>
                      <div className="bullet-list">예약 및 이용기록 저장</div>
                      <div className="bullet-list">웹사이트 방문 통계 분석</div>
                      <div className="bullet-list">사용자 맞춤형 정보 제공</div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>쿠키 설정 거부 방법</th>
                  <td>
                    <div className="bullet-list-wrap">
                      <div className="bullet-list">
                        이용자는 웹 브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수 있습니다.
                      </div>
                    </div>
                    <div className="bullet-list-wrap">
                      <div className="bullet-list normal">[설정방법]</div>
                      <div className="bullet-list">
                        Chrome : 설정&gt;개인정보 및 보안&gt;쿠키 및 기타 사이트 데이터
                      </div>
                      <div className="bullet-list">Safari : 환경설정&gt;개인정보 보호</div>
                      <div className="bullet-list">
                        인터넷 익스플로러 : 도구&gt;인터넷옵션&gt;개인정보 탭&gt;고급 설정
                      </div>
                      <div className="bullet-list">
                        단, 귀하께서 쿠키 설치를 거부하였을 경우 서비스 제공에 어려움이 있을 수
                        있습니다.
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="tit">9. 영상정보처리기기 운영·관리에 관한 사항</div>
            <p className="txt">본원은 다음과 같이 영상정보처리기기를 설치·운영하고 있습니다.</p>
            <table className="table">
              <colgroup>
                <col style={{ width: '26.7%' }} />
                <col style={{ width: 'auto' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th scope="row">설치 근거</th>
                  <td>개인정보보호법 제25조 제1항</td>
                </tr>
                <tr>
                  <th>설치 목적</th>
                  <td>
                    <div className="bullet-list-wrap">
                      <div className="bullet-list">시설 안전 및 화재 예방</div>
                      <div className="bullet-list">고객·직원의 안전 확보</div>
                      <div className="bullet-list">범죄 예방 및 증거 확보</div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>설치 위치</th>
                  <td>출입구, 복도, 진료실 전방, 대기실, 시술실 등</td>
                </tr>
                <tr>
                  <th>촬영 시간</th>
                  <td>24시간 연속 촬영</td>
                </tr>
                <tr>
                  <th>보관 기간 및 보관 장소</th>
                  <td>
                    보관 기간 : 24시간 또는 운영시간 내<br />
                    보관 장소 : 서버실
                  </td>
                </tr>
                <tr>
                  <th>관리책임자 및 접근 권한자</th>
                  <td>
                    영상정보 관리책임자 : 총괄이사(성함)
                    <br />
                    연락처 : <a href="tel: 010-9521-7715">010-9521-7715</a>
                  </td>
                </tr>
                <tr>
                  <th>영상 정보 처리 방법</th>
                  <td>
                    처리 방식 : 녹화·보관 / 접근 통제
                    <br />
                    (주)에스원
                  </td>
                </tr>
                <tr>
                  <th>영상정보 확인 방법</th>
                  <td>개인정보 보호책임자에게 요청 후 열람 가능 (합당한 사유 필요)</td>
                </tr>
              </tbody>
            </table>
            <div className="tit">10. 개인정보의 안전성 확보 조치</div>
            <div className="bullet-list-wrap">
              <div className="bullet-list">개인정보 암호화 저장 및 전송</div>
              <div className="bullet-list">접근 제한 및 권한 관리</div>
              <div className="bullet-list">보안프로그램 설치 및 주기적 점검</div>
              <div className="bullet-list">내부 개인정보 보호 교육 시행</div>
            </div>
            <div className="tit">11. 개인정보 처리의 위탁</div>
            <p className="txt">본원은 안정적인 서비스 제공을 위해 다음과 같이 개인정보 처리 업무를 외부 전문업체에 위탁하고 있습니다.</p>
            <table className="table">
              <colgroup>
                <col style={{ width: '20.5%' }} />
                <col style={{ width: 'auto' }} />
                <col style={{ width: 'auto' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>위탁 업체</th>
                  <th>위탁 업무</th>
                  <th>개인정보 보유기간</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>(주)와커스</td>
                  <td>홈페이지 운영·유지보수, DB계정/권한 관리(최소권한 원칙), 보안패치/장애 대응</td>
                  <td>위탁계약 종료 시 즉시 파기<br/>(단, 법령상 보존이 필요하거나 백업본은 별도 보존기간 후 안전하게 파기)</td>
                </tr>
                <tr>
                  <td>카페24 주식회사</td>
                  <td>서버 호스팅 제공</td>
                  <td>위탁계약 종료 시 즉시 파기 (백업은 내부 정책상 보존기간 경과 후 파기)</td>
                </tr>
                <tr>
                  <td>(주)TNH</td>
                  <td>전자의무기록(EMR) 시스템 및 진료차트 프로그램 운영·유지보수, 진료기록 관리/예약 및 접수/수납 등 진료 관련 정보 처리를 위해 필요한 개인정보 관리</td>
                  <td>위탁계약 종료 시 즉시 파기</td>
                </tr>
                <tr>
                  <td>(주)에스원</td>
                  <td>보안 시스템 및 CCTV 관리 업무 담당, 영상정보 및 접근 관련 정보 관리</td>
                  <td>위탁계약 종료 시 즉시 파기</td>
                </tr>
              </tbody>
            </table>
            <div className="tit">12. 개인정보 보호책임자</div>
            <div className="bullet-list-wrap">
              <div className="bullet-list">개인정보 보호 책임자 : 총괄이사(성함)</div>
              <div className="bullet-list">소속 : 골드제이의원</div>
              <div className="bullet-list">연락처 : <a href="tel: 010-9521-7715">010-9521-7715</a></div>
              <div className="bullet-list">이메일 : <a href="mailto:goldjclinic123@naver.com">goldjclinic123@naver.com</a></div>
            </div>
            <div className="tit">13. 정책 변경에 따른 고지의 의무</div>
            <p className="txt">현 개인정보처리방침의 추가·삭제·수정이 있을 경우, 홈페이지 공지사항을 통해 개정 최소 7일 전에 안내합니다.</p>
            <div className="bullet-list-wrap">
              <div className="bullet-list">공고일자: 2025년 0월 0일</div>
              <div className="bullet-list">시행일자: 2025년 0월 0일</div>
            </div>
          </div>
        </div>
        {/* modal footer */}
        <div className="modal-footer"></div>
      </div>
    </div>
  );
}
