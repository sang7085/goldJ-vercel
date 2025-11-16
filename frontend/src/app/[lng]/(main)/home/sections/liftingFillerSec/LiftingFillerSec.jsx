'use client';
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
import { useControls } from 'leva';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import Image from "next/image";
import { useDevice } from '@/provider/lenisProvider';

import * as THREE from 'three';
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

useGLTF.preload('/models/camera_animation_new light.glb');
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
    mobTxt: <>터치업 <br /> 키스</>,
  },
  {
    img: '/images/common/img-filler-02.png',
    imgOn: '/images/common/img-filler-02-on.png',
    mobImg: '/images/common/img-filler-02-mob.png',
    mobTxt: <>브라이트 <br /> 아이즈</>,
  },
  {
    img: '/images/common/img-filler-03.png',
    imgOn: '/images/common/img-filler-03-on.png',
    mobImg: '/images/common/img-filler-03-mob.png',
    mobTxt: <>커스텀 <br /> 이마필러</>,
  },
];

function Model({ actionRef }) {
  const { scene, animations } = useGLTF('/models/camera_animation_new2.glb');
  const { actions } = useAnimations(animations, scene);

  useEffect(() => {
    console.log('📦 GLB 전체 구조:', scene);
    console.log('🔹 Children:', scene.children);
    scene.traverse(o => {
      if (o.isLight && o.name === 'key') {
        const toDeg = THREE.MathUtils.radToDeg;
        console.log({
          x: toDeg(o.rotation.x).toFixed(2),
          y: toDeg(o.rotation.y).toFixed(2),
          z: toDeg(o.rotation.z).toFixed(2),
        });
      }
    });
    actionRef.current = Object.values(actions)[0];
  }, [actions]);

  return <primitive object={scene} />;
}

