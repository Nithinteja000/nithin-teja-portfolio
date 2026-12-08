'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { trackEvent } from '@/lib/analytics/track';

interface ContactFormProps {
  theme?: 'default' | 'crimson';
}

export function ContactForm({ theme = 'default' }: ContactFormProps) {
  const isCrimson = theme === 'crimson';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [inquiryType, setInquiryType] = useState('Opportunity / Role');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          inquiry_type: inquiryType,
          message,
          website,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok || !data.ok) {
        setError(data.error || 'Unable to send your message. Please try again.');
        return;
      }

      trackEvent('contact_clicked', { channel: 'contact_form' });
      setSuccess(
        data.message ||
          "Message received. Let's see where this takes us."
      );
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setError('Network error while sending. Please check your connection and retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-5 rounded-2xl border p-5 sm:p-8 backdrop-blur-md ${
        isCrimson
          ? 'border-[#EF4444]/25 bg-[#11080A]/90 shadow-[0_24px_60px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]'
          : 'border-white/16 bg-[#2B251F]/90'
      }`}
      noValidate
    >
      {/* Honeypot field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
          >
            Name <span className={isCrimson ? 'text-[#EF4444]' : 'text-[#DFC8A8]'}>*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={`w-full min-h-[44px] rounded-xl border px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/45 focus:outline-none ${
              isCrimson
                ? 'border-white/15 bg-[#080506]/90 focus:border-[#EF4444]'
                : 'border-white/16 bg-[#1E1A16] placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8]'
            }`}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
          >
            Email <span className={isCrimson ? 'text-[#EF4444]' : 'text-[#DFC8A8]'}>*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={`w-full min-h-[44px] rounded-xl border px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/45 focus:outline-none ${
              isCrimson
                ? 'border-white/15 bg-[#080506]/90 focus:border-[#EF4444]'
                : 'border-white/16 bg-[#1E1A16] placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8]'
            }`}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-subject"
            className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
          >
            Subject <span className={isCrimson ? 'text-[#EF4444]' : 'text-[#DFC8A8]'}>*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="What would you like to discuss?"
            className={`w-full min-h-[44px] rounded-xl border px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/45 focus:outline-none ${
              isCrimson
                ? 'border-white/15 bg-[#080506]/90 focus:border-[#EF4444]'
                : 'border-white/16 bg-[#1E1A16] placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8]'
            }`}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-type"
            className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
          >
            Inquiry Type (Optional)
          </label>
          <select
            id="contact-type"
            name="inquiry_type"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className={`w-full min-h-[44px] rounded-xl border px-4 py-3 text-base sm:text-sm text-white focus:outline-none ${
              isCrimson
                ? 'border-white/15 bg-[#080506]/90 focus:border-[#EF4444]'
                : 'border-white/16 bg-[#1E1A16] focus:border-[#DFC8A8]'
            }`}
          >
            <option value="Opportunity / Role">Opportunity / Role</option>
            <option value="Product / Service Inquiry">Product / Service Inquiry</option>
            <option value="Collaboration Idea">Collaboration Idea</option>
            <option value="Research Discussion">Research Discussion</option>
            <option value="General Conversation">General Conversation</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
        >
          Message <span className={isCrimson ? 'text-[#EF4444]' : 'text-[#DFC8A8]'}>*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the idea, role, or problem you have in mind..."
          className={`w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/45 focus:outline-none ${
            isCrimson
              ? 'border-white/15 bg-[#080506]/90 focus:border-[#EF4444]'
              : 'border-white/16 bg-[#1E1A16] placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8]'
          }`}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#EF4444]/45 bg-[#2A0D10]/85 px-4 py-3 text-sm text-white"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-[#FCA5A5]" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm text-white ${
            isCrimson
              ? 'border-white/25 bg-[#1B0D10]/90'
              : 'border-[#DFC8A8]/45 bg-[#3C362F]/80'
          }`}
        >
          <CheckCircle2
            className={`h-4 w-4 mt-0.5 shrink-0 ${
              isCrimson ? 'text-[#EF4444]' : 'text-[#DFC8A8]'
            }`}
          />
          <span>{success}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={`inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-mono-label text-xs font-medium uppercase tracking-[0.16em] text-white transition-[transform,border-color,background-color,box-shadow] duration-150 active:scale-[0.97] disabled:opacity-50 cursor-pointer ${
          isCrimson
            ? 'border border-[#F87171]/45 bg-gradient-to-r from-[#DC2626] to-[#B91C1C] shadow-[0_10px_28px_rgba(220,38,38,0.34)] hover:from-[#EF4444] hover:to-[#DC2626]'
            : 'glass-pill border-[#DFC8A8]/45 bg-[#1E1A16]/90 hover:border-[#DFC8A8] hover:bg-[#3C362F]'
        }`}
      >
        <Send className={`h-3.5 w-3.5 ${isCrimson ? 'text-white' : 'text-[#DFC8A8]'}`} />
        {submitting ? 'Connecting ideas...' : 'Send Message'}
      </button>
    </form>
  );
}
