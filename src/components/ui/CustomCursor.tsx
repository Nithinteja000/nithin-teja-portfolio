'use client';

import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '@/config/site';
import { useDeviceTier, useIsClient } from '@/hooks/useDeviceTier';

export function CustomCursor() {
  const { isTouch, reducedMotion } = useDeviceTier();
  const isClient = useIsClient();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelTextRef = useRef<string | null>(null);
  const activeStateRef = useRef(false);
  const pressingStateRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [pressing, setPressing] = useState(false);

  const finePointer =
    isClient &&
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(pointer: fine)').matches);
  const enabled = isClient && !isTouch && !reducedMotion && finePointer;

  useEffect(() => {
    if (!enabled) return;

    const animateRing = () => {
      const target = pointerRef.current;
      const ring = ringPosRef.current;

      // Smooth magnetic lag ("cursor drag") on the outer ring without React re-renders
      ring.x += (target.x - ring.x) * 0.17;
      ring.y += (target.y - ring.y) * 0.17;

      if (dotRef.current) {
        const dotScale = pressingStateRef.current ? 0.72 : 1;
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      if (ringRef.current) {
        const dx = target.x - ring.x;
        const dy = target.y - ring.y;
        const speed = Math.min(Math.hypot(dx, dy), 24);
        const stretch = pressingStateRef.current ? 0.9 : 1 + speed * 0.004;
        const offset = labelTextRef.current ? '16px, 16px' : '-50%, -50%';
        ringRef.current.style.transform = `translate3d(${ring.x.toFixed(2)}px, ${ring.y.toFixed(2)}px, 0) translate(${offset}) scale(${stretch.toFixed(3)})`;
      }

      if (
        Math.abs(target.x - ring.x) > 0.25 ||
        Math.abs(target.y - ring.y) > 0.25
      ) {
        rafRef.current = window.requestAnimationFrame(animateRing);
      } else {
        ring.x = target.x;
        ring.y = target.y;
        rafRef.current = null;
      }
    };

    const scheduleFrame = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(animateRing);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (ringPosRef.current.x < -50 && ringPosRef.current.y < -50) {
        ringPosRef.current.x = e.clientX;
        ringPosRef.current.y = e.clientY;
      }
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      scheduleFrame();

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      let nextLabel: string | null = null;
      let nextActive = false;

      if (cursorEl?.dataset.cursor) {
        nextLabel = cursorEl.dataset.cursor;
        nextActive = true;
      } else if (target?.closest('a, button, [role="button"]')) {
        nextLabel = SITE_CONFIG.microcopy.cursorDefault;
        nextActive = true;
      }

      if (nextLabel !== labelTextRef.current) {
        labelTextRef.current = nextLabel;
        setLabel(nextLabel);
      }
      if (nextActive !== activeStateRef.current) {
        activeStateRef.current = nextActive;
        setActive(nextActive);
      }
    };

    const onDown = () => {
      pressingStateRef.current = true;
      setPressing(true);
      scheduleFrame();
    };

    const onUp = () => {
      pressingStateRef.current = false;
      setPressing(false);
      scheduleFrame();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden lg:block"
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[#DFC8A8] will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border will-change-transform transition-[border-color,background-color] duration-150 ${
          label
            ? 'min-w-[64px] px-2.5 py-1 border-[#DFC8A8]/80 bg-[#2B251F]/95 shadow-[0_6px_18px_rgba(18,14,10,0.36)]'
            : pressing
              ? 'h-9 w-9 border-[#DFC8A8] bg-[#DFC8A8]/16'
              : active
                ? 'h-9 w-9 border-[#C9AD88] bg-[#C9AD88]/10'
                : 'h-7 w-7 border-white/35'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      >
        {label && (
          <span className="whitespace-nowrap font-mono-label text-[9px] font-medium tracking-[0.16em] text-white">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
