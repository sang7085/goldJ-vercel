'use client';

import styles from './page.module.scss';
import { useDevice } from '@/hooks/useDevice';
import SubHeroSection from '@/components/sub/SubHeroSection/page';
import Image from 'next/image';

export default function ThermageFlxPage() {
  const isDevice = useDevice();
  return (
    <>
      <div className={`tit-sec sub-hero-section ${styles.customImgSec}`}>
        <div className="tit-wrap">
          <div className="sub-tit">About warm-up Thermage FLX</div>
          <div className="tit">웜엄 써마지 FLX란?</div>
          <p className="txt">
            웜업 써마지 FLX는 강력한 써마지 리프팅 효과는 그대로 유지하면서 시술 전 서서히 열을 가하는 '웜업 단계'를 통해 통증에 대한 부담을 획기적으로 낮춘 혁신적인 솔루션입니다. 이 새로운 방식을 통해 피부 자극은 줄이고 콜라겐 생성을 더욱 서서히 유도하여, 편안하게 만족도 높은 탄력 개선 효과를 경험할 수 있습니다.
          </p>
        </div>
        <div className="img-box">
          <Image className="only-pc" src={'/images/sub/img-thermage-flx01.png'} alt="" width={1440} height={600} />
          <Image className="only-mob" src={'/images/sub/img-thermage-flx01-mob.png'} alt="" width={332} height={138} />
        </div>
      </div>
    </>
  );
}
