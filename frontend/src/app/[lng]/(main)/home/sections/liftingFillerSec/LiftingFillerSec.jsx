'use client';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useRef } from 'react';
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
  },
  {
    img: '/images/common/img-lifting-02.png',
    imgOn: '/images/common/img-lifting-02-on.png',
    mobImg: '/images/common/img-lifting-02-mob.png',
  },
  {
    img: '/images/common/img-lifting-03.png',
    imgOn: '/images/common/img-lifting-03-on.png',
    mobImg: '/images/common/img-lifting-03-mob.png',
  },
  {
    img: '/images/common/img-lifting-04.png',
    imgOn: '/images/common/img-lifting-04-on.png',
    mobImg: '/images/common/img-lifting-04-mob.png',
  },
];

// const fillerData = [
//   {
//     img: "/images/common/img-lifting-01.png",
//     imgOn: "/images/common/img-lifting-01-on.png",
//     mobImg: "",
//   },
//   {
//     img: "/images/common/img-lifting-02.png",
//     imgOn: "/images/common/img-lifting-02-on.png",
//     mobImg: "",
//   },
//   {
//     img: "/images/common/img-lifting-03.png",
//     imgOn: "/images/common/img-lifting-03-on.png",
//     mobImg: "",
//   },
//   {
//     img: "/images/common/img-lifting-04.png",
//     imgOn: "/images/common/img-lifting-04-on.png",
//     mobImg: "",
//   },
// ]

export default function LiftingFillerSec({ isDevice }) {
  const liftingRef = useRef(null);
  const fillerRef = useRef(null);
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const camRef = useRef();

  // function Model() {
  //   const { scene, animations } = useGLTF('/models/animation_setting.glb');
  //   const { actions, mixer } = useAnimations(animations, scene);

  //   useEffect(() => {
  //     const action = Object.values(actions)[0];
  //     if (!action) return;
  //     // 기본값: 되감기(-1)
  //     action.reset();
  //     action.setLoop(THREE.LoopOnce, 1);
  //     action.clampWhenFinished = true;
  //     action.timeScale = -0.5;

  //     const st = ScrollTrigger.create({
  //       trigger: '.signature-filler',
  //       start: 'top top',
  //       markers: true,
  //       onToggle: (self) => {
  //         if (self.isActive) {
  //           // 👇 활성화될 때 (처음 1회)
  //           if (action.timeScale !== 2) {
  //             action.timeScale = 2;
  //             action.play();
  //             // gsap.to(camRef.current.position, { x: -3, y: 1.8, z: 50 });
  //             console.log('▶️ enter 1회 실행');
  //           }
  //         } else {
  //           // 👇 비활성화될 때 (다시 위로 돌아갈 때 1회)
  //           if (action.timeScale !== -0.5) {
  //             action.timeScale = -0.5;
  //             action.play();
  //             // gsap.to(camRef.current.position, { x: 3.5, y: 1.8, z: 50 });
  //             console.log('⏪ leaveBack 1회 실행');
  //           }
  //         }
  //       },
  //     });

  //     return () => st.kill();
  //   }, []);

  //   return <primitive object={scene} />;
  // }

  return (
    <section className="lifting-filler-sec" ref={sectionRef}>
      <div className="signature-wrap">
        <div className="mob-bg"></div>
        <div className="canvas-wrap" ref={canvasRef}>
          {/* <Canvas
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
              position={[3.5, 1.8, 50]}
              zoom={170}
              near={0}
              far={50}
              rotation={[0, 0, 0]}
            />
            <ambientLight intensity={0.4} />
            <directionalLight color="#ffffff" intensity={0.8} position={[2, 2, 5]} />
            <directionalLight color="#ffd7b5" intensity={0.4} position={[-2, 1, 3]} />
            <pointLight color="#b5d9ff" intensity={0.3} position={[0, 2, -2]} />
            <Suspense fallback={null}>
              <Model />
            </Suspense>
          </Canvas> */}
        </div>
        <div className="signature-lifting" ref={liftingRef}>
          <div className="lifting-wrap">
            <div className="sticky-wrap">
              <div className="bg"></div>
              <div className="info-wrap">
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
                        </div>
                      )}
                    </Link>
                  ))}
                  {/* <Link href="#" className="item">
                    <img src="/images/common/img-lifting-02.png" alt="" />
                    <img className="on" src="/images/common/img-lifting-02-on.png" alt="" />
                  </Link>
                  <Link href="#" className="item">
                    <img src="/images/common/img-lifting-03.png" alt="" />
                    <img className="on" src="/images/common/img-lifting-03-on.png" alt="" />
                  </Link>
                  <Link href="#" className="item">
                    <img src="/images/common/img-lifting-04.png" alt="" />
                    <img className="on" src="/images/common/img-lifting-04-on.png" alt="" />
                  </Link> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="signature-filler" ref={fillerRef}>
          <div className="filler-wrap">
            <div className="sticky-wrap">
              <div className="bg"></div>
              <div className="info-wrap">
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
                  <Link href="#" className="item">
                    <img src="/images/common/img-lifting-01.png" alt="" />
                    <img className="on" src="/images/common/img-lifting-01-on.png" alt="" />
                  </Link>
                  <Link href="#" className="item">
                    <img src="/images/common/img-lifting-02.png" alt="" />
                    <img className="on" src="/images/common/img-lifting-02-on.png" alt="" />
                  </Link>
                  <Link href="#" className="item">
                    <img src="/images/common/img-lifting-03.png" alt="" />
                    <img className="on" src="/images/common/img-lifting-03-on.png" alt="" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="premium-wrap"></div>
    </section>
  );
}
