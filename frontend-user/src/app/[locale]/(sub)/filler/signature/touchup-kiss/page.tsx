'use client';

import styles from './page.module.scss';
import { useDevice } from '@/hooks/useDevice';
import SubCardSection from '@/components/sub/SubCardSection/page';
import Image from 'next/image';

const cards = [
  {
    title: "입체감 + 윤곽선의 완벽한 조화",
    txt: <>입술 중앙의 볼륨은 자연스럽게 살리고,
테두리 라인은 또렷하게 정돈하여 볼륨과 윤곽의 밸런스를 동시에 잡아 생기 있는 인상을 만들어줍니다.</>,
    img: "/images/sub/img-touchupkiss-card01.jpg",
  },
  {
    title: "부위별 맞춤 필러 사용으로 정밀한 결과",
    txt: <>입술의 두께, 길이, 모양, 피부 톤 등을 고려해 정교하게 
    시술합니다.
    입술 중심부에는 탄성을 윤곽 라인에는 리프팅 효과를 주어 입술 전체의 입체감과 촉감을 섬세하게 조정합니다.</>,
    img: "/images/sub/img-touchupkiss-card02.jpg",
  },
  {
    title: "한층 더 세련된 입술 디자인 ",
    txt: <>얼굴형과 이목구비 비율에 맞춰
    입술 폭과 곡선 비율을 
    미세 조정함으로써, “디자인이 있는 입술”로 완성되는 것이 가장 큰 차별점입니다.</>,
    img: "/images/sub/img-touchupkiss-card03.jpg",
  },
]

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
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap">
          <div className="sub-tit">Advantages of Touchup Kiss</div>
          <div className="tit">터치업 키스의 장점</div>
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
