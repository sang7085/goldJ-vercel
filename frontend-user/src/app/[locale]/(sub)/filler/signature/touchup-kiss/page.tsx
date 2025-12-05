'use client';

import styles from './page.module.scss';
import { useDevice } from '@/hooks/useDevice';
import SubCardSection from '@/components/sub/SubCardSection/page';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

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

  // video motion start
  const videoSecRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLDivElement | null>(null);
  const wallLeftRef = useRef<HTMLDivElement | null>(null);
  const wallRightRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!videoSecRef.current || !wallLeftRef.current || !wallRightRef.current) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: videoSecRef.current,
        start: "top top",
        onEnter: () => {
          gsap.to(videoRef.current, {
            opacity: 1,
            duration: 1,
          })
          gsap.to(wallLeftRef.current, {
            left: "-50%",
            duration: 2,
          });
          gsap.to(wallRightRef.current, {
            right: "-50%",
            duration: 2,
          });
        },
      },
    });

    return () => {
      tl.kill();
    };
  }, []);

  // video motion end
  return (
    <>
      <div className={`tit-sec sub-hero-section`}>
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
      <div className="tit-sec video-visual-section" ref={videoSecRef}>
        <div className="tit-wrap">
          <div className="sub-tit">The Authority in Lip Filler</div>
          <div className="tit">입술 디자인의 기준을 만듭니다.</div>
          <div className="txt">
            레스틸렌 공식 LMT가 직접 연구 · 시술하는 ‘터치업 키스’
            <br className="only-pc"/>
            입술 시술은 단순한 볼륨 주입이 아니라, 움직임 · 탄성 · 윤곽을 모두 고려한 정교한 디자인
            시술입니다.
            <br className="only-pc"/>
            골드제이는 갈더마(Galderma) 레스틸렌 공식 LMT(Local Mentor Trainer)로 활동 중인 전문의가
            직접 프로토콜을 연구 · 개발하며,
            <br className="only-pc"/>
            안전하고 자연스러운 입체 입술 디자인을 구현하는 ‘터치업키스 프로그램’을 운영합니다.
          </div>
        </div>
        <div className="video-wrap" ref={videoRef}>
          <div className="video-box">
            <div className="wall-wrap">
              <div className="wall left-wall" ref={wallLeftRef}></div>
              <div className="wall right-wall" ref={wallRightRef}></div>
            </div>
            <video src="/videos/sub-video-section01.mp4" autoPlay playsInline muted loop></video>
          </div>
        </div>
      </div>
    </>
  );
}
