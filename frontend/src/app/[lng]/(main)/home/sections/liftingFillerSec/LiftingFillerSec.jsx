'use client';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Suspense, useEffect } from 'react';
import { OrbitControls, useGLTF, Environment, OrthographicCamera } from '@react-three/drei';
import { useControls } from 'leva';

function Model() {
  // const { scene } = useGLTF('/models/GJ_test1.glb');
  const { scene } = useGLTF('/models/camera_setting.glb');
  scene.position.y = -1.9; // 임의로 중앙정렬
  return <primitive object={scene} scale={1} position={[0, 0, 0]} />;
}

export default function LiftingFillerSec() {

  // const { light1, light2 } = useControls({
  //   light1: { value: 1, min: 0, max: 3, step: 0.1 },
  //   light2: { value: 0.4, min: 0, max: 3, step: 0.1 },
  // });

  return (
    <section className="lifting-filler-sec" style={{ height: '100vh' }}>
      <Canvas>
      <OrthographicCamera
          makeDefault
          position={[0, 0, 6]}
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
        <OrbitControls enableZoom={false}/>
      </Canvas>
    </section>
  );
}
