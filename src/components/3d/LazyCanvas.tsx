'use client';

import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useDeviceTier, useIsClient } from '@/hooks/useDeviceTier';

interface CanvasErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

class CanvasErrorBoundary extends Component<
  CanvasErrorBoundaryProps,
  { hasError: boolean }
> {
  constructor(props: CanvasErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface LazyCanvasProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
}

export function LazyCanvas({
  children,
  fallback,
  cameraPosition = [0, 1.5, 9],
  fov = 48,
  className = '',
}: LazyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { enable3D, tier } = useDeviceTier();
  const mounted = useIsClient();
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setInView(entries[0].isIntersecting);
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const staticFallback = fallback ?? (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[radial-gradient(circle_at_70%_30%,rgba(223,200,168,0.18),transparent_50%),radial-gradient(circle_at_25%_75%,rgba(156,122,84,0.16),transparent_48%)]"
    />
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative h-full w-full overflow-hidden ${className}`}
    >
      {!mounted || !enable3D || contextLost ? (
        staticFallback
      ) : (
        <CanvasErrorBoundary fallback={staticFallback}>
          <Suspense fallback={staticFallback}>
            <Canvas
              dpr={tier === 'high' ? [1, 1.25] : 1}
              camera={{ position: cameraPosition, fov }}
              frameloop={inView ? 'always' : 'never'}
              onCreated={({ gl }) => {
                const canvasEl = gl.domElement;
                canvasEl.addEventListener(
                  'webglcontextlost',
                  (event) => {
                    event.preventDefault();
                    setContextLost(true);
                  },
                  { once: true }
                );
              }}
              gl={{
                antialias: tier === 'high',
                alpha: true,
                stencil: false,
                powerPreference: 'high-performance',
              }}
            >
              {children}
            </Canvas>
          </Suspense>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}
