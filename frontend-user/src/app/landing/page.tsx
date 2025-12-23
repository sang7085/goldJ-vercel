'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { getBoard, BoardData } from '@/lib/api/board';
import { submitForm } from '@/lib/api/submission';
import { convertImageUrl, convertImageUrls } from '@/lib/utils/backend-image';
import { getCurrentFullUrl } from '@/lib/utils/getCurrentFullUrl';
import { getFormattedHp } from '@/lib/utils/getFormattedHp';
import './landing-reset.css';
import { ApiResponse } from '@/types/api.type';

export default function LandingPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [landingData, setLandingData] = useState<BoardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 파라미터 추출
  const seq = searchParams.get('seq');

  useEffect(() => {
    const fetchLandingData = async () => {
      if (!seq) {
        setIsLoading(false);
        router.push('/not-found');
        return;
      }

      try {
        const response = await getBoard(Number(seq), false);
        
        if (!response.success || !response.data) {
          setIsLoading(false);
          router.push('/not-found');
          return;
        }

        // status 체크 
        if (response.data.isActive === 0) {
          setIsLoading(false);
          router.push('/not-found');
          return;
        }

        setLandingData(response.data);
        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setIsLoading(false);
        router.push('/not-found');
      }
    };

    fetchLandingData();
  }, [seq, router]);

  useEffect(() => {
    if (landingData) {
      // 페이지 타이틀 설정
      document.title = landingData.title;
    }
  }, [landingData]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(getFormattedHp(e.target.value));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 유효성 검사
    const nameValue = name.trim();
    const phoneDigits = phone.replace(/[^0-9]/g, '');

    if (nameValue === '') {
      alert('이름을 입력해주세요.');
      return;
    }

    if (!/^[가-힣a-zA-Z\s]{2,20}$/.test(nameValue)) {
      alert('이름은 2~20자의 한글 또는 영문만 입력해주세요.');
      return;
    }

    if (phoneDigits === '') {
      alert('연락처를 입력해주세요.');
      return;
    }

    if (!(phoneDigits.length === 10 || phoneDigits.length === 11)) {
      alert('연락처는 숫자 10~11자리로 입력해주세요.');
      return;
    }

    if (!privacyAgreed) {
      alert('개인정보처리방침동의를 해주세요.');
      return;
    }

    if (!landingData || !seq) {
      alert('잘못된 요청입니다.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Facebook Pixel Contact 이벤트 트리거
      // if (typeof window !== 'undefined' && (window as any).fbq) {
      //   (window as any).fbq('track', 'CompleteRegistration');
      // }

      const referrer = document.referrer || '';
      const refererUrl = getCurrentFullUrl();

      const response = await submitForm({
        code: 'LANDING',
        cate: seq,
        name: nameValue,
        hp: phone,
        title: landingData.title,
        etc1: referrer,
        etc2: refererUrl,
      });

      if (response.success) {
        router.push(`/landing/complete?seq=${seq}`);
      } else {
        // 백엔드에서 보낸 message가 있으면 그걸 사용, 없으면 기본 메시지
        alert(response.message || '신청에 실패했습니다.');
      }
    } catch (error) {
      console.error(error);
      // catch 블록에서는 error가 ApiResponse일 수도 있고 다른 에러일 수도 있음
      if (error && typeof error === 'object' && 'message' in error) {
        alert((error as { message: string }).message);
      } else {
        alert('신청에 실패했습니다.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // 이미지 파일인지 확인
  const isImageFile = (url: string) => {
    if (!url) return false;
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg'];
    const lowerUrl = url.toLowerCase();
    return imageExtensions.some(ext => lowerUrl.includes(ext));
  };

  if (isLoading) {
    return (
      <div className="loading">
        <p>로딩 중...</p>
      </div>
    );
  }

  // 에러가 발생하거나 데이터가 없으면 404 페이지로 리다이렉트 (useEffect에서 이미 처리됨)
  if (!landingData || !seq) {
    return null;
  }

  // attachments에서 이미지 필터링
  const imageUrls = landingData.attachments
    ? convertImageUrls(landingData.attachments.filter(isImageFile))
    : [];

  // 폼 사용 여부
  const showForm = landingData.etc1 === '1';

  // 여백 설정 
  const leftRightMargin = landingData.etc2 ? parseInt(landingData.etc2, 10) || 0 : 0;

  return (
    <div className="landingPage">
      <div className="container">
        {/* 메인 이미지 영역 */}
        <div className="imageSection">
          {imageUrls.length > 0 ? (
            imageUrls.map((imageUrl, index) => {
              return (
                <div key={index} className="imageWrapper" style={{ paddingLeft: `${leftRightMargin}px`, paddingRight: `${leftRightMargin}px` }}>
                  <Image
                    src={imageUrl}
                    alt=""
                    width={1000}
                    height={1000}
                    className="image"
                    style={{ width: leftRightMargin > 0 ? `calc(100% - ${leftRightMargin * 2}px)` : '100%', maxWidth: '1000px', height: 'auto' }}
                    unoptimized
                  />
                </div>
              );
            })
          ) : (
            <div className="noImage">
              <p>이미지가 없습니다.</p>
            </div>
          )}
        </div>
      </div>

      {/* 하단 신청 폼 */}
      {showForm && (
        <div className="btmApplyWrap">
          <form onSubmit={handleSubmit} className="btmApply">
            <div className="btmApplyL">
              <div className="leftTxt">
                <strong>빠른 상담 신청</strong>
              </div>
            </div>

            <div className="btmApplyR">
              <div className="inputWrap">
                <input
                  id="name"
                  type="text"
                  placeholder="이름"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  id="num"
                  type="text"
                  placeholder="연락처"
                  name="hp"
                  value={phone}
                  onChange={handlePhoneChange}
                  required
                />
              </div>

              <div className="bottomRow">
                <div className="privacyAgree">
                  <input
                    type="checkbox"
                    id="pri_agree_chk"
                    checked={privacyAgreed}
                    onChange={(e) => setPrivacyAgreed(e.target.checked)}
                    required
                  />
                  <label htmlFor="pri_agree_chk">개인정보처리방침동의</label>
                </div>

                <div className="btnBox">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? '신청 중...' : '신청하기'}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

