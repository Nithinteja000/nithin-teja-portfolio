'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error boundary:', error.digest || error.message);
  }, [error]);

  return (
    <section className="relative flex min-h-[75vh] items-center justify-center bg-grid-void px-6 py-24">
      <div className="max-w-xl text-center space-y-6 rounded-2xl border border-white/15 bg-[#2B251F]/95 p-8 sm:p-12">
        <p className="font-mono-label text-xs uppercase tracking-[0.26em] text-[#DFC8A8]">
          SYSTEM RECOVERY / 500
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-medium text-white">
          Something Interrupted This Scene.
        </h1>
        <p className="text-[#EAE7E1] leading-relaxed">
          An unexpected error occurred while rendering this route. You can retry
          cleanly or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-[#6E5338] px-6 py-3 font-mono-label text-xs uppercase tracking-[0.16em] text-white hover:bg-[#8A6D4B]"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-full border border-white/20 px-6 py-3 font-mono-label text-xs uppercase tracking-[0.16em] text-white hover:border-[#DFC8A8]"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}
