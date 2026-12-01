'use client';

import { useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { SeoSnippetPreview } from '@/components/admin/SeoSnippetPreview';

interface FieldSpec {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox';
  options?: string[];
  required?: boolean;
}

interface AdminCollectionManagerProps {
  table: string;
  title: string;
  basePath: string;
  initialRecords: Array<Record<string, unknown>>;
  fields: FieldSpec[];
  hasSeo?: boolean;
}

export function AdminCollectionManager({
  table,
  title,
  basePath,
  initialRecords,
  fields,
  hasSeo = true,
}: AdminCollectionManagerProps) {
  const [records, setRecords] = useState(initialRecords);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const startNew = () => {
    const empty: Record<string, unknown> = { status: 'draft' };
    fields.forEach((f) => {
      empty[f.key] = f.type === 'checkbox' ? false : '';
    });
    setEditingId('NEW');
    setFormState(empty);
    setFeedback(null);
  };

  const startEdit = (record: Record<string, unknown>) => {
    setEditingId(String(record.id));
    setFormState({ ...record });
    setFeedback(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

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
      setFeedback('Saved and recorded in audit log.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(
      `/api/admin/content?table=${encodeURIComponent(table)}&id=${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    );
    if (res.ok) {
      setRecords(records.filter((r) => r.id !== id));
      setFeedback('Record deleted.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#E8E8EB]">
          {title}
        </h1>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 rounded-full bg-[#5B32E8] px-5 py-2.5 font-mono-label text-xs uppercase tracking-wider text-white"
        >
          <Plus className="h-3.5 w-3.5" /> Add New
        </button>
      </div>

      {feedback && (
        <p className="rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-4 py-2.5 text-xs text-[#E8E8EB]">
          {feedback}
        </p>
      )}

      {editingId && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-[#00D9FF]/40 bg-[#17171F] p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div
                key={field.key}
                className={field.type === 'textarea' ? 'sm:col-span-2' : ''}
              >
                <label className="block font-mono-label text-[11px] uppercase tracking-wider text-[#E8E8EB] mb-1.5">
                  {field.label}
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    rows={3}
                    required={field.required}
                    value={String(formState[field.key] ?? '')}
                    onChange={(e) =>
                      setFormState({ ...formState, [field.key]: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-[#E8E8EB]"
                  />
                ) : field.type === 'select' ? (
                  <select
                    value={String(formState[field.key] ?? '')}
                    onChange={(e) =>
                      setFormState({ ...formState, [field.key]: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-[#E8E8EB]"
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
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        [field.key]: e.target.checked,
                      })
                    }
                    className="h-4 w-4 accent-[#00D9FF]"
                  />
                ) : (
                  <input
                    type="text"
                    required={field.required}
                    value={String(formState[field.key] ?? '')}
                    onChange={(e) =>
                      setFormState({ ...formState, [field.key]: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-[#E8E8EB]"
                  />
                )}
              </div>
            ))}

            <div>
              <label className="block font-mono-label text-[11px] uppercase tracking-wider text-[#E8E8EB] mb-1.5">
                Publish Status
              </label>
              <select
                value={String(formState.status ?? 'draft')}
                onChange={(e) =>
                  setFormState({ ...formState, status: e.target.value })
                }
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-[#E8E8EB]"
              >
                <option value="draft">draft</option>
                <option value="published">published</option>
                <option value="unpublished">unpublished</option>
                <option value="scheduled">scheduled</option>
              </select>
            </div>
          </div>

          {hasSeo && (
            <div className="space-y-4 border-t border-white/10 pt-4">
              <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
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
                  className="rounded-xl border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-[#E8E8EB]"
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
                  className="rounded-xl border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-[#E8E8EB]"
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
              className="inline-flex items-center gap-2 rounded-full bg-[#D9FF57] px-5 py-2.5 font-mono-label text-xs font-semibold uppercase tracking-wider text-[#0A0A0D]"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? 'Saving...' : 'Save Record'}
            </button>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="rounded-full border border-white/15 px-5 py-2.5 font-mono-label text-xs uppercase text-[#9C9CA8]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Existing Records List */}
      <div className="space-y-3">
        {records.map((rec) => {
          const id = String(rec.id);
          const heading = String(
            rec.title || rec.role || rec.name || rec.level || id
          );
          const status = String(rec.status || 'draft');
          return (
            <div
              key={id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#17171F]/80 p-4"
            >
              <div>
                <p className="font-display text-lg font-bold text-[#E8E8EB]">
                  {heading}
                </p>
                <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#00D9FF]">
                  Status: {status}
                  {rec.slug ? ` · /${String(rec.slug)}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(rec)}
                  className="rounded-lg border border-white/15 px-3 py-1.5 font-mono-label text-xs uppercase text-[#E8E8EB] hover:border-[#00D9FF]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(id)}
                  aria-label={`Delete ${heading}`}
                  className="rounded-lg border border-red-500/30 p-1.5 text-red-300 hover:bg-red-500/15"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
