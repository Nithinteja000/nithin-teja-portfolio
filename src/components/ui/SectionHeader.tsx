interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  as?: 'h1' | 'h2';
  accent?: 'cyan' | 'amber' | 'emerald' | 'orchid' | 'crimson' | 'violet' | 'lime';
  tone?: 'dark' | 'light';
}

const DARK_ACCENT_MAP = {
  cyan: 'text-[#38BDF8]',
  amber: 'text-[#F2A944]',
  emerald: 'text-[#4ADE80]',
  orchid: 'text-[#E5B4F5]',
  crimson: 'text-[#FDA4AF]',
  violet: 'text-[#E5B4F5]',
  lime: 'text-[#4ADE80]',
} as const;

const LIGHT_ACCENT_MAP = {
  cyan: 'text-[#0369A1]',
  amber: 'text-[#92400E]',
  emerald: 'text-[#15803D]',
  orchid: 'text-[#7E22CE]',
  crimson: 'text-[#B91C1C]',
  violet: 'text-[#7E22CE]',
  lime: 'text-[#15803D]',
} as const;

export function SectionHeader({
  eyebrow,
  title,
  description,
  as = 'h1',
  accent = 'cyan',
  tone = 'dark',
}: SectionHeaderProps) {
  const Heading = as;
  const accentColor =
    tone === 'light' ? LIGHT_ACCENT_MAP[accent] : DARK_ACCENT_MAP[accent];
  const titleColor = tone === 'light' ? 'text-[#0A0A0A]' : 'text-[#F1F5F9]';
  const descColor = tone === 'light' ? 'text-[#374151]' : 'text-[#94A3B8]';

  return (
    <div className="max-w-3xl space-y-4">
      <p
        className={`font-mono-label text-xs font-semibold uppercase tracking-[0.24em] ${accentColor}`}
      >
        {eyebrow}
      </p>
      <Heading
        className={`font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] ${titleColor}`}
      >
        {title}
      </Heading>
      {description && (
        <p className={`text-base sm:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
