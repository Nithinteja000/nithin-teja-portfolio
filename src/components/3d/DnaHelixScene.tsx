'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Inspired by Pin 1 (DNA Navy & Gold) + PRD §10 Section 02 (Batman Gotham & Mind):
 * Rotating 3D double-helix neural strand paired with a dark rooftop sentinel silhouette
 * and sweeping amber-gold searchlight beacon. Zero copyrighted assets.
 */
export function DnaHelixScene({ particleCount = 90 }: { particleCount?: number }) {
  const helixRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Group>(null);

  const rungs = useMemo(() => {
    const count = 16;
    return Array.from({ length: count }, (_, i) => {
      const t = (i / (count - 1)) * 2 - 1;
      const y = t * 2.3;
      const angle = i * 0.55;
      const radius = 0.82;
      return {
        y,
        angle,
        x1: Math.cos(angle) * radius,
        z1: Math.sin(angle) * radius,
        x2: -Math.cos(angle) * radius,
        z2: -Math.sin(angle) * radius,
        isGold: i % 3 === 0,
      };
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (helixRef.current) {
      helixRef.current.rotation.y += delta * 0.45 + state.pointer.x * 0.01;
      helixRef.current.rotation.x = THREE.MathUtils.lerp(
        helixRef.current.rotation.x,
        state.pointer.y * 0.18,
        Math.min(1, delta * 3)
      );
    }
    if (beaconRef.current) {
      beaconRef.current.rotation.z = Math.sin(t * 0.55) * 0.35 + 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.48} color="#D8CEC0" />
      <pointLight position={[3, 4, 4]} intensity={18} color="#DFC8A8" />
      <pointLight position={[-4, -2, 3]} intensity={14} color="#9C7A54" />

      {/* Warm Architectural Rooftop Silhouette & Amber Searchlight */}
      <group position={[-1.4, -1.7, -1.8]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.4, 1.5, 1.2]} />
          <meshStandardMaterial color="#3A332C" roughness={0.75} metalness={0.25} />
        </mesh>
        {/* Original Dark Sentinel Hooded Figure */}
        <group position={[0, 1.05, 0.25]}>
          <mesh position={[0, 0.32, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#4E473F" metalness={0.4} roughness={0.45} />
          </mesh>
          {/* Cowl Ears */}
          <mesh position={[-0.08, 0.48, 0]} rotation={[0, 0, 0.2]}>
            <coneGeometry args={[0.04, 0.16, 6]} />
            <meshStandardMaterial color="#4E473F" />
          </mesh>
          <mesh position={[0.08, 0.48, 0]} rotation={[0, 0, -0.2]}>
            <coneGeometry args={[0.04, 0.16, 6]} />
            <meshStandardMaterial color="#4E473F" />
          </mesh>
          {/* Winged Cape */}
          <mesh position={[0, -0.05, -0.05]}>
            <coneGeometry args={[0.42, 0.72, 6]} />
            <meshStandardMaterial color="#2B251F" roughness={0.8} />
          </mesh>
        </group>

        {/* Sweeping Warm Amber Beacon */}
        <group ref={beaconRef} position={[1.1, 0.85, -0.4]}>
          <mesh position={[0, 1.9, 0]}>
            <coneGeometry args={[0.95, 3.8, 24, 1, true]} />
            <meshBasicMaterial
              color="#DFC8A8"
              transparent
              opacity={0.08}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>

      {/* Diagonal DNA Double Helix in Warm Champagne & Bronze */}
      <Float speed={1.4} floatIntensity={0.45}>
        <group ref={helixRef} position={[0.55, 0, 0]} rotation={[0.15, 0, -0.48]}>
          {rungs.map((rung, idx) => (
            <group key={idx} position={[0, rung.y, 0]}>
              <mesh position={[rung.x1, 0, rung.z1]}>
                <sphereGeometry args={[0.11, 16, 16]} />
                <meshStandardMaterial
                  color="#E6D5BE"
                  emissive="#9C7A54"
                  emissiveIntensity={0.65}
                  metalness={0.55}
                  roughness={0.28}
                />
              </mesh>
              <mesh position={[rung.x2, 0, rung.z2]}>
                <sphereGeometry args={[0.11, 16, 16]} />
                <meshStandardMaterial
                  color="#C9AD88"
                  emissive="#8A6D4B"
                  emissiveIntensity={0.65}
                  metalness={0.55}
                  roughness={0.28}
                />
              </mesh>
              <mesh rotation={[0, -rung.angle, Math.PI / 2]}>
                <cylinderGeometry args={[0.024, 0.024, 1.62, 8]} />
                <meshStandardMaterial
                  color={rung.isGold ? '#DFC8A8' : '#A8957E'}
                  emissive="#6E5338"
                  emissiveIntensity={0.4}
                  transparent
                  opacity={0.8}
                />
              </mesh>
            </group>
          ))}
        </group>
      </Float>

      <Sparkles
        count={particleCount}
        scale={[7, 6, 6]}
        size={1.6}
        speed={0.22}
        color="#DFC8A8"
        opacity={0.6}
      />
    </>
  );
}
