'use client';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Suspense, useEffect } from 'react';
import { OrbitControls, useGLTF, Environment, useAnimations, OrthographicCamera } from '@react-three/drei';
import { useControls } from 'leva';

import * as THREE from 'three';
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

useGLTF.preload('/models/animation_setting.glb');
RectAreaLightUniformsLib.init();

function Model() {
  const { scene, animations  } = useGLTF('/models/animation_setting.glb');
  const { actions, mixer } = useAnimations(animations, scene);
  

  useEffect(() => {
    console.log(scene.children);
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
      <Canvas frameloop="demand">
      <OrthographicCamera
          makeDefault
          position={[3, 0, 6]}
          zoom={150}
          near={0}
          far={50}
        />
        <ambientLight intensity={0.4} />
        <directionalLight color="#ffffff" intensity={0.8} position={[2, 2, 5]} />
        <directionalLight color="#ffd7b5" intensity={0.4} position={[-2, 1, 3]} />
        <pointLight color="#b5d9ff" intensity={0.3} position={[0, 2, -2]} />
        <Suspense fallback={null}>
          <Model />
        </Suspense>
        {/* <Environment preset="studio" /> */}
        {/* <OrbitControls enableZoom={false}/> */}
      </Canvas>
    </section>
  );
}
