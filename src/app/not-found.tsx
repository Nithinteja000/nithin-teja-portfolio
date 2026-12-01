import { SITE_CONFIG } from '@/config/site';
import { MagneticButton } from '@/components/ui/MagneticButton';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-grid-void px-6 py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-96 w-96 rounded-full bg-[#38BDF8]/20 blur-[140px]"
      />
      <div className="relative z-10 max-w-xl text-center space-y-6">
        <p className="font-mono-label text-xs uppercase tracking-[0.28em] text-[#38BDF8]">
          ERROR 404 / ANOTHER UNIVERSE
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#F1F5F9]">
          {SITE_CONFIG.microcopy.notFound}
        </h1>
        <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
          This coordinate hasn&apos;t been mapped yet. Let&apos;s jump back to the
          main world.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <MagneticButton href="/" variant="glass-cyan" cursorLabel="HOME" showDot>
            Return Home
          </MagneticButton>
          <MagneticButton href="/projects" variant="secondary" cursorLabel="DISCOVER">
            Explore Projects
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
