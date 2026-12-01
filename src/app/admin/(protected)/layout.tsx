import Link from 'next/link';
import type { Metadata } from 'next';
import { requireAdminOrRedirect } from '@/lib/supabase/auth';
import { AdminSignOutButton } from '@/components/admin/AdminSignOutButton';

export const metadata: Metadata = {
  title: 'Admin CMS | NITHIN TEJA®',
  robots: { index: false, follow: false },
};

const ADMIN_NAV = [
  { label: 'Dashboard', href: '/admin' },
  { label: 'Projects', href: '/admin/projects' },
  { label: 'Research', href: '/admin/research' },
  { label: 'Case Studies', href: '/admin/case-studies' },
  { label: 'Submissions', href: '/admin/submissions' },
  { label: 'Media & Resume', href: '/admin/media' },
  { label: 'Settings & Audit', href: '/admin/settings' },
];

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdminOrRedirect();

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#17171F]/90 px-6 py-4">
        <div>
          <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#00D9FF]">
            PRIVATE CMS — CONTENT ONLY (DESIGN LOCKED)
          </p>
          <p className="font-display text-lg font-bold text-[#E8E8EB]">
            Signed in as {admin.fullName} ({admin.email})
          </p>
        </div>
        <AdminSignOutButton />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav
            aria-label="Admin Navigation"
            className="flex lg:flex-col gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-[#17171F]/70 p-3"
          >
            {ADMIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-xl px-4 py-2.5 font-mono-label text-xs uppercase tracking-[0.14em] text-[#E8E8EB]/85 hover:bg-[#754CFF]/20 hover:text-[#00D9FF]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-9">{children}</div>
      </div>
    </div>
  );
}
