'use client';

import styles from './page.module.scss';
import { useDevice } from '@/hooks/useDevice';
import SubCardSection from '@/components/sub/SubCardSection/page';
import Image from 'next/image';

const cards = [
  {
    title: "진피층 깊은 곳까지 자극하는 고주파 리프팅",
    txt: <>고주파 에너지가 피부 속 진피층을 직접 가열하여 콜라겐을 수축시키고, 새로운 콜라겐 생성을 촉진합니다.
시간이 지날수록 피부가 점점 탄탄하고 매끄럽게 변합니다.</>,
    img: "/images/sub/img-thermage-card01.jpg",
  },
  {
    title: "균일한 열 전달로 자극 최소화",
    txt: <>정교한 팁 구조와 쿨링 시스템으로 피부 표면은 보호하고, 필요한 부위에만 에너지를 균일하게 전달합니다.
불필요한 자극 없이 편안하고 안정적인 시술이 가능합니다.</>,
    img: "/images/sub/img-thermage-card02.jpg",
  },
  {
    title: "모공축소와 피부결 개선 ",
    txt: <>리프팅 효과뿐 아니라 모공 축소와 피부 결 개선 효과도 있어 전반적인 피부 톤과 질감 개선에 도움을 줍니다.</>,
    img: "/images/sub/img-thermage-card03.jpg",
  },
]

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
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap">
          <div className="sub-tit">Advantages of Thermage FLX</div>
          <div className="tit">웜업 써마지 FLX의 장점</div>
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
