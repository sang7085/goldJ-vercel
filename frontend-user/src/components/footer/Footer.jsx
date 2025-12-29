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

  // 개인정보처리방침 불러오기
  const setPrivacyOpen = useSetAtom(privacyModalAtom);

  // 이용약관 불러오기
  const setTermsOpen = useSetAtom(termsModalAtom);

  // 환자의권리와의무 불러오기
  const setPatientOpen = useSetAtom(patientModalAtom);
  
  // 비급여 수가표 불러오기
  const setPaymentOpen = useSetAtom(paymentModalAtom);

  const pathname = usePathname();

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
              <div className="inp-con">
                <div className="inp-wrap name">
                  <label htmlFor="name"></label>
                  <input type="text" id="name" name="name" placeholder="이름" />
                </div>
                <div className="inp-wrap phone">
                  <label htmlFor="phone"></label>
                  <input type="tel" id="phone" name="phone" placeholder="연락처" />
                </div>
              </div>
              <div className="inp-agree">
                <div className="inp-wrap agree">
                  <input type="checkbox" id="agree" name="agree" required />
                  <label htmlFor="agree">
                    <span>[필수] 개인정보 수집·이용 및 활용에 동의합니다</span>
                  </label>
                </div>
              </div>
              <button className="txt">빠른 상담신청</button>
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
