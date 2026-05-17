import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import AnatomyModel from './AnatomyModel';
import organData from '../data/organData';

// Component to handle smooth camera transitions
const CameraController = ({ selectedOrganId, isXRayMode }) => {
  const { camera, controls } = useThree();
  
  useFrame(() => {
    if (selectedOrganId) {
      const targetPos = new THREE.Vector3(...organData[selectedOrganId].cameraPos);
      const lookAtPos = new THREE.Vector3(...organData[selectedOrganId].position);
      
      // Smoothly move camera
      camera.position.lerp(targetPos, 0.05);
      
      // Smoothly adjust orbit controls target
      if (controls) {
        controls.target.lerp(lookAtPos, 0.05);
        controls.update();
      }
    } else {
      // Default view - if XRay, zoom out a bit to see full body
      const defaultCamY = isXRayMode ? 2.5 : 1.5;
      const defaultCamZ = isXRayMode ? 9 : 8;
      
      camera.position.lerp(new THREE.Vector3(0, defaultCamY, defaultCamZ), 0.05);
      if (controls) {
        controls.target.lerp(new THREE.Vector3(0, 1.8, 0), 0.05); // Center on chest
        controls.update();
      }
    }
  });

  return null;
};

const CanvasContainer = ({ selectedOrganId, onSelectOrgan, isXRayMode, isSmokerMode }) => {
  return (
    <Canvas 
      camera={{ position: [0, 2.5, 9], fov: 45 }}
      dpr={[1, 1.5]} // ANTI-CRASH OPTIMIZATION: Prevents high-res phones from melting their GPU
    >
      <color attach="background" args={['#050508']} />
      
      {/* Elegant floating bokeh/particles instead of stark stars */}
      <Sparkles count={300} scale={12} size={2} speed={0.4} opacity={0.3} color="#ffffff" />
      <Sparkles count={100} scale={10} size={4} speed={0.2} opacity={0.1} color="#00ffcc" />

      <ambientLight intensity={0.3} color="#ffffff" />
      <directionalLight position={[10, 10, 5]} intensity={0.5} color="#ffffff" />
      <pointLight position={[-10, -10, -5]} intensity={0.4} color="#00ffcc" />
      <pointLight position={[0, 5, 0]} intensity={0.3} color="#ff00cc" /> {/* Soft purple top light */}

      {/* The 3D Models wrapped in Suspense to handle loading */}
      <Suspense fallback={null}>
        <AnatomyModel 
          organData={organData} 
          selectedOrganId={selectedOrganId} 
          onSelectOrgan={onSelectOrgan} 
          isXRayMode={isXRayMode}
          isSmokerMode={isSmokerMode}
        />
      </Suspense>

      {/* Environment for realistic reflections */}
      {/* Environment removed to prevent glare */}
      
      {/* Soft elegant shadow on the floor */}
      <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={15} blur={2.5} far={4} color="#000000" />

      <OrbitControls 
        makeDefault 
        enablePan={false} 
        minDistance={2} 
        maxDistance={12} 
        maxPolarAngle={Math.PI / 1.5}
      />
      
      <CameraController selectedOrganId={selectedOrganId} isXRayMode={isXRayMode} />
    </Canvas>
  );
};

export default CanvasContainer;
