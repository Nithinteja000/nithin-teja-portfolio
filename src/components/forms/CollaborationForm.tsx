'use client';

import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics/track';

export function CollaborationForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profession, setProfession] = useState('');
  const [buildingInterest, setBuildingInterest] = useState('');
  const [message, setMessage] = useState('');
  const [companyUrl, setCompanyUrl] = useState(''); // Honeypot

  const startedRef = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleStart = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent('collaboration_form_started');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/collaboration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          profession_background: profession,
          building_interest: buildingInterest,
          message,
          company_url: companyUrl,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not submit your idea. Please try again.');
        return;
      }

      trackEvent('collaboration_form_submitted');
      setSuccess(
        data.message ||
          "Message received. Let's see where this takes us."
      );
      setName('');
      setEmail('');
      setProfession('');
      setBuildingInterest('');
      setMessage('');
    } catch {
      setError('Network error while submitting. Please check your connection and retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleStart}
      className="space-y-5 rounded-2xl border border-[#DFC8A8]/25 bg-[#2B251F]/90 p-6 sm:p-8"
      noValidate
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="collab-company-url">Company URL</label>
        <input
          id="collab-company-url"
          name="company_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyUrl}
          onChange={(e) => setCompanyUrl(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="collab-name"
            className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
          >
            Name <span className="text-[#DFC8A8]">*</span>
          </label>
          <input
            id="collab-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full min-h-[44px] rounded-xl border border-white/16 bg-[#1E1A16] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8] focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="collab-email"
            className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
          >
            Email <span className="text-[#DFC8A8]">*</span>
          </label>
          <input
            id="collab-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full min-h-[44px] rounded-xl border border-white/16 bg-[#1E1A16] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="collab-profession"
          className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
        >
          Profession / Background <span className="text-[#DFC8A8]">*</span>
        </label>
        <input
          id="collab-profession"
          name="profession_background"
          type="text"
          required
          value={profession}
          onChange={(e) => setProfession(e.target.value)}
          placeholder="e.g. Developer, Designer, Mechanical Engineer, Student, Founder, Researcher, Creative..."
          className="w-full min-h-[44px] rounded-xl border border-white/16 bg-[#1E1A16] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8] focus:outline-none"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="collab-interest"
          className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
        >
          What are you interested in building?{' '}
          <span className="text-[#DFC8A8]">*</span>
        </label>
        <textarea
          id="collab-interest"
          name="building_interest"
          required
          rows={3}
          value={buildingInterest}
          onChange={(e) => setBuildingInterest(e.target.value)}
          placeholder="Startup, AI experiment, hardware/robotics prototype, open-source tool, hackathon, or a problem worth solving..."
          className="w-full rounded-xl border border-white/16 bg-[#1E1A16] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8] focus:outline-none"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="collab-message"
          className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
        >
          Additional Notes (Optional)
        </label>
        <textarea
          id="collab-message"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Links, timeline, or anything else you'd like to share..."
          className="w-full rounded-xl border border-white/16 bg-[#1E1A16] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8] focus:outline-none"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#C88476]/45 bg-[#3B2520]/80 px-4 py-3 text-sm text-white"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-[#E6B8AE]" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-[#DFC8A8]/45 bg-[#3C362F]/80 px-4 py-3 text-sm text-white"
        >
          <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#DFC8A8]" />
          <span>{success}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="glass-pill inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border-[#DFC8A8]/45 bg-[#1E1A16]/90 px-7 py-3.5 font-mono-label text-xs font-medium uppercase tracking-[0.16em] text-white transition-[transform,border-color,background-color] duration-100 hover:border-[#DFC8A8] hover:bg-[#3C362F] active:scale-[0.97] disabled:opacity-50 cursor-pointer"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#DFC8A8]" />
        {submitting ? 'Connecting ideas...' : "Have an idea? Let's talk →"}
      </button>
    </form>
  );
}
