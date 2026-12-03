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
  { label: 'All Settings & Tables', href: '/admin/settings' },
];

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdminOrRedirect();

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/14 bg-[#2B251F]/90 px-6 py-4">
        <div>
          <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#DFC8A8]">
            PRIVATE CMS — CONTENT ONLY (LIVE CACHE REVALIDATION ENABLED)
          </p>
          <p className="font-display text-lg font-medium text-white">
            Signed in as {admin.fullName} ({admin.email}) · Role: {admin.role}
          </p>
        </div>
        <AdminSignOutButton />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav
            aria-label="Admin Navigation"
            className="flex lg:flex-col gap-2 overflow-x-auto rounded-2xl border border-white/14 bg-[#2B251F]/70 p-3"
          >
            {ADMIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-xl px-4 py-2.5 font-mono-label text-xs uppercase tracking-[0.14em] text-[#EAE7E1] hover:bg-[#3C362F] hover:text-white transition-colors"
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
