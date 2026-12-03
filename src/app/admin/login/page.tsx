'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const configured = isSupabaseConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError(
        'Supabase environment variables are not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.'
      );
      return;
    }

    setLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    router.push('/admin');
    router.refresh();
  };

  const handlePasswordRecovery = async () => {
    setError(null);
    setInfo(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError('Configure Supabase first to use password recovery.');
      return;
    }
    if (!email.trim()) {
      setError('Enter your admin email address first.');
      return;
    }
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      { redirectTo: `${window.location.origin}/admin/login` }
    );
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setInfo('Password recovery email sent if that account exists.');
  };

  return (
    <div className="mx-auto flex min-h-[78vh] max-w-md items-center px-5 py-16">
      <div className="w-full space-y-6 rounded-2xl border border-white/14 bg-[#2B251F]/90 p-7 sm:p-9">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
            <Lock className="h-3.5 w-3.5" />
            <span>PRIVATE CMS ACCESS</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-medium text-white">
            Admin Sign In
          </h1>
          <p className="text-xs text-[#EAE7E1]">
            Authorized owner access only. Public registration is disabled.
          </p>
        </div>

        {!configured && (
          <div className="rounded-xl border border-[#DFC8A8]/45 bg-[#1E1A16] p-3.5 text-xs text-white leading-relaxed">
            Supabase is not connected yet in this environment. Public pages run
            on your locked local seed data. Add keys in <code>.env.local</code>{' '}
            to unlock live CMS authentication.
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="admin-email"
              className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="iamnithinteja000@gmail.com"
              className="w-full rounded-xl border border-white/18 bg-[#1E1A16] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#DFC8A8] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-white/18 bg-[#1E1A16] px-4 py-3 text-sm text-white focus:border-[#DFC8A8] focus:outline-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-400/50 bg-red-950/50 p-3 text-xs text-red-200"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {info && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-xl border border-[#DFC8A8]/45 bg-[#1E1A16] p-3 text-xs text-white"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#DFC8A8]" />
              <span>{info}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#DFC8A8] py-3 font-mono-label text-xs font-semibold uppercase tracking-[0.18em] text-[#1E1A16] hover:bg-white disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Signing In...' : 'Sign In to CMS'}
          </button>
        </form>

        <div className="flex items-center justify-between border-t border-white/12 pt-4 text-xs">
          <button
            type="button"
            onClick={handlePasswordRecovery}
            className="text-[#EAE7E1] hover:text-[#DFC8A8] cursor-pointer"
          >
            Forgot password?
          </button>
          <Link href="/" className="text-[#EAE7E1] hover:text-white">
            ← Back to Site
          </Link>
        </div>
      </div>
    </div>
  );
}
