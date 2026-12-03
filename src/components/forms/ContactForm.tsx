'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { trackEvent } from '@/lib/analytics/track';

export function ContactForm() {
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
      className="space-y-5 rounded-2xl border border-white/16 bg-[#2B251F]/90 p-6 sm:p-8"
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
            Name <span className="text-[#DFC8A8]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-white/16 bg-[#1E1A16] px-4 py-3 text-sm text-white placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8] focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
          >
            Email <span className="text-[#DFC8A8]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-white/16 bg-[#1E1A16] px-4 py-3 text-sm text-white placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-subject"
            className="block font-mono-label text-xs uppercase tracking-[0.16em] text-white"
          >
            Subject <span className="text-[#DFC8A8]">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="What would you like to discuss?"
            className="w-full rounded-xl border border-white/16 bg-[#1E1A16] px-4 py-3 text-sm text-white placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8] focus:outline-none"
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
            className="w-full rounded-xl border border-white/16 bg-[#1E1A16] px-4 py-3 text-sm text-white focus:border-[#DFC8A8] focus:outline-none"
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
          Message <span className="text-[#DFC8A8]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the idea, role, or problem you have in mind..."
          className="w-full rounded-xl border border-white/16 bg-[#1E1A16] px-4 py-3 text-sm text-white placeholder:text-[#EAE7E1]/60 focus:border-[#DFC8A8] focus:outline-none"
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
        <Send className="h-3.5 w-3.5 text-[#DFC8A8]" />
        {submitting ? 'Connecting ideas...' : 'Send Message'}
      </button>
    </form>
  );
}
