'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Model from './components/Model';
import { OrbitControls } from '@react-three/drei';



// 전체 페이지 컴포넌트
export default function Page() {    
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <Canvas camera={{ position: [7, 0, 7], fov: 50, near: 0.1, far: 1000 }}>
        <Suspense fallback={null}>          
          {/* <ambientLight intensity={1.5} />
          <directionalLight position={[1, 1, 1]} intensity={1} /> */}
          <Model 
            gltfPath={'/models/video_test_3.glb'} 
            videoSrc={['/videos/001.mp4', '/videos/GettyImages-1310319244.mp4']} // 배열로 전달
            meshName={['video_1', 'video_1001']} // 배열로 전달
          />
        </Suspense>        
      </Canvas>
    </div>
  );
}