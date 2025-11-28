'use client';

import styles from './page.module.scss';
import { useDevice } from '@/hooks/useDevice';
import SubHeroSection from '@/components/sub/SubHeroSection/page';
import Image from 'next/image';

export default function TouchUpKissPage() {
  const isDevice = useDevice();
  return (
    <>
      <div className={`tit-sec sub-hero-section ${styles.customImgSec}`}>
        <div className="tit-wrap">
          <div className="sub-tit">About Touchup Kiss</div>
          <div className="tit">터치업 키스란?</div>
          <p className="txt">
            입술은 '입체감'과 '라인'의 조화가 중요합니다. <br />
            골드제이의 기존 가로확장 입술필러는 자연스러운 볼륨감을 살리는 데 초점을 맞춘 시술이며{' '}
            <br />
            여기에 입술 라인을 더 정리하고 싶은 분들을 위해 새로운 솔루션인 Touchup Kiss 프로그램을
            선보이게 되었습니다. <br />
            골드제이 Touchup Kiss는 입술 중앙의 볼륨을 살리면서, 입술선(Line)을 정교하게 다듬는 이중
            설계 시술로 입체감과 라인을 동시에 개선합니다.
          </p>
        </div>
        <div className="img-box">
          <Image className="only-pc" src={'/images/sub/img-touchup-kiss01.png'} alt="" width={1440} height={500} />
          <Image className="only-mob" src={'/images/sub/img-touchup-kiss01-mob.png'} alt="" width={332} height={133} />
        </div>
      </div>
    </>
  );
}
