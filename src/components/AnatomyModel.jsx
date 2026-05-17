import React, { useRef, Suspense } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Sphere, Icosahedron, Capsule, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// --------------------------------------------------------
// Organ Renderers (Ultra-Stable Standard Version)
// --------------------------------------------------------
const StylizedOrgan = ({ organ, isSelected, onClick, isSmokerMode }) => {
  const groupRef = useRef();

  const isLungs = organ.id === 'lungs';
  const displayColor = (isLungs && isSmokerMode) ? '#333333' : organ.color;

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      const hoverOffset = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      groupRef.current.position.y = organ.position[1] + hoverOffset;
      
      if (organ.id === 'heart') {
        const beatSpeed = isSelected ? 8 : 5;
        const scale = 1 + Math.sin(state.clock.elapsedTime * beatSpeed) * 0.1;
        groupRef.current.scale.set(scale, scale, scale);
      }
    }
  });

  return (
    <group
      ref={groupRef}
      position={organ.position}
      onClick={(e) => {
        e.stopPropagation();
        onClick(organ.id);
      }}
    >
      <mesh>
        {organ.id === 'heart' && <Sphere args={[0.2, 32, 32]} />}
        {organ.id === 'brain' && <Icosahedron args={[0.3, 2]} />}
        {organ.id === 'liver' && <mesh rotation={[0, 0, -0.3]}><Sphere args={[0.25, 16, 16]} scale={[1.4, 0.8, 1]} /></mesh>}
        {organ.id === 'stomach' && <mesh rotation={[0, 0.5, 0.4]}><Sphere args={[0.22, 16, 16]} scale={[1.1, 1.3, 0.9]} /></mesh>}
        {organ.id === 'lungs' && (
          <group>
            <mesh position={[-0.25, 0, 0]} rotation={[0, 0, 0.2]}><Capsule args={[0.18, 0.4, 8, 16]} /></mesh>
            <mesh position={[0.25, 0, 0]} rotation={[0, 0, -0.2]}><Capsule args={[0.18, 0.4, 8, 16]} /></mesh>
          </group>
        )}
        <meshStandardMaterial
          color={displayColor}
          metalness={0.1}
          roughness={0.8}
          emissive={isSelected ? displayColor : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>
    </group>
  );
};

// --------------------------------------------------------
// Pulsing Body Sprite
// --------------------------------------------------------
const PulsingBody = () => {
  const spriteRef = useRef();
  const bodyTexture = useLoader(THREE.TextureLoader, 'https://cdn-icons-png.flaticon.com/512/3011/3011245.png');

  useFrame((state) => {
    if (spriteRef.current) {
      const pulse = 0.3 + Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
      spriteRef.current.material.opacity = pulse;
    }
  });

  return (
    <sprite ref={spriteRef} scale={[4, 6.5, 1]}>
      <spriteMaterial 
        map={bodyTexture} 
        transparent={true} 
        color="#00ffff"
        depthWrite={false}
      />
    </sprite>
  );
};

// --------------------------------------------------------
// Body Silhouette
// --------------------------------------------------------
const BodySilhouette = () => {
  return (
    <group position={[0, 1.8, 0]}>
      <Sparkles count={150} scale={[1.8, 4.5, 1]} size={2} speed={0.5} color="#00ffff" opacity={0.3} />
      <Suspense fallback={null}><PulsingBody /></Suspense>
    </group>
  );
};

// --------------------------------------------------------
// Main Export
// --------------------------------------------------------
const AnatomyModel = ({ organData, selectedOrganId, onSelectOrgan, isSmokerMode }) => {
  const organs = Object.values(organData);
  return (
    <group>
      <BodySilhouette />
      {organs.map((organ) => (
        <StylizedOrgan
          key={organ.id}
          organ={organ}
          isSelected={selectedOrganId === organ.id}
          onClick={onSelectOrgan}
          isSmokerMode={isSmokerMode}
        />
      ))}
    </group>
  );
};

export default AnatomyModel;
