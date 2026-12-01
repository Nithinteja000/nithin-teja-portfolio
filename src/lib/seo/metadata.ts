import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/config/site';

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImageUrl?: string | null;
  canonicalOverride?: string | null;
  noindex?: boolean;
  keywords?: string[];
  type?: 'website' | 'article';
  publishedTime?: string | null;
  modifiedTime?: string | null;
}

export function buildCanonicalUrl(path: string, override?: string | null): string {
  if (override && override.startsWith('http')) {
    return override.replace(/\/+$/, '');
  }
  const base = SITE_CONFIG.url.replace(/\/+$/, '');
  if (!path || path === '/') return base;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath.replace(/\/+$/, '')}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogImageUrl,
  canonicalOverride,
  noindex = false,
  keywords,
  type = 'website',
  publishedTime,
  modifiedTime,
}: PageSeoOptions): Metadata {
  const canonical = buildCanonicalUrl(path, canonicalOverride);
  const resolvedOgImage =
    ogImageUrl || `${SITE_CONFIG.url.replace(/\/+$/, '')}/opengraph-image`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    robots: noindex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      title: ogTitle || title,
      description: ogDescription || description,
      url: canonical,
      siteName: SITE_CONFIG.brandName,
      locale: 'en_IN',
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: resolvedOgImage,
          width: 1200,
          height: 630,
          alt: ogTitle || title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle || title,
      description: ogDescription || description,
      images: [resolvedOgImage],
    },
  };
}
