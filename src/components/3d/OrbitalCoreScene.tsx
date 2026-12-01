'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface OrbitalCoreSceneProps {
  accentColor?: string;
  secondaryColor?: string;
  particleCount?: number;
}

export function OrbitalCoreScene({
  accentColor = '#38BDF8',
  secondaryColor = '#E0A84B',
  particleCount = 100,
}: OrbitalCoreSceneProps) {
  const outerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.35 + px * 0.015;
      outerRef.current.rotation.x += delta * 0.2 + py * 0.015;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.55;
      ringARef.current.rotation.x = 0.85 + py * 0.2;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.42;
      ringBRef.current.rotation.y = 0.75 + px * 0.2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 4]} intensity={20} color={secondaryColor} />
      <pointLight position={[-4, -2, 3]} intensity={16} color={accentColor} />

      <Float speed={1.5} floatIntensity={0.6}>
        <group>
          <mesh ref={outerRef}>
            <dodecahedronGeometry args={[1.35, 0]} />
            <meshStandardMaterial
              color={secondaryColor}
              emissive={secondaryColor}
              emissiveIntensity={0.85}
              wireframe
            />
          </mesh>
          <mesh scale={0.55}>
            <icosahedronGeometry args={[1.1, 1]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={1.2}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
          <mesh ref={ringARef}>
            <torusGeometry args={[2.15, 0.025, 16, 72]} />
            <meshBasicMaterial color={accentColor} transparent opacity={0.75} />
          </mesh>
          <mesh ref={ringBRef}>
            <torusGeometry args={[2.55, 0.02, 16, 72]} />
            <meshBasicMaterial color={secondaryColor} transparent opacity={0.55} />
          </mesh>
        </group>
      </Float>

      <Sparkles
        count={particleCount}
        scale={[8, 6, 8]}
        size={2}
        speed={0.3}
        color={accentColor}
        opacity={0.65}
      />
    </>
  );
}
