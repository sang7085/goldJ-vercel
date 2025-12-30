'use client';
import "./liftingFillerSec.scss"
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState } from 'react';
import {
  OrbitControls,
  useGLTF,
  Environment,
  useAnimations,
  OrthographicCamera,
  PerspectiveCamera,
} from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import Image from 'next/image';

import Spline from '@splinetool/react-spline';
import * as THREE from 'three';
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { useDevice } from '@/hooks/useDevice';

useGLTF.preload('/models/camera_animation_new light.glb');
RectAreaLightUniformsLib.init();

const liftingData = [
  {
    url: "/ko/lifting/signature/thermage-flx",
    img: '/images/common/img-lifting-01.png',
    imgOn: '/images/common/img-lifting-01-on.png',
    mobImg: '/images/common/img-lifting-01-mob.png',
    mobTxt: '써마지FLX',
  },
  {
    url: "/ko/lifting/signature/scan-ulthera",
    img: '/images/common/img-lifting-02.png',
    imgOn: '/images/common/img-lifting-02-on.png',
    mobImg: '/images/common/img-lifting-02-mob.png',
    mobTxt: '스캔울쎄라',
  },
  {
    url: "/ko/lifting/standard/titanium",
    img: '/images/common/img-lifting-03.png',
    imgOn: '/images/common/img-lifting-03-on.png',
    mobImg: '/images/common/img-lifting-03-mob.png',
    mobTxt: '티타늄',
  },
  {
    url: "/ko/lifting/standard/oligio",
    img: '/images/common/img-lifting-04.png',
    imgOn: '/images/common/img-lifting-04-on.png',
    mobImg: '/images/common/img-lifting-04-mob.png',
    mobTxt: '올리지오',
  },
];

const fillerData = [
  {
    url: "/ko/filler/signature/touchup-kiss",
    img: '/images/common/img-filler-01.png',
    imgOn: '/images/common/img-filler-01-on.png',
    mobImg: '/images/common/img-filler-01-mob.png',
    mobTxt: (
      <>
        터치업 <br /> 키스
      </>
    ),
  },
  {
    url: "/ko/filler/signature/bright-eyes",
    img: '/images/common/img-filler-02.png',
    imgOn: '/images/common/img-filler-02-on.png',
    mobImg: '/images/common/img-filler-02-mob.png',
    mobTxt: (
      <>
        브라이트 <br /> 아이즈
      </>
    ),
  },
  {
    url: "/ko/lifting/standard/custom-forehead",
    img: '/images/common/img-filler-03.png',
    imgOn: '/images/common/img-filler-03-on.png',
    mobImg: '/images/common/img-filler-03-mob.png',
    mobTxt: (
      <>
        커스텀 <br /> 이마필러
      </>
    ),
  },
];

