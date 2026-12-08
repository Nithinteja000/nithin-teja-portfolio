'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Copy, Trash2, Upload } from 'lucide-react';
import { notifyCmsContentUpdated } from '@/lib/realtime/cms-sync';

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
  const router = useRouter();
  const [assets, setAssets] = useState(initialAssets);
  const [file, setFile] = useState<File | null>(null);
  const [altText, setAltText] = useState('');
  const [assetKind, setAssetKind] = useState<'image' | 'resume'>('image');
  const [uploading, setUploading] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setFeedback(null);
    setIsError(false);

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
        setIsError(true);
        setFeedback(json.error || 'Upload failed.');
        return;
      }
      setAssets([json.data, ...assets]);
      setFile(null);
      setAltText('');
      setFeedback(
        assetKind === 'resume'
          ? 'Resume PDF uploaded, linked to Contact & Profile, and cache refreshed!'
          : 'Media uploaded cleanly. Copy its URL below to embed in any project or research page.'
      );
      notifyCmsContentUpdated('media_assets');
      router.refresh();
    } finally {
      setUploading(false);
    }
  };

  const handleCopyUrl = async (asset: MediaAssetRow) => {
    try {
      await navigator.clipboard.writeText(asset.public_url);
      setCopiedId(asset.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setFeedback('Could not copy automatically — select the URL manually.');
    }
  };

  const handleDelete = async (id: string) => {
    setIsError(false);
    const res = await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setAssets(assets.filter((a) => a.id !== id));
      setConfirmDeleteId(null);
      setFeedback('Asset deleted from storage and database.');
      notifyCmsContentUpdated('media_assets');
      router.refresh();
    } else {
      setIsError(true);
      setConfirmDeleteId(null);
      setFeedback('Failed to delete asset.');
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleUpload}
        className="space-y-4 rounded-2xl border border-white/14 bg-[#2B251F]/90 p-6"
      >
        <h2 className="font-display text-xl font-medium text-white">
          Upload Image or Resume PDF
        </h2>

        <div className="grid gap-4 sm:grid-cols-3">
          <select
            value={assetKind}
            onChange={(e) => setAssetKind(e.target.value as 'image' | 'resume')}
            className="rounded-xl border border-white/18 bg-[#1E1A16] px-3.5 py-2.5 text-sm text-white focus:border-[#DFC8A8] focus:outline-none"
          >
            <option value="image">Portfolio Image (WebP/PNG/JPEG/AVIF)</option>
            <option value="resume">Resume PDF (Updates Live Site)</option>
          </select>

          <input
            type="text"
            placeholder="Descriptive alt text (SEO)"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            className="rounded-xl border border-white/18 bg-[#1E1A16] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#DFC8A8] focus:outline-none"
          />

          <input
            type="file"
            accept="image/webp,image/png,image/jpeg,image/avif,application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="text-xs text-[#EAE7E1]"
          />
        </div>

        {feedback && (
          <p
            className={`rounded-xl border px-4 py-2 text-xs ${
              isError
                ? 'border-red-400/50 bg-red-950/50 text-red-200'
                : 'border-[#DFC8A8]/45 bg-[#1E1A16] text-white'
            }`}
          >
            {feedback}
          </p>
        )}

        <button
          type="submit"
          disabled={!file || uploading}
          className="inline-flex items-center gap-2 rounded-full bg-[#DFC8A8] px-5 py-2.5 font-mono-label text-xs font-semibold uppercase tracking-wider text-[#1E1A16] hover:bg-white disabled:opacity-50 cursor-pointer"
        >
          <Upload className="h-3.5 w-3.5" />
          {uploading ? 'Uploading...' : 'Upload Asset'}
        </button>
      </form>

      <div className="space-y-3">
        {assets.length === 0 ? (
          <p className="text-sm text-[#EAE7E1]">No uploaded media assets yet.</p>
        ) : (
          assets.map((asset) => {
            const confirming = confirmDeleteId === asset.id;
            return (
              <div
                key={asset.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/14 bg-[#2B251F]/80 p-4 text-xs"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <p className="font-semibold text-white">{asset.filename}</p>
                  <p className="font-mono-label text-[#DFC8A8]">
                    {asset.asset_kind} · {asset.mime_type}
                  </p>
                  <p className="text-[#EAE7E1] break-all">{asset.public_url}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(asset)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 font-mono-label text-[10px] uppercase text-white hover:border-[#DFC8A8] cursor-pointer"
                  >
                    {copiedId === asset.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#DFC8A8]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy URL
                      </>
                    )}
                  </button>
                  {confirming ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleDelete(asset.id)}
                        className="rounded-lg border border-red-400/60 bg-red-600/80 px-2.5 py-1.5 font-mono-label text-[10px] uppercase text-white cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-lg border border-white/20 px-2.5 py-1.5 font-mono-label text-[10px] uppercase text-[#EAE7E1] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(asset.id)}
                      aria-label={`Delete ${asset.filename}`}
                      className="rounded-lg border border-red-400/35 p-2 text-red-200 hover:bg-red-500/20 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
