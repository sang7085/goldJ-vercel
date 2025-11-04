'use client';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Suspense, useEffect } from 'react';
import { OrbitControls, useGLTF, Environment, useAnimations, OrthographicCamera } from '@react-three/drei';
import { useControls } from 'leva';

function Model() {
  // const { scene } = useGLTF('/models/GJ_test1.glb');
  const { scene, animations  } = useGLTF('/models/animation_setting.glb');
  const { actions, mixer } = useAnimations(animations, scene);
  // scene.position.y = -1.9; // 임의로 중앙정렬
  console.log(scene.children);
  useEffect(() => {
    // 첫 번째 애니메이션 자동 실행
    const firstAction = Object.values(actions)[0];
    if (firstAction) {
      firstAction.fadeIn(5).play();
    }

    // cleanup (unmount 시 정리)
    return () => {
      if (firstAction) firstAction.fadeOut(0.5);
    };
  }, []);
  return <primitive object={scene} position={[0, -1.9, 0]}/>;
  // return <primitive object={scene} scale={1} position={[0, -1.9, 0]} />;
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
