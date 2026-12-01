'use client';

import Link from 'next/link';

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
    'border border-[#38BDF8]/50 bg-[#0B1B32]/85 text-white hover:border-[#38BDF8] hover:bg-[#1D6FE8]/55 hover:shadow-[0_0_22px_rgba(56,189,248,0.35)]',
  secondary:
    'border border-white/25 bg-white/[0.08] text-[#F1F5F9] hover:border-white/55 hover:bg-white/[0.15]',
  lime:
    'border border-[#4ADE80]/55 bg-[#071A0E]/85 text-white hover:border-[#4ADE80] hover:bg-[#199E49]/50 hover:shadow-[0_0_22px_rgba(74,222,128,0.35)]',
  'glass-cyan':
    'border border-[#38BDF8]/50 bg-[#081526]/85 text-white hover:border-[#38BDF8] hover:bg-[#1D6FE8]/45 hover:shadow-[0_0_22px_rgba(56,189,248,0.35)]',
  'glass-amber':
    'border border-[#E0A84B]/55 bg-[#1F1507]/85 text-white hover:border-[#F2A944] hover:bg-[#E0A84B]/40 hover:shadow-[0_0_22px_rgba(242,169,68,0.35)]',
  'glass-emerald':
    'border border-[#4ADE80]/55 bg-[#071A0E]/85 text-white hover:border-[#4ADE80] hover:bg-[#199E49]/45 hover:shadow-[0_0_22px_rgba(74,222,128,0.35)]',
  'glass-orchid':
    'border border-[#D96BFF]/55 bg-[#1B0B24]/85 text-white hover:border-[#E5B4F5] hover:bg-[#D96BFF]/40 hover:shadow-[0_0_22px_rgba(217,107,255,0.35)]',
  'glass-crimson':
    'border border-[#FB7185]/55 bg-[#220911]/85 text-white hover:border-[#FB7185] hover:bg-[#E11D48]/45 hover:shadow-[0_0_22px_rgba(225,29,72,0.35)]',
  'glass-dark':
    'border border-black/25 bg-[#0A0A0A]/90 text-white hover:bg-[#0A0A0A] hover:shadow-[0_10px_22px_rgba(0,0,0,0.28)]',
};

const DOT_COLORS: Record<ButtonVariant, string> = {
  primary: 'bg-[#38BDF8]',
  secondary: 'bg-white',
  lime: 'bg-[#4ADE80]',
  'glass-cyan': 'bg-[#38BDF8]',
  'glass-amber': 'bg-[#F2A944]',
  'glass-emerald': 'bg-[#4ADE80]',
  'glass-orchid': 'bg-[#D96BFF]',
  'glass-crimson': 'bg-[#FB7185]',
  'glass-dark': 'bg-[#D96BFF]',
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
  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 font-mono-label text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_22px_rgba(0,0,0,0.32)] transition-[transform,background-color,border-color,box-shadow] duration-100 ease-out hover:-translate-y-0.5 active:scale-[0.97] active:translate-y-0 touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-[#38BDF8]';

  const combined = `${baseStyles} ${VARIANT_CLASSES[variant]} ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer'} ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {showDot && (
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${DOT_COLORS[variant]} shadow-[0_0_8px_currentColor]`}
          />
        )}
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        prefetch
        onClick={onClick}
        data-cursor={cursorLabel}
        className={combined}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-cursor={cursorLabel}
      className={combined}
    >
      {innerContent}
    </button>
  );
}
