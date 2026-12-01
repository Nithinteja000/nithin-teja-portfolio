'use client';

export function Preloader({ enabled = false }: { enabled?: boolean }) {
  // Instant-first paint: preloader does not block initial interaction.
  if (!enabled) return null;
  return null;
}
