'use client';

import { SITE_CONFIG } from '@/config/site';

interface SeoSnippetPreviewProps {
  title: string;
  description: string;
  path: string;
}

export function SeoSnippetPreview({
  title,
  description,
  path,
}: SeoSnippetPreviewProps) {
  const url = `${SITE_CONFIG.url.replace(/\/+$/, '')}${path}`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0A0A0D] p-4 space-y-1">
      <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#00D9FF] mb-2">
        SEARCH SNIPPET PREVIEW
      </p>
      <p className="text-xs text-[#9C9CA8] truncate">{url}</p>
      <p className="text-base font-medium text-[#8ab4f8] line-clamp-1">
        {title || 'Untitled Page'}
      </p>
      <p className="text-xs text-[#9C9CA8] line-clamp-2">
        {description || 'Add a concise meta description (120–160 characters).'}
      </p>
    </div>
  );
}
