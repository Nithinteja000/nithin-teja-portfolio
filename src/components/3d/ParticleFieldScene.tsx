'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleFieldSceneProps {
  count?: number;
  converge?: boolean;
}

function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 91.3458) * 47453.5453;
  return x - Math.floor(x);
}

export function ParticleFieldScene({
  count = 600,
  converge = false,
}: ParticleFieldSceneProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#754CFF'),
      new THREE.Color('#00D9FF'),
      new THREE.Color('#D9FF57'),
      new THREE.Color('#E8E8EB'),
    ];

    for (let i = 0; i < count; i += 1) {
      const r = converge
        ? 1.5 + pseudoRandom(i + 1) * 3.8
        : 2.5 + pseudoRandom(i + 1) * 7;
      const theta = pseudoRandom(i + 101) * Math.PI * 2;
      const phi = Math.acos(2 * pseudoRandom(i + 202) - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.65;
      pos[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count, converge]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * (converge ? 0.22 : 0.08);
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.15,
      Math.min(1, delta * 2)
    );
  });

  if (count <= 0) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
      />
    </points>
  );
}