export default function LiftingFillerSec() {
  const actionRef = useRef();
  const liftingRef = useRef();
  const splineRef = useRef();
  const fillerRef = useRef();
  const canvasRef = useRef();
  const fillerInfo = useRef();
  const liftingInfo = useRef();
  const circlePathRef = useRef();
  const splineWrapRef = useRef();
  const camRef = useRef();
  const isDevice = useDevice();

  const hideTxtRef1 = useRef();
  const hideTxtRef2 = useRef();
  const hideTxtRef3 = useRef();
  const hideTxtRef4 = useRef();

  const headRef = useRef(null);
  const [splineReady, setSplineReady] = useState(false);
  const [headReady, setHeadReady] = useState(false);

  function splineLoad(app) {
    splineRef.current = app;
    // headRef.current = app.findObjectByName('Head');
    setSplineReady(true);
  }

  useEffect(() => {
    if (!splineReady) return;
    if (!splineRef.current) return;
  
    let check = setInterval(() => {
      const cam = splineRef.current?._camera;
  
      if (cam) {
        console.log("🎉 Camera Ready!");
        clearInterval(check);
  
        if (isDevice === "pc") cam.zoom = 0.7;
        if (isDevice === "tablet") cam.zoom = 0.4;
        if (isDevice === "mobile") cam.zoom = 0.3;
  
        cam.updateProjectionMatrix();
      }
    }, 50);
  
    return () => clearInterval(check);
  }, [isDevice, splineReady]);

  useEffect(() => {
    if (!splineReady) return;
  
    const timer = setInterval(() => {
      if (!splineRef.current) return;
  
      const head = splineRef.current.findObjectByName("Head");
  
      if (head) {
        console.log("🎉 Head Ready!", head);
        headRef.current = head;
        setHeadReady(true);
        clearInterval(timer);
      }
    }, 50);
  
    return () => clearInterval(timer);
  }, [splineReady]);

  // scrub
  useEffect(() => {
    if (!headReady) return; // head 준비될 때까지 절대 실행 안됨
    const setLeft = gsap.quickSetter(splineWrapRef.current, 'left', '%');
    const setOpacity = gsap.quickSetter(fillerInfo.current, 'opacity');
  
    ScrollTrigger.create({
      trigger: liftingRef.current,
      start: 'bottom center',
      end: 'bottom+=20% center',
      scrub: 1,
      onUpdate(self) {
        const p = self.progress;
  
        // 🔥 rotation — 모바일/PC 모두 적용됨
        headRef.current.rotation.y = THREE.MathUtils.lerp(0, -1.5, p);
  
        // 💻 PC 전용 position 이동
        if (isDevice === "pc") {
          headRef.current.position.x = THREE.MathUtils.lerp(0, 0, p);
          setLeft(THREE.MathUtils.lerp(7, 49, p));
        }
        setOpacity(p);
      },
    });
  }, [headReady, isDevice]);

  useEffect(() => {
    gsap.to(hideTxtRef1.current, {
      clipPath: 'inset(0 0 0 0%)',
      scrollTrigger: {
        trigger: liftingRef.current,
        start: 'top top',
        end: 'bottom bottom-=10%',
        toggleActions: 'play reverse play reverse',
      },
    });
  }, []);

  // filler 진입 애니메이션
  useEffect(() => {
    if (!isDevice) return;

    gsap.set(circlePathRef.current, {
      xPercent: -50,
    });

    if (isDevice === 'pc') {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: fillerRef.current,
          start: 'bottom-=10% bottom',
          end: '+=200%',
          scrub: 1,
        },
      });
      tl.to(circlePathRef.current, {
        scale: 3,
        bottom: '-70%',
        duration: 1,
      }).to(
        canvasRef.current,
        {
          opacity: 0,
          duration: 0.5,
        },
        '<'
      );
    } else {
      gsap.set(canvasRef.current, {
        opacity: 1,
      });
      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: fillerRef.current,
          start: 'bottom-=10% bottom',
          end: '+=100%',
          scrub: 1,
        },
      });
      tl2.to(circlePathRef.current, {
        scale: 3,
        bottom: '-30%',
        duration: 1,
      });
    }
  }, [isDevice]);

  useEffect(() => {
    gsap.to([hideTxtRef2.current, hideTxtRef3.current, hideTxtRef4.current], {
      clipPath: 'inset(0 0 0 0%)',
      scrollTrigger: {
        trigger: fillerRef.current,
        start: 'top top',
        end: 'bottom bottom-=10%',
        toggleActions: 'play reverse play reverse',
      },
    });
  }, []);

  return (
    <section className="lifting-filler-sec">
      <div className="signature-wrap">
        <div className="mob-bg"></div>

        <div className="canvas-wrap" ref={canvasRef}>
          <div className="spline-wrap" ref={splineWrapRef}>
            <Spline
              scene="https://prod.spline.design/roMlDcrFTjtHGf47/scene.splinecode"
              onLoad={splineLoad}
            />
          </div>

          <div className="img-wrap">
            <div className="sketch-box" ref={hideTxtRef1}>
              <p className="txt">Full-face</p>
              <div className="img-box">
                <Image className="only-pc" src="/images/common/img-txt-arrow.svg" alt="" fill quality={90} />
                <Image
                  className="only-mob"
                  src="/images/common/img-txt-arrow-white-mob.svg"
                  alt=""
                  fill quality={90} />
              </div>
            </div>
            <div className="sketch-box" ref={hideTxtRef2}>
              <p className="txt">Custom Filler</p>
              <div className="img-box">
                <Image
                  className="only-pc"
                  src="/images/common/img-txt-arrow-white.svg"
                  alt=""
                  fill quality={90} />
                <Image
                  className="only-mob"
                  src="/images/common/img-txt-arrow-white-mob.svg"
                  alt=""
                  fill quality={90} />
              </div>
            </div>
            <div className="sketch-box" ref={hideTxtRef3}>
              <p className="txt">Bright Eyes</p>
              <div className="img-box">
                <Image
                  className="only-pc"
                  src="/images/common/img-txt-arrow-white.svg"
                  alt=""
                  fill quality={90} />
                <Image
                  className="only-mob"
                  src="/images/common/img-txt-arrow-white-mob.svg"
                  alt=""
                  fill quality={90} />
              </div>
            </div>
            <div className="sketch-box" ref={hideTxtRef4}>
              <p className="txt">Touch-up Kiss</p>
              <div className="img-box">
                <Image
                  className="only-pc"
                  src="/images/common/img-txt-arrow-white.svg"
                  alt=""
                  fill quality={90} />
                <Image
                  className="only-mob"
                  src="/images/common/img-txt-arrow-white-mob.svg"
                  alt=""
                  fill quality={90} />
              </div>
            </div>
          </div>
        </div>

        {/* Lifting Section */}
        <div className="signature-lifting" ref={liftingRef}>
          <div className="lifting-wrap">
            <div className="sticky-wrap">
              <div className="bg"></div>

              <div className="info-wrap" ref={liftingInfo}>
                <div className="tit-wrap">
                  <div className="tit">Signature Lifting</div>
                  <div className="sub-tit">골드제이의원 프리미엄 장비 풀라인</div>
                  <p className="txt">
                    골드제이의원의 시그니처 리프팅은 스캔 울쎄라, 웜업써마지 FLX 등 프리미엄 장비
                    풀라인업을 갖췄으며, 울쎄라 2대 동시 운용, Thermage FLX 정품 팁 사용, 예열
                    시스템을 통한 유효샷 증대, 진단용 초음파 가이드 기반 정밀 타겟팅으로 효과를
                    극대화 하였습니다.
                  </p>
                </div>

                <div className="item-wrap">
                  {liftingData.map((item, i) => (
                    <Link href={item.url} className="item" key={i}>
                      <Image className="only-pc" src={item.img} alt="" fill quality={90} />
                      <Image className="only-pc on" src={item.imgOn} alt="" fill quality={90} />
                      <div className="mob-item only-mob">
                        <Image className="mob-img" src={item.mobImg} alt="" fill quality={90} />
                      </div>
                      <p className="mob-txt only-mob">{item.mobTxt}</p>
                      {/* {isDevice === 'pc' ? (
                        <>
                          <Image src={item.img} alt="" fill quality={90} />
                          <Image className="on" src={item.imgOn} alt="" fill quality={90} />
                        </>
                      ) : (
                        <>
                          <div className="mob-item">
                            <Image className="mob-img" src={item.mobImg} alt="" fill quality={90} />
                          </div>
                          <p className="mob-txt">{item.mobTxt}</p>
                        </>
                      )} */}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filler Section */}
        <div className="signature-filler" ref={fillerRef}>
          <div className="filler-wrap">
            <div className="sticky-wrap">
              <div className="bg"></div>

              <div className="info-wrap" ref={fillerInfo}>
                <div className="tit-wrap">
                  <div className="tit">Signature Filler</div>
                  <div className="sub-tit">단순 볼륨이 아닌 라인·입체감·조화까지</div>
                  <p className="txt">
                    골드제이의원의 시그니처 필러는 이현주 대표원장님의 시그니처 기술로 터치업키스,
                    브라이트아이즈, 커스텀 이마필러를 통해 단순 볼륨이 아닌 라인·입체감·조화까지
                    설계하여 자연스러운 아름다움을 지향합니다.
                  </p>
                </div>

                <div className="item-wrap">
                  {fillerData.map((item, i) => (
                    <Link href={item.url} className="item" key={i}>
                      <Image className="only-pc" src={item.img} alt="" fill quality={90} />
                      <Image className="on only-pc" src={item.imgOn} alt="" fill quality={90} />
                      <div className="mob-item only-mob">
                        <Image className="mob-img" src={item.mobImg} alt="" fill quality={90} />
                      </div>
                      <p className="mob-txt only-mob">{item.mobTxt}</p>
                      {/* {isDevice === 'pc' ? (
                        <>
                          <Image src={item.img} alt="" fill quality={90} />
                          <Image className="on" src={item.imgOn} alt="" fill quality={90} />
                        </>
                      ) : (
                        <>
                          <div className="mob-item">
                            <Image className="mob-img" src={item.mobImg} alt="" fill quality={90} />
                          </div>
                          <p className="mob-txt">{item.mobTxt}</p>
                        </>
                      )} */}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="circle-path" ref={circlePathRef}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="premium-wrap">
        <div className="premium-info">
          <div className="info-wrap">
            <div className="slogan">
              <div className="tit">Premium</div>
              <div className="txt">
                골드제이의원의 자신감! 프리미엄 정품 장비 풀라인
                <br />
                최신 미용 의료 장비로 더 정밀하게, 더 안전하게!
                <br />
                환자분들의 자연스러운 아름다움을 위한 골드제이의원의 자신감입니다.
              </div>
            </div>
          </div>
        </div>

        <div className="float-img-wrap">
          <div className="float-img">
            <Image src="/images/common/img-floating01.png" alt="" fill quality={90} />
          </div>
          <div className="float-img">
            <Image src="/images/common/img-floating02.png" alt="" fill quality={90} />
          </div>
          <div className="float-img">
            <Image src="/images/common/img-floating03.png" alt="" fill quality={90} />
          </div>
          <div className="float-img">
            <Image src="/images/common/img-floating04.png" alt="" fill quality={90} />
          </div>
        </div>
      </div>
    </section>
  );
}
