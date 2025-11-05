'use client';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Suspense, useEffect } from 'react';
import { OrbitControls, useGLTF, Environment, useAnimations, OrthographicCamera } from '@react-three/drei';
import { useControls } from 'leva';

import * as THREE from 'three';
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

function Model() {
  // const { scene } = useGLTF('/models/GJ_test1.glb');
  const { scene, animations  } = useGLTF('/models/animation_setting.glb');
  const { actions, mixer } = useAnimations(animations, scene);
  // scene.position.y = -1.9; // 임의로 중앙정렬
  // useEffect(() => {
  //   // 첫 번째 애니메이션 자동 실행
  //   const firstAction = Object.values(actions)[0];
  //   if (firstAction) {
  //     firstAction.fadeIn(5).play();
  //   }

  //   // return () => {
  //   //   if (firstAction) firstAction.fadeOut(0.5);
  //   // };
  // }, []);
  useEffect(() => {
  console.log(scene.children);

    // ✅ RectAreaLight 사용할 때 반드시 이거 먼저 초기화
    RectAreaLightUniformsLib.init();

    const frontLight = scene.getObjectByName('front_Light');
    if (frontLight) {
      const areaLight = new THREE.RectAreaLight(0xffffff, 5, 2, 2);

      // 위치 및 회전 적용
      areaLight.position.copy(frontLight.position);
      areaLight.quaternion.copy(frontLight.quaternion);

      // Helper (시각 확인용)
      const helper = new RectAreaLightHelper(areaLight);
      areaLight.add(helper);

      // 씬에 추가
      scene.add(areaLight);
    }
  }, [scene]);
  return <primitive object={scene} position={[0, -1.9, 0]}/>;
}

export default function LiftingFillerSec() {



  return (
    <section className="lifting-filler-sec" style={{ height: '100vh' }}>
      <Canvas>
      <OrthographicCamera
          makeDefault
          position={[5, 0, 6]}
          zoom={150}
          near={0}
          far={50}
        />
        {/* <ambientLight intensity={0.4} /> */}
        {/* <directionalLight color="#ffffff" intensity={0.8} position={[2, 2, 5]} />
        <directionalLight color="#ffd7b5" intensity={0.4} position={[-2, 1, 3]} />
        <pointLight color="#b5d9ff" intensity={0.3} position={[0, 2, -2]} /> */}
        <Suspense fallback={null}>
          <Model />
        </Suspense>
        {/* <Environment preset="studio" /> */}
        <OrbitControls enableZoom={false}/>
      </Canvas>
    </section>
  );
}
