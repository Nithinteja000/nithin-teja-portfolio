'use client';

import Link from 'next/link';
import { useRef } from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'lime'
  | 'glass-cyan'
  | 'glass-amber'
  | 'glass-emerald'
  | 'glass-orchid'
  | 'glass-crimson'
  | 'glass-dark';

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: ButtonVariant;
  cursorLabel?: string;
  showDot?: boolean;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border border-white/40 bg-[#2B251F]/90 text-white hover:border-white hover:bg-[#3C362F] hover:shadow-[0_10px_24px_rgba(18,14,10,0.38)]',
  secondary:
    'border border-white/25 bg-white/[0.06] text-white hover:border-white/55 hover:bg-white/[0.12]',
  lime:
    'border border-white/35 bg-[#2C2A24]/90 text-white hover:border-white hover:bg-[#3A362E] hover:shadow-[0_10px_24px_rgba(18,14,10,0.38)]',
  'glass-cyan':
    'border border-white/40 bg-[#2B251F]/90 text-white hover:border-white hover:bg-[#4A4239] hover:shadow-[0_10px_24px_rgba(18,14,10,0.38)]',
  'glass-amber':
    'border border-[#DFC8A8]/55 bg-[#322920]/90 text-white hover:border-white hover:bg-[#4E4133] hover:shadow-[0_10px_24px_rgba(18,14,10,0.38)]',
  'glass-emerald':
    'border border-white/35 bg-[#2C2A24]/90 text-white hover:border-white hover:bg-[#3E3A31] hover:shadow-[0_10px_24px_rgba(18,14,10,0.38)]',
  'glass-orchid':
    'border border-white/40 bg-[#3C362F]/90 text-white hover:border-white hover:bg-[#4E473F] hover:shadow-[0_10px_24px_rgba(18,14,10,0.38)]',
  'glass-crimson':
    'border border-white/35 bg-[#3B2E28]/90 text-white hover:border-white hover:bg-[#524038] hover:shadow-[0_10px_24px_rgba(18,14,10,0.38)]',
  'glass-dark':
    'border border-[#231E19]/20 bg-[#231E19]/92 text-white hover:bg-[#383028] hover:shadow-[0_10px_22px_rgba(35,30,25,0.22)]',
};

const DOT_COLORS: Record<ButtonVariant, string> = {
  primary: 'bg-[#DFC8A8]',
  secondary: 'bg-[#F5EFE6]',
  lime: 'bg-[#C2B59B]',
  'glass-cyan': 'bg-[#DFC8A8]',
  'glass-amber': 'bg-[#C9AD88]',
  'glass-emerald': 'bg-[#C2B59B]',
  'glass-orchid': 'bg-[#E2D7C7]',
  'glass-crimson': 'bg-[#D6BFA9]',
  'glass-dark': 'bg-[#DFC8A8]',
};

export function MagneticButton({
  href,
  onClick,
  children,
  variant = 'glass-cyan',
  cursorLabel = 'EXPLORE',
  showDot = false,
  className = '',
  type = 'button',
  disabled = false,
}: MagneticButtonProps) {
  const elementRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.pointerType !== 'mouse' || !elementRef.current) return;
    const rect = elementRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const pullX = Math.max(-7, Math.min(7, relX * 7));
    const pullY = Math.max(-5, Math.min(5, relY * 5));
    elementRef.current.style.transform = `translate3d(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    if (!elementRef.current) return;
    elementRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 font-mono-label text-xs font-medium uppercase tracking-[0.16em] backdrop-blur-sm shadow-[inset_0_1px_0_rgba(245,239,230,0.22),0_8px_20px_rgba(18,14,10,0.28)] transition-[transform,background-color,border-color,box-shadow] duration-150 ease-out active:scale-[0.97] touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-[#DFC8A8] will-change-transform';

  const combined = `${baseStyles} ${VARIANT_CLASSES[variant]} ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer'} ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-[#F5EFE6]/35 to-transparent"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {showDot && (
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${DOT_COLORS[variant]}`}
          />
        )}
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        ref={elementRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        prefetch
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        data-cursor={cursorLabel}
        className={combined}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      ref={elementRef as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      disabled={disabled}
      data-cursor={cursorLabel}
      className={combined}
    >
      {innerContent}
    </button>
  );
}
