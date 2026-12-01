'use client';

import { useState } from 'react';
import { Trash2, Upload } from 'lucide-react';

interface MediaAssetRow {
  id: string;
  filename: string;
  public_url: string;
  mime_type: string;
  alt_text: string;
  asset_kind: string;
}

export function AdminMediaManager({
  initialAssets,
}: {
  initialAssets: MediaAssetRow[];
}) {
  const [assets, setAssets] = useState(initialAssets);
  const [file, setFile] = useState<File | null>(null);
  const [altText, setAltText] = useState('');
  const [assetKind, setAssetKind] = useState<'image' | 'resume'>('image');
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setFeedback(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('alt_text', altText);
    formData.append('asset_kind', assetKind);

    try {
      const res = await fetch('/api/admin/media', {
        method: 'POST',
        body: formData,
      });
      const json = (await res.json()) as {
        data?: MediaAssetRow;
        error?: string;
      };
      if (!res.ok || !json.data) {
        setFeedback(json.error || 'Upload failed.');
        return;
      }
      setAssets([json.data, ...assets]);
      setFile(null);
      setAltText('');
      setFeedback(
        assetKind === 'resume'
          ? 'Resume PDF uploaded and linked to Contact & Profile!'
          : 'Media uploaded cleanly.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setAssets(assets.filter((a) => a.id !== id));
      setFeedback('Asset deleted.');
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleUpload}
        className="space-y-4 rounded-2xl border border-white/10 bg-[#17171F]/85 p-6"
      >
        <h2 className="font-display text-xl font-bold text-[#E8E8EB]">
          Upload Image or Resume PDF
        </h2>

        <div className="grid gap-4 sm:grid-cols-3">
          <select
            value={assetKind}
            onChange={(e) => setAssetKind(e.target.value as 'image' | 'resume')}
            className="rounded-xl border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-[#E8E8EB]"
          >
            <option value="image">Portfolio Image (WebP/PNG/JPEG/AVIF)</option>
            <option value="resume">Resume PDF (Updates Live Site)</option>
          </select>

          <input
            type="text"
            placeholder="Descriptive alt text (SEO)"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-[#E8E8EB]"
          />

          <input
            type="file"
            accept="image/webp,image/png,image/jpeg,image/avif,application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="text-xs text-[#9C9CA8]"
          />
        </div>

        {feedback && (
          <p className="rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-4 py-2 text-xs text-[#E8E8EB]">
            {feedback}
          </p>
        )}

        <button
          type="submit"
          disabled={!file || uploading}
          className="inline-flex items-center gap-2 rounded-full bg-[#5B32E8] px-5 py-2.5 font-mono-label text-xs uppercase tracking-wider text-white disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" />
          {uploading ? 'Uploading...' : 'Upload Asset'}
        </button>
      </form>

      <div className="space-y-3">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#17171F]/80 p-4 text-xs"
          >
            <div className="space-y-1">
              <p className="font-semibold text-[#E8E8EB]">{asset.filename}</p>
              <p className="font-mono-label text-[#00D9FF]">
                {asset.asset_kind} · {asset.mime_type}
              </p>
              <p className="text-[#9C9CA8] break-all">{asset.public_url}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(asset.id)}
              aria-label={`Delete ${asset.filename}`}
              className="rounded-lg border border-red-500/30 p-2 text-red-300 hover:bg-red-500/15"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
