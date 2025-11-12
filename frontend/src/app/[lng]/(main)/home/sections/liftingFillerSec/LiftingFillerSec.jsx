'use client';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState } from 'react';
import {
  OrbitControls,
  useGLTF,
  Environment,
  useAnimations,
  OrthographicCamera,
} from '@react-three/drei';
import { useControls } from 'leva';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useDevice } from '@/provider/lenisProvider';

import * as THREE from 'three';
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

useGLTF.preload('/models/animation_setting.glb');
RectAreaLightUniformsLib.init();

const liftingData = [
  {
    img: '/images/common/img-lifting-01.png',
    imgOn: '/images/common/img-lifting-01-on.png',
    mobImg: '/images/common/img-lifting-01-mob.png',
    mobTxt: '써마지FLX',
  },
  {
    img: '/images/common/img-lifting-02.png',
    imgOn: '/images/common/img-lifting-02-on.png',
    mobImg: '/images/common/img-lifting-02-mob.png',
    mobTxt: '스캔울쎄라',
  },
  {
    img: '/images/common/img-lifting-03.png',
    imgOn: '/images/common/img-lifting-03-on.png',
    mobImg: '/images/common/img-lifting-03-mob.png',
    mobTxt: '티타늄',
  },
  {
    img: '/images/common/img-lifting-04.png',
    imgOn: '/images/common/img-lifting-04-on.png',
    mobImg: '/images/common/img-lifting-04-mob.png',
    mobTxt: '올리지오',
  },
];

const fillerData = [
  {
    img: '/images/common/img-filler-01.png',
    imgOn: '/images/common/img-filler-01-on.png',
    mobImg: '/images/common/img-filler-01-mob.png',
  },
  {
    img: '/images/common/img-filler-02.png',
    imgOn: '/images/common/img-filler-02-on.png',
    mobImg: '/images/common/img-filler-02-mob.png',
  },
  {
    img: '/images/common/img-filler-03.png',
    imgOn: '/images/common/img-filler-03-on.png',
    mobImg: '/images/common/img-filler-03-mob.png',
  },
];

function Model({ actionRef }) {
  const { scene, animations } = useGLTF('/models/animation_setting.glb');
  const { actions } = useAnimations(animations, scene);

  useEffect(() => {
    actionRef.current = Object.values(actions)[0];
  }, [actions]);

  return <primitive object={scene} />;
}

