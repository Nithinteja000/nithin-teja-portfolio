'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * PRD §10 Section 06 (Services — Futuristic Racing Car) + Pin 4 Dark Emerald Cyber-Tech:
 * Sleek procedural cyber-racer driving through glowing emerald speed-tunnel checkpoints.
 */
export function RacingCarScene({
  activeCheckpoint = 0,
  particleCount = 110,
}: {
  activeCheckpoint?: number;
  particleCount?: number;
}) {
  const carRef = useRef<THREE.Group>(null);
  const tunnelRef = useRef<THREE.Group>(null);
  const wheelsRef = useRef<THREE.Mesh[]>([]);

  const rings = useMemo(() => [-6, -3, 0, 3, 6], []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const speedMultiplier = 1 + activeCheckpoint * 0.55;

    if (carRef.current) {
      carRef.current.position.x = THREE.MathUtils.lerp(
        carRef.current.position.x,
        state.pointer.x * 0.75,
        Math.min(1, delta * 4)
      );
      carRef.current.position.y = -0.35 + Math.sin(t * 5) * 0.025;
      carRef.current.rotation.z = THREE.MathUtils.lerp(
        carRef.current.rotation.z,
        -state.pointer.x * 0.14,
        Math.min(1, delta * 4)
      );
      carRef.current.rotation.y = Math.sin(t * 0.7) * 0.08 + state.pointer.x * 0.15;
    }

    wheelsRef.current.forEach((wheel) => {
      if (wheel) wheel.rotation.x += delta * 9 * speedMultiplier;
    });

    if (tunnelRef.current) {
      tunnelRef.current.children.forEach((child, idx) => {
        child.position.z += delta * 4.5 * speedMultiplier;
        if (child.position.z > 7) {
          child.position.z = -8 + (idx % 2) * 0.2;
        }
      });
    }
  });

  const wheelPositions: [number, number, number][] = [
    [-0.78, -0.18, 0.95],
    [0.78, -0.18, 0.95],
    [-0.82, -0.18, -0.95],
    [0.82, -0.18, -0.95],
  ];

  return (
    <>
      <fog attach="fog" args={['#2B251F', 5, 20]} />
      <ambientLight intensity={0.5} color="#D8CEC0" />
      <pointLight position={[0, 3, 3]} intensity={18} color="#DFC8A8" distance={16} />
      <pointLight position={[3, 1, -3]} intensity={14} color="#9C7A54" distance={16} />

      {/* Speed Track Surface */}
      <mesh position={[0, -0.75, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 28, 12, 12]} />
        <meshStandardMaterial
          color="#26211B"
          roughness={0.45}
          metalness={0.6}
        />
      </mesh>
      <gridHelper args={[24, 24, '#8A6D4B', '#3C362F']} position={[0, -0.74, 0]} />

      {/* Moving Tunnel Checkpoint Gates */}
      <group ref={tunnelRef}>
        {rings.map((z, idx) => (
          <mesh key={idx} position={[0, 0.3, z]}>
            <torusGeometry args={[3.2, 0.04, 12, 48]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? '#DFC8A8' : '#A8957E'}
              transparent
              opacity={0.5}
            />
          </mesh>
        ))}
      </group>

      {/* Sculpted Warm-Bronze Speed Car */}
      <group ref={carRef} position={[0, -0.35, 1.4]} rotation={[0.05, -0.35, 0]}>
        {/* Lower Chassis */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.45, 0.34, 3.1]} />
          <meshStandardMaterial
            color="#3C362F"
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>

        {/* Aerodynamic Canopy */}
        <mesh position={[0, 0.28, -0.1]}>
          <boxGeometry args={[0.96, 0.28, 1.55]} />
          <meshStandardMaterial
            color="#5C544B"
            metalness={0.8}
            roughness={0.18}
          />
        </mesh>

        {/* Rear Aero Spoiler */}
        <mesh position={[0, 0.42, -1.35]}>
          <boxGeometry args={[1.55, 0.06, 0.36]} />
          <meshStandardMaterial color="#9C7A54" emissive="#6E5338" emissiveIntensity={0.35} />
        </mesh>

        {/* Warm Champagne Accent Strip & Headlights */}
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[1.3, 0.04, 2.7]} />
          <meshBasicMaterial color="#C9AD88" />
        </mesh>
        <mesh position={[-0.48, 0.04, 1.56]}>
          <boxGeometry args={[0.32, 0.07, 0.04]} />
          <meshBasicMaterial color="#F5EFE6" />
        </mesh>
        <mesh position={[0.48, 0.04, 1.56]}>
          <boxGeometry args={[0.32, 0.07, 0.04]} />
          <meshBasicMaterial color="#F5EFE6" />
        </mesh>
        {/* Rear Thruster Light Bar */}
        <mesh position={[0, 0.08, -1.56]}>
          <boxGeometry args={[1.15, 0.08, 0.05]} />
          <meshBasicMaterial color="#DFC8A8" />
        </mesh>

        {/* 4 Wheels */}
        {wheelPositions.map((pos, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              if (el) wheelsRef.current[idx] = el;
            }}
            position={pos}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.28, 0.28, 0.22, 18]} />
            <meshStandardMaterial color="#1E1A16" metalness={0.5} roughness={0.45} />
          </mesh>
        ))}
      </group>

      <Sparkles
        count={particleCount}
        scale={[10, 4, 14]}
        size={1.6}
        speed={1.2 + activeCheckpoint * 0.35}
        color="#DFC8A8"
        opacity={0.6}
      />
    </>
  );
}
