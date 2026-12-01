'use client';

import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useDeviceTier';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
}

export function ScrollReveal({
  children,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [shown, setShown] = useState(true);

  useEffect(() => {
    if (reducedMotion || !ref.current || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.15) {
      return;
    }

    setShown(false);
    const el = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={`transition-opacity duration-200 ease-out ${
        shown ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}