export default function LiftingFillerSec() {
  const actionRef = useRef();
  const liftingRef = useRef(null);
  const fillerRef = useRef(null);
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const fillerInfo = useRef();
  const liftingInfo = useRef();
  const circlePathRef = useRef();
  const camRef = useRef();
  const isDevice = useDevice();
  const camPosition = isDevice === 'pc' ? [3.5, 1.8, 50] : [0, 0, 50];
  const camZoom = isDevice === 'pc' ? [170] : [90];

  // useEffect(() => {
  //   const action = actionRef.current;
  //   const camera = camRef.current;
  //   if (!action) return;

  //   action.setLoop(THREE.LoopOnce, 1);
  //   action.clampWhenFinished = true;

  //   ScrollTrigger.create({
  //     trigger: liftingRef.current,
  //     start: 'bottom center',
  //     onEnter: () => {
  //       action.reset();
  //       action.timeScale = 2;
  //       action.play();
  //       const camTargetX = isDevice === 'pc' ? -3 : 0;
  //       gsap.to(camera.position, {
  //         x: camTargetX,
  //         duration: 1,
  //         onUpdate: () => camera.updateProjectionMatrix(),
  //       });
  //       if (isDevice === 'pc') {
  //         gsap.to(liftingInfo.current, { opacity: 0, duration: 1 });
  //         gsap.to(fillerInfo.current, { opacity: 1, duration: 1 });
  //       } else {
  //         // gsap.set(liftingInfo.current, { opacity: 0, duration: 0.5 });
  //         // gsap.set(fillerInfo.current, { opacity: 1 });
  //       }
  //       console.log('▶️ 정방향 재생');
  //     },
  //     onLeaveBack: () => {
  //       action.reset();
  //       action.time = action.getClip().duration;
  //       action.timeScale = -2;
  //       action.play();
  //       const camTargetX = isDevice === 'pc' ? -3 : 0;

  //       gsap.to(camera.position, {
  //         x: camTargetX,
  //         duration: 1,
  //         onUpdate: () => camera.updateProjectionMatrix(),
  //       });
  //       if (isDevice === 'pc') {
  //         gsap.to(liftingInfo.current, { opacity: 1, duration: 1 });
  //         gsap.to(fillerInfo.current, { opacity: 0, duration: 1 });
  //       } else {
  //         // gsap.set(fillerInfo.current, { opacity: 1 });
  //         // gsap.to(fillerInfo.current, { opacity: 1, duration: 0.5 });
  //       }
  //       console.log('⏪ 되감기');
  //     },
  //   });
  //   return () => trigger.kill();
  // }, [actionRef.current]);

  // filler 진입 시
  // useEffect(() => {
  //   gsap.set(circlePathRef.current, {
  //     xPercent: -50,
  //   });
  //   const tl = gsap.timeline({
  //     scrollTrigger: {
  //       trigger: fillerRef.current,
  //       start: 'bottom-=10% bottom',
  //       end: '+=200%',
  //       scrub: 1,
  //     },
  //   });
  //   tl.to(circlePathRef.current, {
  //     scale: 3,
  //     bottom: '-70%',
  //     duration: 1,
  //   });
  //   if (isDevice === 'pc') {
  //     tl.to(circlePathRef.current, {
  //       scale: 3,
  //       bottom: '-70%',
  //       duration: 1,
  //     }).to(
  //       canvasRef.current,
  //       {
  //         opacity: 0,
  //         duration: 0.5,
  //       },
  //       '<'
  //     );
  //   } else {
  //     tl.set(canvasRef.current, {
  //       opacity: 1,
  //     });
  //   }
  //   return () => {
  //     tl.scrollTrigger?.kill();
  //     tl.kill();
  //   };
  // }, [isDevice]);

  return (
    <section className="lifting-filler-sec" ref={sectionRef}>
      <div className="signature-wrap">
        <div className="mob-bg"></div>
        <div className="canvas-wrap" ref={canvasRef}>
          <Canvas
            frameloop="demand"
            style={{
              width: '100%',
              height: '100%',
              background: 'transparent',
              pointerEvents: 'none',
            }}
            gl={{ alpha: true }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
            }}
          >
            <OrthographicCamera
              ref={camRef}
              makeDefault
              position={camPosition}
              zoom={camZoom}
              near={0}
              far={50}
              rotation={[0, 0, 0]}
            />
            <ambientLight intensity={0.4} />
            <directionalLight color="#ffffff" intensity={0.8} position={[2, 2, 5]} />
            <directionalLight color="#ffffff" intensity={0.4} position={[-2, 1, 3]} />
            <pointLight color="#ffffff" intensity={0.3} position={[0, 2, -2]} />
            <Suspense fallback={null}>
              <Model actionRef={actionRef} />
            </Suspense>
          </Canvas>
        </div>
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
                    <Link href="#" className="item" key={i}>
                      {isDevice === 'pc' ? (
                        <>
                          <img src={item.img} alt="" />
                          <img className="on" src={item.imgOn} alt="" />
                        </>
                      ) : (
                        <div className="mob-item">
                          <img className="mob-img" src={item.mobImg} />
                          <p className="mob-txt">{item.mobTxt}</p>
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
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
                    <Link href="#" className="item" key={i}>
                      {isDevice === 'pc' ? (
                        <>
                          <img src={item.img} alt="" />
                          <img className="on" src={item.imgOn} alt="" />
                        </>
                      ) : (
                        <div className="mob-item">
                          <img className="mob-img" src={item.mobImg} />
                        </div>
                      )}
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
            <img src="/images/common/img-floating01.png" alt="" />
          </div>
          <div className="float-img">
            <img src="/images/common/img-floating02.png" alt="" />
          </div>
          <div className="float-img">
            <img src="/images/common/img-floating03.png" alt="" />
          </div>
          <div className="float-img">
            <img src="/images/common/img-floating04.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
