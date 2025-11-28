'use client';

import styles from './page.module.scss';
import { useDevice } from '@/hooks/useDevice';
import SubCardSection from '@/components/sub/SubCardSection/page';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const cards = [
  {
    title: '절개없는 비수술적 리프팅',
    txt: (
      <>
        울쎄라는 절개 없이 초음파 에너지를 사용합니다. 흉터나 긴 회복 기간 걱정 없이, 시술 직후 바로
        일상생활이 가능합니다.
      </>
    ),
    img: '/images/sub/img-ulthera-card01.jpg',
  },
  {
    title: '피부 속 깊은 층까지 정확한 타깃',
    txt: (
      <>
        피부 탄력의 핵심인 SMAS층까지 에너지를 전달합니다. 겉만 당기는 것이 아닌 속 구조를 탄탄하게
        잡아 근본적인 리프팅 효과를 유도합니다.
      </>
    ),
    img: '/images/sub/img-ulthera-card02.jpg',
  },
  {
    title: '절개없는 비수술적 리프팅',
    txt: (
      <>
        시술 후 콜라겐 생성이 지속적으로 촉진됩니다. 시간이 지날수록 본래 피부가 좋아진 듯한
        자연스러운 변화가 지속되는 것이 울쎄라 리프팅의 가장 큰 장점입니다.
      </>
    ),
    img: '/images/sub/img-ulthera-card03.jpg',
  },
];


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
          <Image
            className="only-pc"
            src={'/images/sub/img-scan-ulthera01.png'}
            alt=""
            width={845}
            height={480}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-scan-ulthera01-mob.png'}
            alt=""
            width={335}
            height={173}
          />
        </div>
      </div>
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap">
          <div className="sub-tit">Advantages of Ulthera</div>
          <div className="tit">울쎄라 리프팅의 장점</div>
        </div>
        <div className={`card-wrap col-${cards.length}`}>
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
    </>
  );
}
