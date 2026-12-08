import Link from 'next/link';
import { NAV_ITEMS, SECONDARY_NAV_ITEMS, SITE_CONFIG } from '@/config/site';

export function Footer() {
  return (
    <footer className="border-t border-white/12 bg-[#171410] py-14 text-sm text-[#EAE7E1]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <Link
              href="/"
              className="inline-block font-display text-xl font-medium tracking-[0.14em] text-white"
            >
              {SITE_CONFIG.brandName}
            </Link>
            <p className="text-base font-medium text-white">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-[#E2DFD9]">
              Product thinker · Builder · Technology explorer
            </p>
            <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#DFC8A8] pt-1">
              {SITE_CONFIG.microcopy.footerTagline}
            </p>
          </div>

          <div>
            <h2 className="font-mono-label text-xs uppercase tracking-[0.18em] text-white mb-4">
              Explore
            </h2>
            <ul className="space-y-1.5 sm:space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 sm:py-0 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono-label text-xs uppercase tracking-[0.18em] text-white mb-4">
              Depth &amp; Legal
            </h2>
            <ul className="space-y-1.5 sm:space-y-2.5">
              {SECONDARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 sm:py-0 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-white/12">
                <Link
                  href="/privacy"
                  className="inline-block py-1 sm:py-0 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-block py-1 sm:py-0 hover:text-white transition-colors"
                >
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono-label text-xs tracking-wider text-[#E2DFD9]">
            © 2026 Nithin Teja. Made with intention.
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono-label text-xs uppercase tracking-wider">
            <a
              href={SITE_CONFIG.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#DFC8A8] transition-colors"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={SITE_CONFIG.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#DFC8A8] transition-colors"
            >
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="hover:text-[#DFC8A8] transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
