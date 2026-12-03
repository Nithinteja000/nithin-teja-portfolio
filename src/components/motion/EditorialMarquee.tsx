'use client';

interface EditorialMarqueeProps {
  items: readonly string[];
  tone?: 'dark' | 'light';
}

/**
 * Squarespace-inspired warm editorial moving marquee ribbon.
 * Uses pure CSS GPU translate3d and pauses on hover/focus event triggers.
 */
export function EditorialMarquee({
  items,
  tone = 'dark',
}: EditorialMarqueeProps) {
  const trackItems = [...items, ...items];
  const isLight = tone === 'light';

  return (
    <div
      aria-label="Curiosity and identity highlights ticker"
      className={`group relative overflow-hidden border-y py-3.5 ${
        isLight
          ? 'border-[#231E19]/15 bg-[#EAE1D3] text-[#1E1A16]'
          : 'border-white/12 bg-[#2B251F] text-white'
      }`}
    >
      <div className="editorial-marquee-track flex w-max items-center gap-8 will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
        {trackItems.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 whitespace-nowrap font-mono-label text-[11px] uppercase tracking-[0.24em]"
          >
            <span>{item}</span>
            <span
              aria-hidden="true"
              className={`h-1 w-1 rounded-full ${
                isLight ? 'bg-[#6E5338]' : 'bg-[#C9AD88]'
              }`}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
