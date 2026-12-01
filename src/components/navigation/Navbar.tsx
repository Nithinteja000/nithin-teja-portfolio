'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SECONDARY_NAV_ITEMS, SITE_CONFIG } from '@/config/site';
import { trackEvent } from '@/lib/analytics/track';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[padding,background-color,border-color] duration-150 ${
        scrolled
          ? 'border-b border-white/10 bg-[#04080F]/92 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.4)]'
          : 'bg-transparent py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/"
          prefetch
          onClick={() => trackEvent('navigation_clicked', { target: 'home-logo' })}
          className="font-display text-sm sm:text-base font-bold tracking-[0.16em] text-[#F1F5F9] hover:text-[#38BDF8] transition-colors duration-100"
          data-cursor="EXPLORE"
        >
          {SITE_CONFIG.brandName}
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch
                  onClick={() =>
                    trackEvent('navigation_clicked', { target: item.href })
                  }
                  aria-current={active ? 'page' : undefined}
                  className={`relative whitespace-nowrap font-mono-label text-[11px] xl:text-xs uppercase tracking-[0.14em] transition-colors duration-100 ${
                    active
                      ? 'text-[#38BDF8]'
                      : 'text-[#F1F5F9]/75 hover:text-[#F1F5F9]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/collaboration"
            prefetch
            onClick={() =>
              trackEvent('navigation_clicked', { target: 'nav-cta-collaborate' })
            }
            data-cursor="LET'S BUILD TOGETHER"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#081526]/85 px-4 py-2 font-mono-label text-xs uppercase tracking-[0.14em] text-white backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] transition-[transform,background-color,border-color,box-shadow] duration-100 hover:-translate-y-0.5 active:scale-[0.97] hover:border-[#4ADE80]/80 hover:bg-[#071A0E]/90 hover:shadow-[0_0_18px_rgba(74,222,128,0.3)]"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]"
            />
            Let&apos;s Collaborate
          </Link>

          <button
            type="button"
            onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#081526]/85 text-[#F1F5F9] hover:border-[#38BDF8] active:scale-[0.95] transition-transform duration-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#04080F]/98 px-6 pt-24 pb-8 backdrop-blur-2xl lg:hidden overflow-y-auto"
          >
            <div className="space-y-8">
              <div>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#94A3B8] mb-4">
                  Core Navigation
                </p>
                <ul className="space-y-3">
                  {NAV_ITEMS.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpenForPath(null)}
                          className={`block font-display text-2xl font-bold tracking-tight ${
                            active ? 'text-[#38BDF8]' : 'text-[#F1F5F9]'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#94A3B8] mb-3">
                  Explore Deeper
                </p>
                <ul className="grid grid-cols-2 gap-2.5">
                  {SECONDARY_NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenForPath(null)}
                        className="block rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2.5 font-mono-label text-xs uppercase tracking-wider text-[#F1F5F9]/90 hover:border-[#38BDF8]/60"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <Link
                href="/collaboration"
                onClick={() => setOpenForPath(null)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#4ADE80]/60 bg-[#071A0E]/85 px-6 py-3.5 font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xl"
              >
                <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                Let&apos;s Collaborate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
