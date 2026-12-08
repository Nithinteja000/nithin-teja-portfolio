'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface ResearchAmbientVideoSceneProps {
  variant?: 'card' | 'banner';
  particleBudget?: number;
}

/**
 * Smooth continuously-playing studio 3D visual loop tailored to the Warm Cream / Linen Research aesthetic.
 * Combines undulating 3D quantum wave ribbons, precision bronze orbital rings, and a central refractive core.
 */
export function ResearchAmbientVideoScene({
  variant = 'banner',
  particleBudget = 120,
}: ResearchAmbientVideoSceneProps) {
  const wavePointsRef = useRef<THREE.Points>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  const waveGeometry = useMemo(() => {
    const cols = variant === 'card' ? 28 : 38;
    const rows = variant === 'card' ? 16 : 20;
    const positions = new Float32Array(cols * rows * 3);
    let idx = 0;

    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - cols / 2) * 0.42;
        const z = (iz - rows / 2) * 0.42 - 1.4;
        positions[idx] = x;
        positions[idx + 1] = -0.9;
        positions[idx + 2] = z;
        idx += 3;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { geo, cols, rows };
  }, [variant]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Gentle auto-playing cinematic camera glide like a looping 3D film reel
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(t * 0.16) * 0.22 + state.pointer.x * 0.08;
      groupRef.current.rotation.x =
        Math.cos(t * 0.12) * 0.06 - state.pointer.y * 0.05;
    }

    // Undulating 3D wave ribbon lattice
    if (wavePointsRef.current) {
      const posAttr = wavePointsRef.current.geometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const { cols, rows } = waveGeometry;
      let idx = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const waveY =
            Math.sin(ix * 0.28 + t * 0.95) * 0.28 +
            Math.cos(iz * 0.34 + t * 0.72) * 0.22 -
            0.95;
          posAttr.setY(idx, waveY);
          idx++;
        }
      }
      posAttr.needsUpdate = true;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
      coreRef.current.rotation.x += delta * 0.14;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z -= delta * 0.26;
      ringARef.current.rotation.y = Math.sin(t * 0.3) * 0.25;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z += delta * 0.2;
      ringBRef.current.rotation.x = 1.1 + Math.cos(t * 0.24) * 0.15;
    }
  });

  const sparkleCount = Math.max(
    24,
    Math.min(variant === 'card' ? 60 : 95, particleBudget)
  );

  return (
    <>
      <ambientLight intensity={1.05} color="#FFFDF9" />
      <directionalLight position={[4, 6, 5]} intensity={1.75} color="#FFFDF9" />
      <pointLight position={[-4, 1, 3]} intensity={14} color="#C9AD88" />
      <pointLight position={[3, -2, 2]} intensity={10} color="#6E5338" />

      <group
        ref={groupRef}
        position={variant === 'card' ? [0.75, 0.05, 0] : [0, 0.08, 0]}
      >
        {/* Continuous 3D Quantum Wave Ribbon */}
        <points ref={wavePointsRef} geometry={waveGeometry.geo}>
          <pointsMaterial
            color="#6E5338"
            size={variant === 'card' ? 0.075 : 0.065}
            transparent
            opacity={variant === 'card' ? 0.55 : 0.68}
            sizeAttenuation
          />
        </points>

        {/* Central Warm Sculptural Orb & Precision Orbital Rings */}
        <Float speed={1.35} rotationIntensity={0.22} floatIntensity={0.42}>
          <group>
            <mesh ref={coreRef} scale={variant === 'card' ? 0.92 : 1.08}>
              <icosahedronGeometry args={[1.25, 3]} />
              <MeshDistortMaterial
                color="#9C7A54"
                emissive="#6E5338"
                emissiveIntensity={0.28}
                distort={0.26}
                speed={1.6}
                roughness={0.24}
                metalness={0.38}
                transparent
                opacity={variant === 'card' ? 0.78 : 0.9}
              />
            </mesh>

            <mesh ref={ringARef} rotation={[1.05, 0.25, 0]}>
              <torusGeometry
                args={[variant === 'card' ? 1.85 : 2.25, 0.022, 16, 84]}
              />
              <meshBasicMaterial
                color="#231E19"
                transparent
                opacity={variant === 'card' ? 0.28 : 0.42}
              />
            </mesh>

            <mesh ref={ringBRef} rotation={[-0.65, 0.4, 0]}>
              <torusGeometry
                args={[variant === 'card' ? 2.25 : 2.65, 0.016, 16, 84]}
              />
              <meshBasicMaterial
                color="#8A6D4B"
                transparent
                opacity={variant === 'card' ? 0.35 : 0.52}
              />
            </mesh>
          </group>
        </Float>
      </group>

      <Sparkles
        count={sparkleCount}
        scale={[10, 6, 8]}
        size={1.6}
        speed={0.28}
        color="#8A6D4B"
        opacity={0.48}
      />
    </>
  );
}
