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
  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: -100, y: -100 });
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  const finePointer =
    isClient &&
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(pointer: fine)').matches);
  const enabled = isClient && !isTouch && !reducedMotion && finePointer;

  useEffect(() => {
    if (!enabled) return;

    const flushPosition = () => {
      rafRef.current = null;
      const { x, y } = pointerRef.current;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        const offset = labelTextRef.current ? '16px, 16px' : '-50%, -50%';
        ringRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(${offset})`;
      }
    };

    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(flushPosition);
      }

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

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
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
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8] will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border will-change-transform ${
          label
            ? 'min-w-[64px] px-2.5 py-1 border-[#38BDF8]/80 bg-[#081526]/92 shadow-[0_0_12px_rgba(56,189,248,0.28)]'
            : active
              ? 'h-9 w-9 border-[#E0A84B] bg-[#E0A84B]/10'
              : 'h-6 w-6 border-white/25'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      >
        {label && (
          <span className="whitespace-nowrap font-mono-label text-[9px] font-semibold tracking-[0.16em] text-white">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
