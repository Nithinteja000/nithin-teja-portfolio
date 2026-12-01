'use client';

import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

export function AdminSignOutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0A0A0D] px-3 py-2 font-mono-label text-xs uppercase tracking-wider text-[#9C9CA8] hover:border-red-400/50 hover:text-red-200"
    >
      <LogOut className="h-3.5 w-3.5" />
      Sign Out
    </button>
  );
}
