'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface HeroCitySceneProps {
  particleBudget?: number;
  variant?: 'hero' | 'contact';
}

function deterministicSeed(i: number): number {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Combines Pin 7 Deep-Space Atmospheric Globe with PRD §10 Hero:
 * Original stylized cyber-acrobat figure swinging on an energy arc across futuristic skyline towers.
 * Zero copyrighted assets — 100% original procedural geometry.
 */
export function HeroCityScene({
  particleBudget = 600,
  variant = 'hero',
}: HeroCitySceneProps) {
  const worldRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);
  const haloRingARef = useRef<THREE.Mesh>(null);
  const acrobatRef = useRef<THREE.Group>(null);

  const towers = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      const radius = 5.2 + deterministicSeed(i + 1) * 4.2;
      return {
        x: Math.cos(angle) * radius * 1.25,
        z: Math.sin(angle) * radius - 3,
        w: 0.52 + deterministicSeed(i + 19) * 0.55,
        h: 1.6 + deterministicSeed(i + 37) * 4.2,
        accent: i % 4 === 0,
      };
    });
  }, []);

  const isContact = variant === 'contact';

  const atmosphereUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(isContact ? '#DC2626' : '#DFC8A8') },
      uGold: { value: new THREE.Color(isContact ? '#7F1D1D' : '#9C7A54') },
    }),
    [isContact]
  );

  const webLinePoints = useMemo<[number, number, number][]>(
    () => [
      [0.6, 5.2, 1.0],
      [-0.4, 2.6, 1.5],
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;
    const scrollProgress =
      variant === 'hero' && typeof window !== 'undefined'
        ? Math.min(1, window.scrollY / Math.max(1, window.innerHeight))
        : 0;

    if (worldRef.current) {
      const targetRotY = pointerX * 0.16 + scrollProgress * 0.55;
      const targetRotX = pointerY * 0.08 - scrollProgress * 0.14;
      worldRef.current.rotation.y = THREE.MathUtils.lerp(
        worldRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 3.2)
      );
      worldRef.current.rotation.x = THREE.MathUtils.lerp(
        worldRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 3.2)
      );
      worldRef.current.position.z = THREE.MathUtils.lerp(
        worldRef.current.position.z,
        -scrollProgress * 2.2,
        Math.min(1, delta * 3)
      );
    }

    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.14;
    }

    if (haloRingARef.current) {
      haloRingARef.current.rotation.z -= delta * 0.18;
      haloRingARef.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.08;
    }

    if (acrobatRef.current) {
      if (variant === 'hero') {
        // Pendulum swing arrival arc across the skyline
        const swing = Math.sin(t * 1.15) * 1.25;
        const arcLift = Math.pow(swing * 0.55, 2) * 0.65;
        acrobatRef.current.position.x = swing - 0.35;
        acrobatRef.current.position.y = 0.65 + arcLift;
        acrobatRef.current.position.z = 2.6 + Math.cos(t * 1.15) * 0.35;
        acrobatRef.current.rotation.z = -swing * 0.35;
        acrobatRef.current.rotation.y = Math.cos(t * 1.15) * 0.35;
      } else {
        // Contact final rooftop landing pose
        acrobatRef.current.position.set(0, -0.35, 2.2);
        acrobatRef.current.rotation.set(0, Math.sin(t * 0.5) * 0.2, 0);
      }
    }
  });

  const sparkleCount = Math.max(30, Math.min(120, Math.floor(particleBudget / 8)));

  return (
    <>
      <fog attach="fog" args={[isContact ? '#080506' : '#2B251F', 8, 26]} />
      <ambientLight intensity={isContact ? 0.38 : 0.45} color={isContact ? '#FCA5A5' : '#D8CEC0'} />
      <directionalLight position={[5, 5, 5]} intensity={isContact ? 1.8 : 2.0} color={isContact ? '#FFE4E6' : '#F5EFE6'} />
      <pointLight position={[-4, 1, 4]} intensity={isContact ? 18 : 14} color={isContact ? '#DC2626' : '#C9AD88'} distance={18} />
      <pointLight position={[3, 2, -2]} intensity={isContact ? 14 : 12} color={isContact ? '#991B1B' : '#9C7A54'} distance={16} />

      <group
        ref={worldRef}
        position={isContact ? [0.2, -0.2, 0] : [1.8, -0.3, 0]}
      >
        {/* Skyline Backdrop Towers */}
        <group position={[0, -2.1, -1.2]}>
          {towers.map((tower, idx) => (
            <group key={idx} position={[tower.x, tower.h / 2 - 1.4, tower.z]}>
              <mesh>
                <boxGeometry args={[tower.w, tower.h, tower.w]} />
                <meshStandardMaterial
                  color={isContact ? '#160B0D' : '#3A332C'}
                  roughness={0.7}
                  metalness={0.25}
                />
              </mesh>
              {tower.accent && (
                <mesh position={[0, tower.h / 2 + 0.03, 0]}>
                  <boxGeometry args={[tower.w * 0.85, 0.04, tower.w * 0.85]} />
                  <meshBasicMaterial
                    color={
                      isContact
                        ? idx % 8 === 0
                          ? '#EF4444'
                          : '#991B1B'
                        : idx % 8 === 0
                          ? '#DFC8A8'
                          : '#C9AD88'
                    }
                  />
                </mesh>
              )}
            </group>
          ))}
        </group>

        {/* Atmospheric Globe */}
        <Float speed={1.1} rotationIntensity={0.14} floatIntensity={0.28}>
          <mesh ref={planetRef} position={[0.4, 0.25, -1.2]}>
            <sphereGeometry args={[1.9, 44, 44]} />
            <meshStandardMaterial
              color={isContact ? '#1E0D10' : '#4E473F'}
              emissive={isContact ? '#450A0A' : '#2B251F'}
              emissiveIntensity={isContact ? 0.55 : 0.4}
              roughness={0.62}
              metalness={0.28}
            />
          </mesh>
          <mesh scale={1.08} position={[0.4, 0.25, -1.2]}>
            <sphereGeometry args={[1.9, 36, 36]} />
            <shaderMaterial
              transparent
              depthWrite={false}
              side={THREE.BackSide}
              blending={THREE.AdditiveBlending}
              uniforms={atmosphereUniforms}
              vertexShader={`
                varying vec3 vNormal;
                void main() {
                  vNormal = normalize(normalMatrix * normal);
                  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
              `}
              fragmentShader={`
                uniform vec3 uColor;
                uniform vec3 uGold;
                varying vec3 vNormal;
                void main() {
                  float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
                  vec3 col = mix(uColor, uGold, clamp(vNormal.x * 0.5 + 0.25, 0.0, 0.4));
                  gl_FragColor = vec4(col, 1.0) * intensity * 0.95;
                }
              `}
            />
          </mesh>
          <mesh ref={haloRingARef} position={[0.4, 0.25, -1.2]}>
            <torusGeometry args={[2.8, 0.018, 16, 88]} />
            <meshBasicMaterial
              color={isContact ? '#EF4444' : '#DFC8A8'}
              transparent
              opacity={isContact ? 0.62 : 0.48}
            />
          </mesh>
        </Float>

        {/* Original Stylized Swinging Acrobat Silhouette */}
        <group ref={acrobatRef}>
          {variant === 'hero' && (
            <Line
              points={webLinePoints}
              color="#F0DEC2"
              lineWidth={1.5}
              transparent
              opacity={0.75}
            />
          )}
          {/* Head / Visor */}
          <mesh position={[0, 0.62, 0]}>
            <icosahedronGeometry args={[0.17, 1]} />
            <meshStandardMaterial
              color={isContact ? '#DC2626' : '#8C584C'}
              emissive={isContact ? '#991B1B' : '#6E4238'}
              emissiveIntensity={0.4}
              metalness={0.45}
              roughness={0.35}
            />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.06, 0.64, 0.14]}>
            <boxGeometry args={[0.055, 0.024, 0.02]} />
            <meshBasicMaterial color={isContact ? '#FFFFFF' : '#F5EFE6'} />
          </mesh>
          <mesh position={[0.06, 0.64, 0.14]}>
            <boxGeometry args={[0.055, 0.024, 0.02]} />
            <meshBasicMaterial color={isContact ? '#FFFFFF' : '#F5EFE6'} />
          </mesh>
          {/* Torso */}
          <mesh position={[0, 0.22, 0]}>
            <capsuleGeometry args={[0.16, 0.34, 8, 12]} />
            <meshStandardMaterial
              color={isContact ? '#1A0B0D' : '#5C544B'}
              emissive={isContact ? '#450A0A' : '#3C362F'}
              emissiveIntensity={0.4}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
          {/* Chest Emblem */}
          <mesh position={[0, 0.28, 0.16]}>
            <octahedronGeometry args={[0.075, 0]} />
            <meshBasicMaterial color={isContact ? '#EF4444' : '#DFC8A8'} />
          </mesh>
          {/* Dynamic Swing Arms & Legs */}
          <mesh position={[0.24, 0.44, 0.06]} rotation={[0.4, 0, -0.65]}>
            <capsuleGeometry args={[0.055, 0.38, 6, 8]} />
            <meshStandardMaterial color={isContact ? '#B91C1C' : '#8C584C'} metalness={0.35} roughness={0.4} />
          </mesh>
          <mesh position={[-0.24, 0.14, -0.05]} rotation={[-0.35, 0, 0.7]}>
            <capsuleGeometry args={[0.055, 0.36, 6, 8]} />
            <meshStandardMaterial color={isContact ? '#B91C1C' : '#8C584C'} metalness={0.35} roughness={0.4} />
          </mesh>
          <mesh position={[0.12, -0.18, 0.12]} rotation={[0.55, 0, -0.25]}>
            <capsuleGeometry args={[0.065, 0.4, 6, 8]} />
            <meshStandardMaterial color={isContact ? '#12080A' : '#2B251F'} metalness={0.4} roughness={0.4} />
          </mesh>
          <mesh position={[-0.14, -0.24, -0.08]} rotation={[-0.3, 0, 0.32]}>
            <capsuleGeometry args={[0.065, 0.42, 6, 8]} />
            <meshStandardMaterial color={isContact ? '#12080A' : '#2B251F'} metalness={0.4} roughness={0.4} />
          </mesh>
        </group>
      </group>

      {particleBudget > 0 && (
        <Sparkles
          count={sparkleCount}
          scale={[18, 11, 14]}
          size={1.7}
          speed={0.22}
          color={isContact ? '#FCA5A5' : '#F0DEC2'}
          opacity={0.65}
        />
      )}
    </>
  );
}
