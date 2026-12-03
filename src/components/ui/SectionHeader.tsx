interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  as?: 'h1' | 'h2';
  accent?: 'cyan' | 'amber' | 'emerald' | 'orchid' | 'crimson' | 'violet' | 'lime';
  tone?: 'dark' | 'light';
}

const DARK_ACCENT_MAP = {
  cyan: 'text-[#DFC8A8]',
  amber: 'text-[#E6D5BE]',
  emerald: 'text-[#D6C6B2]',
  orchid: 'text-[#F2F0EC]',
  crimson: 'text-[#DFC8A8]',
  violet: 'text-[#F2F0EC]',
  lime: 'text-[#D6C6B2]',
} as const;

const LIGHT_ACCENT_MAP = {
  cyan: 'text-[#6E5338]',
  amber: 'text-[#63482E]',
  emerald: 'text-[#4F5747]',
  orchid: 'text-[#63482E]',
  crimson: 'text-[#6E473B]',
  violet: 'text-[#63482E]',
  lime: 'text-[#4F5747]',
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
  const titleColor = tone === 'light' ? 'text-[#1E1A16]' : 'text-white';
  const descColor = tone === 'light' ? 'text-[#3F372E]' : 'text-[#F0EEEA]';

  return (
    <div className="max-w-3xl space-y-4">
      <p
        className={`hero-stagger-1 font-mono-label text-xs font-medium uppercase tracking-[0.24em] ${accentColor}`}
      >
        {eyebrow}
      </p>
      <Heading
        className={`hero-stagger-2 font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.04] ${titleColor}`}
      >
        {title}
      </Heading>
      {description && (
        <p className={`hero-stagger-3 text-base sm:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
