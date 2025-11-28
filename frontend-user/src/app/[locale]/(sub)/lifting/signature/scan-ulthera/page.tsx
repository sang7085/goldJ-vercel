'use client';

import styles from './page.module.scss';
import { useDevice } from '@/hooks/useDevice';
import SubHeroSection from '@/components/sub/SubHeroSection/page';
import Image from 'next/image';

export default function ScanUltheraPage() {
  const isDevice = useDevice();
  return (
    <>
      <div className={`tit-sec sub-hero-section ${styles.customImgSec}`}>
        <div className="tit-wrap">
          <div className="sub-tit">About Ulthera</div>
          <div className="tit">울쎄라 리프팅이란?</div>
          <p className="txt">
            울쎄라 리프팅은 고강도 집속 초음파 에너지를 피부 속 깊은 SMAS층에 정확히 전달하여 처진
            피부를 속부터 탄탄하게 당겨주는 비수술적 리프팅입니다. <br />턱 선, 볼, 이중 턱 등 고민
            부위의 리프팅은 물론 콜라겐 재생을 촉진하여 시간이 지날수록 피부 탄력이 증가하는
            자연스럽고 강력한 안티에이징 효과를 선사합니다.
          </p>
        </div>
        <div className="img-box">
          <Image className="only-pc" src={'/images/sub/img-scan-ulthera01.png'} alt="" width={845} height={480} />
          <Image className="only-mob" src={'/images/sub/img-scan-ulthera01-mob.png'} alt="" width={335} height={173} />
        </div>
      </div>
    </>
  );
}
