'use client';

import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import Image from 'next/image';
import { useAtomValue } from 'jotai';
import { isIntroFinishedAtom } from '@/stores/uiAtoms';
import { useDevice } from '@/hooks/useDevice';
import { usePathname } from 'next/navigation';
import { detectScrollDirection } from '@/lib/utils/scrollDetector';

// 푸터 모달

import { useAtom, useSetAtom } from 'jotai';
import { privacyModalAtom, termsModalAtom, patientModalAtom, paymentModalAtom } from '@/stores/uiAtoms';

export default function Footer() {
  const [isClose, setIsClose] = useState(false);
  const isDevice = useDevice();
  const quickCardRef = useRef();

  // 스크롤 상태
  const [isScroll, setIsScroll] = useState(true);
  const lastScroll = useRef(0);

  // footer-fixed-menu 폼 상태
  const [fixedFormData, setFixedFormData] = useState({
    name: '',
    phone: '',
    agree: false,
  });

  // quick-card 폼 상태
  const [quickFormData, setQuickFormData] = useState({
    name: '',
    phone: '',
    agree: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // 개인정보처리방침 불러오기
  const setPrivacyOpen = useSetAtom(privacyModalAtom);

  // 이용약관 불러오기
  const setTermsOpen = useSetAtom(termsModalAtom);

  // 환자의권리와의무 불러오기
  const setPatientOpen = useSetAtom(patientModalAtom);
  
  // 비급여 수가표 불러오기
  const setPaymentOpen = useSetAtom(paymentModalAtom);

  const pathname = usePathname();

  // 연락처 하이픈 형식으로 변환
  const formatPhoneNumber = (phone) => {
    const numbers = phone.replace(/[^0-9]/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 7)
      return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  };

  // footer-fixed-menu 폼 제출
  const handleFixedFormSubmit = async () => {
    if (!fixedFormData.agree) {
      alert('개인정보 수집·이용 및 활용에 동의해주세요.');
      return;
    }

    if (!fixedFormData.name.trim()) {
      alert('이름을 입력해주세요.');
      return;
    }

    if (!fixedFormData.phone.trim() || fixedFormData.phone.length < 10) {
      alert('올바른 연락처를 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      const formattedPhone = formatPhoneNumber(fixedFormData.phone);
      const referrer = typeof window !== 'undefined' ? document.referrer || '' : '';
      const device = isDevice || 'unknown';
      
      const response = await submitForm({
        code: 'QUICK',
        name: fixedFormData.name.trim(),
        hp: formattedPhone,
        title: '빠른 상담 신청',
        etc1: referrer,
        etc2: device,
      });

      if (response.success) {
        alert('상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.');
        setFixedFormData({ name: '', phone: '', agree: false });
      } else {
        alert(response.message || '상담 신청에 실패했습니다.');
      }
    } catch (error) {
      console.error('상담 신청 오류:', error);
      alert('상담 신청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // quick-card 폼 제출
  const handleQuickFormSubmit = async () => {
    if (!quickFormData.agree) {
      alert('개인정보 수집·이용 및 활용에 동의해주세요.');
      return;
    }

    if (!quickFormData.name.trim()) {
      alert('이름을 입력해주세요.');
      return;
    }

    if (!quickFormData.phone.trim() || quickFormData.phone.length < 10) {
      alert('올바른 연락처를 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      const formattedPhone = formatPhoneNumber(quickFormData.phone);
      const referrer = typeof window !== 'undefined' ? document.referrer || '' : '';
      const device = isDevice || 'unknown';
      
      const response = await submitForm({
        code: 'QUICK',
        name: quickFormData.name.trim(),
        hp: formattedPhone,
        title: '빠른 상담 신청',
        etc1: referrer,
        etc2: device,
      });

      if (response.success) {
        alert('상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.');
        setQuickFormData({ name: '', phone: '', agree: false });
        setIsClose(true); // 카드 닫기
      } else {
        alert(response.message || '상담 신청에 실패했습니다.');
      }
    } catch (error) {
      console.error('상담 신청 오류:', error);
      alert('상담 신청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = Math.max(window.scrollY, 0);

      detectScrollDirection(currentScroll, lastScroll, {
        onScrollDown: () => setIsScroll(false),
        onScrollUp: () => setIsScroll(true),
        onScrollTop: () => setIsScroll(true),
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isIntroFinished = useAtomValue(isIntroFinishedAtom);

  const toggleClose = () => {
    isClose ? setIsClose(false) : setIsClose(true);
  };

  useEffect(() => {
    const segments = pathname.split('/').filter(Boolean);
    const isHome = segments.length === 0 || segments.length === 1;
  
    if (!isHome || isIntroFinished) {
      gsap.to(quickCardRef.current, {
        opacity: 1,
        delay: 3.5,
      });
    }
  }, [isIntroFinished, pathname]);

  return (
    <>
      <footer>
        <div className="footer-info">
          <ul className="footer-address">
            <li>주소. 서울 강남구 테헤란로 408 대치빌딩 8층</li>
            <li>사업자등록번호. 821-23-01332</li>
            <li>상호명. 골드제이의원 | 대표자명. 이현주</li>
            <li>외국인환자유치등록번호. M-2024-01-08-7624호</li>
          </ul>
          <div className="footer-time">
            <div className="tit">( Clinic Hours )</div>
            <dl>
              <dt>평&nbsp;&nbsp;&nbsp;일</dt>
              <dd>10:00 - 19:30</dd>
            </dl>
            <dl>
              <dt>토요일</dt>
              <dd>10:30 - 16:00</dd>
            </dl>
            <dl>
              <dt>점&nbsp;&nbsp;&nbsp;심</dt>
              <dd>13:00 - 14:00</dd>
            </dl>
          </div>
          <div className="footer-copy">
            <ul className="copy-sns">
              <li>
                <Link href="#">
                  <Image src="/images/icons/icon-copy-sns01.svg" alt="" fill quality={90} />
                </Link>
              </li>
              <li>
                <Link href="#">
                  <Image src="/images/icons/icon-copy-sns02.svg" alt="" fill quality={90} />
                </Link>
              </li>
              <li>
                <Link href="#">
                  <Image src="/images/icons/icon-copy-sns03.svg" alt="" fill quality={90} />
                </Link>
              </li>
              <li>
                <Link href="#">
                  <Image src="/images/icons/icon-copy-sns04.svg" alt="" fill quality={90} />
                </Link>
              </li>
            </ul>
            <ul className="members">
              <li>
                <button type="button" onClick={() => setPaymentOpen(true)}>비급여수가표</button>
              </li>
              <li>
                <button type="button" onClick={() => setTermsOpen(true)}>이용약관</button>
              </li>
              <li>
                <button type="button" onClick={() => setPrivacyOpen(true)}>개인정보처리방침</button>
              </li>
              <li>
                <button type="button" onClick={() => setPatientOpen(true)}>환자의권리와의무</button>
              </li>
            </ul>
            <div className="copyright">
              <p>Copyright ⓒ gold J clinic. All rights reserved.</p>
              <p>( Design By Wacus )</p>
            </div>
          </div>
        </div>
        <div className="milestone">
          <Image src="/images/common/img-footer-demo.png" alt="" fill quality={90} />
        </div>
      </footer>

      <div className={`footer-fixed-menu ${isScroll ? 'scroll-down' : ''}`}>
      <form
          className="inp-con"
          onSubmit={async (e) => {
            e.preventDefault();
            await handleFixedFormSubmit();
          }}
        >
          <div className="inp-wrap name">
          <label htmlFor="fixed-name"></label>
            <input
              type="text"
              id="fixed-name"
              name="name"
              placeholder="이름"
              value={fixedFormData.name}
              onChange={(e) =>
                setFixedFormData({ ...fixedFormData, name: e.target.value })
              }
              required
            />
          </div>
          <div className="inp-wrap phone">
          <label htmlFor="fixed-phone"></label>
            <input
              type="tel"
              id="fixed-phone"
              name="phone"
              placeholder="연락처"
              value={fixedFormData.phone}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                setFixedFormData({ ...fixedFormData, phone: value });
              }}
              maxLength={11}
              required
            />
          </div>
          <button type="submit" className="agree-btn" disabled={isSubmitting}>
            <span>{isSubmitting ? '처리 중...' : '상담 신청'}</span>
          </button>
          </form>
        <div className="inp-agree">
          <div className="inp-wrap agree">
          <input
              type="checkbox"
              id="fixed-agree"
              name="agree"
              checked={fixedFormData.agree}
              onChange={(e) =>
                setFixedFormData({ ...fixedFormData, agree: e.target.checked })
              }
              required
            />
            <label htmlFor="fixed-agree">
              <span>[필수] 개인정보 수집·이용 및 활용에 동의합니다</span>
            </label>
          </div>
        </div>
      </div>

      <div className="quick-menu">
            <ul>
              <li className="quick-list">
                <Link href={"/ko/promotion"}>
                  <div className="img-box">
                    <Image src="/images/icons/icon-sns01-quick.svg" alt="" fill quality={90} />
                  </div>
                  <span>프로모션</span>
                </Link>
                <div className="quick-hr"></div>
              </li>
              <li className="quick-list">
                <Link href="#">
                  <div className="img-box">
                    <Image src="/images/icons/icon-sns02-quick.svg" alt="" fill quality={90} />
                  </div>
                  <span>카톡상담</span>
                </Link>
                <div className="quick-hr"></div>
              </li>
              <li className="quick-list">
                <Link href="#">
                  <div className="img-box">
                    <Image src="/images/icons/icon-sns03-quick.svg" alt="" fill quality={90} />
                  </div>
                  <span>시술 예약</span>
                </Link>
                <div className="quick-hr"></div>
              </li>
              <li className="quick-list">
                <Link href={"/ko/review"}>
                  <div className="img-box">
                    <Image src="/images/icons/icon-sns04-quick.svg" alt="" fill quality={90} />
                  </div>
                  <span>전후 사진</span>
                </Link>
              </li>
            </ul>
          </div>
          <div className={`quick-card ${isClose ? 'close' : ''}`} ref={quickCardRef}>
            <button className="close-card" onClick={toggleClose}>
              <Image src="/images/icons/icon-close.svg" alt="" fill quality={90} />
            </button>
            <div className="card back"></div>
            <div className="card inner">
              <div className="tit">금손닥터에게 빠른 상담하기</div>
              <form
                className="inp-con"
                onSubmit={async (e) => {
                  e.preventDefault();
                  await handleQuickFormSubmit();
                }}
              >
                <div className="inp-wrap name">
                <label htmlFor="quick-name"></label>
                  <input
                    type="text"
                    id="quick-name"
                    name="name"
                    placeholder="이름"
                    value={quickFormData.name}
                    onChange={(e) =>
                      setQuickFormData({ ...quickFormData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="inp-wrap phone">
                <label htmlFor="quick-phone"></label>
                  <input
                    type="tel"
                    id="quick-phone"
                    name="hp"
                    placeholder="연락처"
                    value={quickFormData.phone}
                    onChange={(e) => {
                      // 숫자만 입력 허용
                      const value = e.target.value.replace(/[^0-9]/g, '');
                      setQuickFormData({ ...quickFormData, phone: value });
                    }}
                    maxLength={11}
                    required
                  />
                </div>
                </form>
              <div className="inp-agree">
                <div className="inp-wrap agree">
                <input
                    type="checkbox"
                    id="quick-agree"
                    name="agree"
                    checked={quickFormData.agree}
                    onChange={(e) =>
                      setQuickFormData({
                        ...quickFormData,
                        agree: e.target.checked,
                      })
                    }
                    required
                  />
                  <label htmlFor="quick-agree">
                    <span>[필수] 개인정보 수집·이용 및 활용에 동의합니다</span>
                  </label>
                </div>
              </div>
              <button
                type="button"
                className="txt"
                onClick={handleQuickFormSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? '처리 중...' : '빠른 상담신청'}
              </button>
            </div>
            <div className="card front"></div>
          </div>
          <div className={`card-folded ${isClose ? 'active' : ''}`} onClick={toggleClose}>
            <button className="folded">
              <div className="img-box">
                <Image src="/images/common/img-folded.png" alt="" fill quality={90} />
              </div>
              <span>빠른 상담</span>
            </button>
          </div>

      {/* {isDevice && (isDevice === 'tablet' || isDevice === 'mobile') ? (
        <>
          <div className={`footer-fixed-menu ${isScroll ? 'scroll-down' : ''}`}>
            <div className="inp-con">
              <div className="inp-wrap name">
                <label htmlFor="name"></label>
                <input type="text" id="name" name="name" placeholder="이름" />
              </div>
              <div className="inp-wrap phone">
                <label htmlFor="phone"></label>
                <input type="tel" id="phone" name="phone" placeholder="연락처" />
              </div>
              <button className="agree-btn">
                <span>상담 신청</span>
              </button>
            </div>
            <div className="inp-agree">
              <div className="inp-wrap agree">
                <input type="checkbox" id="agree" name="agree" required />
                <label htmlFor="agree">
                  <span>[필수] 개인정보 수집·이용 및 활용에 동의합니다</span>
                </label>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
        </>
      )} */}
    </>
  );
}
