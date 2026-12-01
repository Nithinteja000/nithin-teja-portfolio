'use client';

import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import type {
  CollaborationSubmission,
  ContactSubmission,
  EmailDeliveryLog,
  SubmissionStatus,
} from '@/types/database';

interface AdminSubmissionsManagerProps {
  initialCollaborations: CollaborationSubmission[];
  initialContacts: ContactSubmission[];
  initialEmailLogs: EmailDeliveryLog[];
}

export function AdminSubmissionsManager({
  initialCollaborations,
  initialContacts,
  initialEmailLogs,
}: AdminSubmissionsManagerProps) {
  const [collabs, setCollabs] = useState(initialCollaborations);
  const [contacts, setContacts] = useState(initialContacts);
  const [message, setMessage] = useState<string | null>(null);

  const updateStatus = async (
    type: 'collaboration' | 'contact',
    id: string,
    submission_status: SubmissionStatus
  ) => {
    setMessage(null);
    const res = await fetch('/api/admin/submissions', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, id, submission_status }),
    });
    if (res.ok) {
      if (type === 'collaboration') {
        setCollabs(
          collabs.map((c) => (c.id === id ? { ...c, submission_status } : c))
        );
      } else {
        setContacts(
          contacts.map((c) => (c.id === id ? { ...c, submission_status } : c))
        );
      }
      setMessage('Submission status updated.');
    }
  };

  const retryEmail = async (type: 'collaboration' | 'contact', id: string) => {
    setMessage(null);
    const res = await fetch('/api/admin/submissions', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, id, retryEmail: true }),
    });
    const json = (await res.json()) as { emailStatus?: string; error?: string };
    setMessage(
      res.ok
        ? `Email notification retry result: ${json.emailStatus}`
        : json.error || 'Retry failed.'
    );
  };

  return (
    <div className="space-y-10">
      {message && (
        <p className="rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-4 py-2.5 text-xs text-[#E8E8EB]">
          {message}
        </p>
      )}

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#E8E8EB]">
          Collaboration Submissions ({collabs.length})
        </h2>
        {collabs.length === 0 ? (
          <p className="text-sm text-[#9C9CA8]">No collaboration submissions yet.</p>
        ) : (
          <div className="space-y-3">
            {collabs.map((sub) => (
              <div
                key={sub.id}
                className="rounded-xl border border-white/10 bg-[#17171F]/80 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold text-[#E8E8EB]">
                      {sub.name}{' '}
                      <span className="text-xs font-normal text-[#00D9FF]">
                        ({sub.email})
                      </span>
                    </p>
                    <p className="font-mono-label text-xs text-[#9C9CA8]">
                      Background: {sub.profession_background}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label={`Status for ${sub.name}`}
                      value={sub.submission_status}
                      onChange={(e) =>
                        updateStatus(
                          'collaboration',
                          sub.id,
                          e.target.value as SubmissionStatus
                        )
                      }
                      className="rounded-lg border border-white/15 bg-[#0A0A0D] px-3 py-1.5 text-xs text-[#E8E8EB]"
                    >
                      <option value="new">new</option>
                      <option value="reviewed">reviewed</option>
                      <option value="contacted">contacted</option>
                      <option value="closed">closed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => retryEmail('collaboration', sub.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 font-mono-label text-[11px] uppercase text-[#9C9CA8] hover:text-[#00D9FF]"
                    >
                      <RefreshCw className="h-3 w-3" /> Retry Email
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[#E8E8EB]/90">
                  {sub.building_interest}
                </p>
                {sub.message && (
                  <p className="text-xs text-[#9C9CA8]">{sub.message}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#E8E8EB]">
          Contact Messages ({contacts.length})
        </h2>
        {contacts.length === 0 ? (
          <p className="text-sm text-[#9C9CA8]">No contact messages yet.</p>
        ) : (
          <div className="space-y-3">
            {contacts.map((msg) => (
              <div
                key={msg.id}
                className="rounded-xl border border-white/10 bg-[#17171F]/80 p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold text-[#E8E8EB]">
                      {msg.subject}
                    </p>
                    <p className="text-xs text-[#9C9CA8]">
                      {msg.name} ({msg.email})
                    </p>
                  </div>
                  <select
                    aria-label={`Status for ${msg.subject}`}
                    value={msg.submission_status}
                    onChange={(e) =>
                      updateStatus(
                        'contact',
                        msg.id,
                        e.target.value as SubmissionStatus
                      )
                    }
                    className="rounded-lg border border-white/15 bg-[#0A0A0D] px-3 py-1.5 text-xs text-[#E8E8EB]"
                  >
                    <option value="new">new</option>
                    <option value="reviewed">reviewed</option>
                    <option value="contacted">contacted</option>
                    <option value="closed">closed</option>
                  </select>
                </div>
                <p className="text-sm text-[#E8E8EB]/90">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#E8E8EB]">
          Email Delivery Log ({initialEmailLogs.length})
        </h2>
        <div className="space-y-2">
          {initialEmailLogs.slice(0, 15).map((log) => (
            <div
              key={log.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#0A0A0D] px-4 py-2.5 text-xs"
            >
              <span className="text-[#E8E8EB]">
                {log.submission_type} · {log.recipient}
              </span>
              <span className="font-mono-label text-[#00D9FF]">
                {log.delivery_status}
                {log.last_error ? ` (${log.last_error})` : ''}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
