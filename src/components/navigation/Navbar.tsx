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
      className={`fixed top-0 left-0 right-0 z-50 transition-[padding,background-color,border-color,box-shadow] duration-300 ease-out ${
        scrolled
          ? 'border-b border-white/14 bg-[#1E1A16]/94 py-3 backdrop-blur-md shadow-[0_8px_24px_rgba(14,11,8,0.38)]'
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
          className="font-display text-base sm:text-lg font-medium tracking-[0.14em] text-white hover:text-[#E6D5BE] transition-colors duration-150"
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
                  className={`relative whitespace-nowrap font-mono-label text-[11px] xl:text-xs uppercase tracking-[0.14em] transition-colors duration-150 ${
                    active
                      ? 'text-white font-medium'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] rounded-full bg-white"
                    />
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
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#2B251F]/88 px-4 py-2 font-mono-label text-xs uppercase tracking-[0.14em] text-white backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-[transform,background-color,border-color] duration-150 hover:-translate-y-0.5 active:scale-[0.97] hover:border-white/70 hover:bg-[#3C362F]"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#DFC8A8]"
            />
            Let&apos;s Collaborate
          </Link>

          <button
            type="button"
            onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#2B251F]/90 text-white hover:border-[#DFC8A8] active:scale-[0.95] transition-transform duration-100 touch-manipulation"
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
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#1E1A16]/98 px-6 pt-24 pb-8 lg:hidden overflow-y-auto"
          >
            <div className="space-y-8">
              <div>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#EAE7E1] mb-4">
                  Core Navigation
                </p>
                <ul className="space-y-1.5">
                  {NAV_ITEMS.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpenForPath(null)}
                          className={`flex min-h-[44px] items-center font-display text-2xl font-medium tracking-tight ${
                            active ? 'text-[#DFC8A8]' : 'text-white'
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
                <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#EAE7E1] mb-3">
                  Explore Deeper
                </p>
                <ul className="grid grid-cols-2 gap-2.5">
                  {SECONDARY_NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenForPath(null)}
                        className="flex min-h-[44px] items-center rounded-xl border border-white/15 bg-[#2B251F]/80 px-3 py-2.5 font-mono-label text-xs uppercase tracking-wider text-white/90 hover:border-[#DFC8A8]/60"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-white/12">
              <Link
                href="/collaboration"
                onClick={() => setOpenForPath(null)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#DFC8A8]/55 bg-[#2B251F] px-6 py-3.5 font-mono-label text-xs font-medium uppercase tracking-[0.16em] text-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#DFC8A8]" />
                Let&apos;s Collaborate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
