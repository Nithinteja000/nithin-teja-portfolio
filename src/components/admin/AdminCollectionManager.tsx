'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Save, Trash2 } from 'lucide-react';
import { SeoSnippetPreview } from '@/components/admin/SeoSnippetPreview';
import { notifyCmsContentUpdated } from '@/lib/realtime/cms-sync';

export interface FieldSpec {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'tags';
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

interface AdminCollectionManagerProps {
  table: string;
  title: string;
  basePath: string;
  initialRecords: Array<Record<string, unknown>>;
  fields: FieldSpec[];
  hasSeo?: boolean;
  allowCreate?: boolean;
  allowDelete?: boolean;
}

function toSlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function AdminCollectionManager({
  table,
  title,
  basePath,
  initialRecords,
  fields,
  hasSeo = true,
  allowCreate = true,
  allowDelete = true,
}: AdminCollectionManagerProps) {
  const router = useRouter();
  const [records, setRecords] = useState(initialRecords);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const startNew = () => {
    const empty: Record<string, unknown> = { status: 'draft' };
    fields.forEach((f) => {
      empty[f.key] = f.type === 'checkbox' ? false : f.type === 'select' ? (f.options?.[0] ?? '') : '';
    });
    setEditingId('NEW');
    setConfirmDeleteId(null);
    setFormState(empty);
    setFeedback(null);
    setIsError(false);
  };

  const startEdit = (record: Record<string, unknown>) => {
    const hydrated: Record<string, unknown> = { ...record };
    fields.forEach((f) => {
      if (f.type === 'tags' && Array.isArray(hydrated[f.key])) {
        hydrated[f.key] = (hydrated[f.key] as unknown[]).join(', ');
      }
    });
    setEditingId(String(record.id));
    setConfirmDeleteId(null);
    setFormState(hydrated);
    setFeedback(null);
    setIsError(false);
  };

  const handleFieldChange = (field: FieldSpec, value: unknown) => {
    setFormState((prev) => {
      const next = { ...prev, [field.key]: value };
      if (
        editingId === 'NEW' &&
        (field.key === 'title' || field.key === 'name') &&
        !String(prev.slug || '').trim() &&
        fields.some((f) => f.key === 'slug')
      ) {
        next.slug = toSlug(String(value || ''));
      }
      if (
        editingId === 'NEW' &&
        field.key === 'topic' &&
        !String(prev.topic_slug || '').trim() &&
        fields.some((f) => f.key === 'topic_slug')
      ) {
        next.topic_slug = toSlug(String(value || ''));
      }
      return next;
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    setIsError(false);

    try {
      const isNew = editingId === 'NEW';
      const method = isNew ? 'POST' : 'PATCH';
      const payload = { ...formState };
      delete payload.id;
      delete payload.created_at;
      delete payload.updated_at;

      const res = await fetch('/api/admin/content', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          isNew ? { table, payload } : { table, id: editingId, payload }
        ),
      });
      const json = (await res.json()) as {
        data?: Record<string, unknown>;
        error?: string;
      };

      if (!res.ok || !json.data) {
        setIsError(true);
        setFeedback(json.error || 'Failed to save changes.');
        return;
      }

      if (isNew) {
        setRecords([json.data, ...records]);
      } else {
        setRecords(
          records.map((r) => (r.id === editingId ? json.data! : r))
        );
      }
      setEditingId(null);
      setFeedback('Saved, cache refreshed cleanly, and recorded in audit log.');
      notifyCmsContentUpdated(table);
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setIsError(false);
    const res = await fetch(
      `/api/admin/content?table=${encodeURIComponent(table)}&id=${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    );
    const json = (await res.json().catch(() => ({}))) as { error?: string };
    if (res.ok) {
      setRecords(records.filter((r) => r.id !== id));
      setConfirmDeleteId(null);
      setFeedback('Record deleted and live site cache refreshed.');
      notifyCmsContentUpdated(table);
      router.refresh();
    } else {
      setIsError(true);
      setConfirmDeleteId(null);
      setFeedback(json.error || 'Unable to delete record.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-2xl sm:text-3xl font-medium text-white">
          {title}
        </h1>
        {allowCreate && (
          <button
            type="button"
            onClick={startNew}
            className="inline-flex items-center gap-2 rounded-full border border-[#DFC8A8]/55 bg-[#2B251F] px-5 py-2.5 font-mono-label text-xs uppercase tracking-wider text-white hover:border-[#DFC8A8] hover:bg-[#3C362F] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> Add New
          </button>
        )}
      </div>

      {feedback && (
        <p
          className={`rounded-xl border px-4 py-2.5 text-xs ${
            isError
              ? 'border-red-400/50 bg-red-950/50 text-red-200'
              : 'border-[#DFC8A8]/45 bg-[#2B251F] text-white'
          }`}
        >
          {feedback}
        </p>
      )}

      {editingId && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-[#DFC8A8]/45 bg-[#2B251F]/90 p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div
                key={field.key}
                className={field.type === 'textarea' ? 'sm:col-span-2' : ''}
              >
                <label className="block font-mono-label text-[11px] uppercase tracking-wider text-white mb-1.5">
                  {field.label}
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    rows={3}
                    required={field.required}
                    placeholder={field.placeholder}
                    value={String(formState[field.key] ?? '')}
                    onChange={(e) => handleFieldChange(field, e.target.value)}
                    className="w-full rounded-xl border border-white/18 bg-[#1E1A16] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#DFC8A8] focus:outline-none"
                  />
                ) : field.type === 'select' ? (
                  <select
                    value={String(formState[field.key] ?? '')}
                    onChange={(e) => handleFieldChange(field, e.target.value)}
                    className="w-full rounded-xl border border-white/18 bg-[#1E1A16] px-3.5 py-2.5 text-sm text-white focus:border-[#DFC8A8] focus:outline-none"
                  >
                    {(field.options || []).map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'checkbox' ? (
                  <input
                    type="checkbox"
                    checked={Boolean(formState[field.key])}
                    onChange={(e) => handleFieldChange(field, e.target.checked)}
                    className="h-4 w-4 accent-[#DFC8A8]"
                  />
                ) : (
                  <input
                    type="text"
                    required={field.required}
                    placeholder={field.placeholder}
                    value={String(formState[field.key] ?? '')}
                    onChange={(e) => handleFieldChange(field, e.target.value)}
                    className="w-full rounded-xl border border-white/18 bg-[#1E1A16] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#DFC8A8] focus:outline-none"
                  />
                )}
              </div>
            ))}

            <div>
              <label className="block font-mono-label text-[11px] uppercase tracking-wider text-white mb-1.5">
                Publish Status
              </label>
              <select
                value={String(formState.status ?? 'draft')}
                onChange={(e) =>
                  setFormState({ ...formState, status: e.target.value })
                }
                className="w-full rounded-xl border border-white/18 bg-[#1E1A16] px-3.5 py-2.5 text-sm text-white focus:border-[#DFC8A8] focus:outline-none"
              >
                <option value="draft">draft</option>
                <option value="published">published</option>
                <option value="unpublished">unpublished</option>
                <option value="scheduled">scheduled</option>
              </select>
            </div>
          </div>

          {hasSeo && (
            <div className="space-y-4 border-t border-white/12 pt-4">
              <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#DFC8A8]">
                SEO METADATA
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="SEO Title"
                  value={String(formState.seo_title ?? '')}
                  onChange={(e) =>
                    setFormState({ ...formState, seo_title: e.target.value })
                  }
                  className="rounded-xl border border-white/18 bg-[#1E1A16] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#DFC8A8] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="SEO Meta Description"
                  value={String(formState.seo_description ?? '')}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      seo_description: e.target.value,
                    })
                  }
                  className="rounded-xl border border-white/18 bg-[#1E1A16] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#DFC8A8] focus:outline-none"
                />
              </div>
              <SeoSnippetPreview
                title={String(
                  formState.seo_title || formState.title || 'Untitled'
                )}
                description={String(
                  formState.seo_description ||
                    formState.short_description ||
                    formState.summary ||
                    ''
                )}
                path={`${basePath}/${String(formState.slug || '')}`}
              />
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-[#DFC8A8] px-5 py-2.5 font-mono-label text-xs font-semibold uppercase tracking-wider text-[#1E1A16] hover:bg-white cursor-pointer disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? 'Saving...' : 'Save Record'}
            </button>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="rounded-full border border-white/20 px-5 py-2.5 font-mono-label text-xs uppercase text-[#EAE7E1] hover:border-white cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Existing Records List */}
      <div className="space-y-3">
        {records.length === 0 ? (
          <div className="rounded-xl border border-white/12 bg-[#2B251F]/60 p-5 text-sm text-[#EAE7E1]">
            No records in database yet for {title}. Add one above or sync starter data from the Dashboard.
          </div>
        ) : (
          records.map((rec) => {
            const id = String(rec.id);
            const heading = String(
              rec.title || rec.role || rec.name || rec.level || rec.full_name || rec.site_name || rec.email || id
            );
            const status = String(rec.status || 'draft');
            const confirming = confirmDeleteId === id;
            return (
              <div
                key={id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/14 bg-[#2B251F]/80 p-4"
              >
                <div>
                  <p className="font-display text-lg font-medium text-white">
                    {heading}
                  </p>
                  <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#DFC8A8]">
                    Status: {status}
                    {rec.slug ? ` · /${String(rec.slug)}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(rec)}
                    className="rounded-lg border border-white/20 px-3 py-1.5 font-mono-label text-xs uppercase text-white hover:border-[#DFC8A8] cursor-pointer"
                  >
                    Edit
                  </button>
                  {allowDelete &&
                    (confirming ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleDelete(id)}
                          className="rounded-lg border border-red-400/60 bg-red-600/80 px-2.5 py-1.5 font-mono-label text-[10px] uppercase text-white hover:bg-red-600 cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg border border-white/20 px-2.5 py-1.5 font-mono-label text-[10px] uppercase text-[#EAE7E1] cursor-pointer"
                        >
                          Keep
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(id)}
                        aria-label={`Delete ${heading}`}
                        className="rounded-lg border border-red-400/35 p-1.5 text-red-200 hover:bg-red-500/20 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
