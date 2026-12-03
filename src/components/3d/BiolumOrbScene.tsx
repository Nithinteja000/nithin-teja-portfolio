'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Inspired by Pin 2 (NOOMO LABS translucent orchid organic centerpiece on light studio gray).
 */
export function BiolumOrbScene() {
  const orbRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (orbRef.current) {
      orbRef.current.rotation.y += delta * 0.35 + state.pointer.x * 0.02;
      orbRef.current.rotation.x = THREE.MathUtils.lerp(
        orbRef.current.rotation.x,
        state.pointer.y * 0.25,
        Math.min(1, delta * 3)
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 5]} intensity={1.8} color="#FFFDF9" />
      <pointLight position={[-3, -2, 4]} intensity={12} color="#B5946B" />

      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.55}>
        <group>
          <mesh ref={orbRef}>
            <icosahedronGeometry args={[1.45, 3]} />
            <MeshDistortMaterial
              color="#9C7A54"
              emissive="#5C4A38"
              emissiveIntensity={0.35}
              distort={0.28}
              speed={1.8}
              roughness={0.28}
              metalness={0.35}
              transparent
              opacity={0.9}
            />
          </mesh>
          <mesh ref={ringRef} rotation={[1.05, 0.3, 0]}>
            <torusGeometry args={[2.25, 0.025, 16, 72]} />
            <meshBasicMaterial color="#231E19" transparent opacity={0.4} />
          </mesh>
        </group>
      </Float>
    </>
  );
}