export default function LiftingFillerSec() {
  const actionRef = useRef();
  const liftingRef = useRef();
  const fillerRef = useRef();
  const canvasRef = useRef();
  const fillerInfo = useRef();
  const liftingInfo = useRef();
  const circlePathRef = useRef();
  const camRef = useRef();
  const isDevice = useDevice();
  const camPosition = isDevice === 'pc' ? [2, 1.8, 50] : [0, 0, 50];
  const camZoom = isDevice === 'pc' ? [200] : [90];

  const hideTxtRef1 = useRef();
  const hideTxtRef2 = useRef();
  const hideTxtRef3 = useRef();
  const hideTxtRef4 = useRef();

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
  //       } 
  //       console.log('▶️ 정방향 재생');
  //     },
  //     onLeaveBack: () => {
  //       action.reset();
  //       action.time = action.getClip().duration;
  //       action.timeScale = -2;
  //       action.play();
  //       const camTargetX = isDevice === 'pc' ? 2 : 0;

  //       gsap.to(camera.position, {
  //         x: camTargetX,
  //         duration: 1,
  //         onUpdate: () => camera.updateProjectionMatrix(),
  //       });
  //       if (isDevice === 'pc') {
  //         gsap.to(liftingInfo.current, { opacity: 1, duration: 1 });
  //         gsap.to(fillerInfo.current, { opacity: 0, duration: 1 });
  //       } 
  //       console.log('⏪ 되감기');
  //     },
  //   });
  //   return () => trigger.kill();
  // }, [actionRef.current]);


  // tablet mobile info opacity 컨트롤
  // useEffect(() => {
  //   if (isDevice === 'pc' || !liftingRef.current) return;
  //     ScrollTrigger.create ({
  //       trigger: liftingRef.current,
  //       start: "top top",
  //       end: "bottom bottom",
  //       // markers: true,
  //       onEnterBack() {
  //         gsap.to(liftingInfo.current, {
  //           opacity: 1,
  //         })
  //       },
  //       onLeave() { 
  //         gsap.to(liftingInfo.current, {
  //           opacity: 0,
  //         })
  //       }
  //     })
  // }, [isDevice]);

  useEffect(() => {
    if (isDevice === 'pc' || !liftingRef.current) return;
    
    const trigger = ScrollTrigger.create({
      trigger: liftingRef.current,
      start: "top top",
      end: "bottom bottom",
      onEnterBack() {
        gsap.to(liftingInfo.current, {
          opacity: 1,
          duration: 0.3, // duration 추가
          overwrite: 'auto' // 중복 애니메이션 방지
        })
      },
      onLeave() { 
        gsap.to(liftingInfo.current, {
          opacity: 0,
          duration: 0.3,
          overwrite: 'auto'
        })
      }
    })
    
    // cleanup: ScrollTrigger 제거
    return () => {
      trigger.kill();
    }
  }, [isDevice]);

  useEffect(() => {
    gsap.to(hideTxtRef1.current, {
      clipPath: "inset(0 0 0 0%)",
      scrollTrigger: {
        trigger: liftingRef.current,
        start: "top top",
        end: "bottom bottom-=10%",
        toggleActions: "play reverse play reverse", 
      },
    });
  }, []);

  // useEffect(() => {
  //   if(isDevice === "pc") {
  //     alert("PC")
  //   } 

  //   if(isDevice === "mobile") {
  //     alert("mobile")
  //   } 

  //   if(isDevice === "Tablet") {
  //     alert("Tablet")
  //   } 
  // }, [isDevice])

  // filler 진입 시
  // useEffect(() => {
  //   if (!isDevice) return;
  //   console.log(isDevice)
  //   gsap.set(circlePathRef.current, {
  //     xPercent: -50,
  //   });

  //   if (isDevice === 'pc') {
  //     const tl = gsap.timeline({
  //       scrollTrigger: {
  //         trigger: fillerRef.current,
  //         start: 'bottom-=10% bottom',
  //         end: '+=200%',
  //         scrub: 1,
  //       },
  //     });
  //     tl.to(circlePathRef.current, {
  //       scale: 3,
  //       bottom: '-70%',
  //       duration: 1,
  //     }).to(canvasRef.current, {
  //         opacity: 0,
  //         duration: 0.5,
  //       },'<'
  //     );
  //   } else {
  //     gsap.set(canvasRef.current, {
  //       opacity: 1,
  //     });
  //     const tl2 = gsap.timeline({
  //       scrollTrigger: {
  //         trigger: fillerRef.current,
  //         start: 'bottom-=10% bottom',
  //         end: '+=100%',
  //         // markers: true,
  //         scrub: 1,
  //       },
  //     });
  //     tl2.to(circlePathRef.current, {
  //       scale: 3,
  //       bottom: '-30%',
  //       duration: 1,
  //     })
  //   }
  // }, [isDevice]);

  // useEffect(() => {
  //   // transform 초기 설정
  //   gsap.set(circlePathRef.current, { xPercent: -50 });
  
  //   const createTimeline = () => {
  //     const tl = gsap.timeline({
  //       scrollTrigger: {
  //         trigger: fillerRef.current,
  //         start: "bottom-=10% bottom",
  //         end: isDevice === "pc" ? "+=200%" : "+=100%",
  //         scrub: 1,
  //       },
  //     });
  
  //     if (isDevice === "pc") {
  //       tl.to(circlePathRef.current, {
  //         scale: 3,
  //         yPercent: 70, // bottom 제거 → transform 기반, 성능 UP
  //         duration: 1,
  //       }).to(
  //         canvasRef.current,
  //         {
  //           opacity: 0,
  //           duration: 0.5,
  //         },
  //         "<"
  //       );
  //     } else {
  //       // 모바일 초기값은 timeline 바깥에서 1회만 set
  //       gsap.set(canvasRef.current, { opacity: 1 });
  
  //       tl.to(circlePathRef.current, {
  //         scale: 3,
  //         yPercent: 30, // bottom → transform
  //         duration: 1,
  //       });
  //     }
  
  //     return tl;
  //   };
  
  //   // 최초 생성
  //   let animation = createTimeline();
  
  //   return () => {
  //     animation.kill();
  //   };
  // }, [isDevice]);

  useEffect(() => {
    gsap.to([hideTxtRef2.current, hideTxtRef3.current, hideTxtRef4.current], {
      clipPath: "inset(0 0 0 0%)",
      scrollTrigger: {
        trigger: fillerRef.current,
        start: "top top",
        end: "bottom bottom-=10%",
        toggleActions: "play reverse play reverse", 
      },
    });
  }, []);

  return (
    <section className="lifting-filler-sec">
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
            {/* <ambientLight intensity={0.4} />
            <directionalLight color="#ffffff" intensity={0.8} position={[2, 2, 5]} />
            <directionalLight color="#ffffff" intensity={0.4} position={[-2, 1, 3]} />
            <pointLight color="#ffffff" intensity={0.3} position={[0, 2, -2]} /> */}
            <Suspense fallback={null}>
              <Model actionRef={actionRef} />
            </Suspense>
          </Canvas>
          <div className="img-wrap">
            <div className="sketch-box" ref={hideTxtRef1}>
              <p className="txt">Full-face</p>
              <div className="img-box">
                <Image className="only-pc" src="/images/common/img-txt-arrow.svg" alt="" fill />
                <Image className="only-mob" src="/images/common/img-txt-arrow-mob.svg" alt="" fill />
              </div>
            </div>
            <div className="sketch-box" ref={hideTxtRef2}>
              <p className="txt">Custom Filler</p>
              <div className="img-box">
                <Image className="only-pc" src="/images/common/img-txt-arrow-white.svg" alt="" fill />
                <Image className="only-mob" src="/images/common/img-txt-arrow-mob.svg" alt="" fill />
              </div>
            </div>
            <div className="sketch-box" ref={hideTxtRef3}>
              <p className="txt">Bright Eyes</p>
              <div className="img-box">
                <Image className="only-pc" src="/images/common/img-txt-arrow-white.svg" alt="" fill />
                <Image className="only-mob" src="/images/common/img-txt-arrow-mob.svg" alt="" fill />
              </div>
            </div>
            <div className="sketch-box" ref={hideTxtRef4}>
              <p className="txt">Touch-up Kiss</p>
              <div className="img-box">
                <Image className="only-pc" src="/images/common/img-txt-arrow-white.svg" alt="" fill />
                <Image className="only-mob" src="/images/common/img-txt-arrow-mob.svg" alt="" fill />
              </div>
            </div>
          </div>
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
                          <Image src={item.img} alt="" fill />
                          <Image className="on" src={item.imgOn} alt="" fill />
                        </>
                      ) : (
                        <>
                          <div className="mob-item">
                            <Image className="mob-img" src={item.mobImg} alt="" fill />
                          </div>
                          <p className="mob-txt">{item.mobTxt}</p>
                        </>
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
                          <Image src={item.img} alt="" fill />
                          <Image className="on" src={item.imgOn} alt="" fill />
                        </>
                      ) : (
                        <>
                          <div className="mob-item">
                            <Image className="mob-img" src={item.mobImg} alt="" fill />
                          </div>
                          <p className="mob-txt">{item.mobTxt}</p>
                        </>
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
            <Image src="/images/common/img-floating01.png" alt="" fill />
          </div>
          <div className="float-img">
            <Image src="/images/common/img-floating02.png" alt="" fill />
          </div>
          <div className="float-img">
            <Image src="/images/common/img-floating03.png" alt="" fill />
          </div>
          <div className="float-img">
            <Image src="/images/common/img-floating04.png" alt="" fill />
          </div>
        </div>
      </div>
    </section>
  );
}