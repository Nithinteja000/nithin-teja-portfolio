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
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, 5]} intensity={1.8} color="#FFFFFF" />
      <pointLight position={[-3, -2, 4]} intensity={14} color="#D96BFF" />

      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.65}>
        <group>
          <mesh ref={orbRef}>
            <icosahedronGeometry args={[1.45, 3]} />
            <MeshDistortMaterial
              color="#B456D4"
              emissive="#7E22CE"
              emissiveIntensity={0.45}
              distort={0.32}
              speed={2.0}
              roughness={0.2}
              metalness={0.35}
              transparent
              opacity={0.88}
            />
          </mesh>
          <mesh ref={ringRef} rotation={[1.05, 0.3, 0]}>
            <torusGeometry args={[2.25, 0.025, 16, 72]} />
            <meshBasicMaterial color="#0A0A0A" transparent opacity={0.45} />
          </mesh>
        </group>
      </Float>
    </>
  );
}
