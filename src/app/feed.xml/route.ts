import { NextResponse } from 'next/server';
import { getPublishedResearch } from '@/lib/data/portfolio';
import { SITE_CONFIG } from '@/config/site';

export const revalidate = 300;

function escapeXml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export async function GET() {
  const articles = await getPublishedResearch();
  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, '');

  const itemsXml = articles
    .map((item) => {
      const link = `${baseUrl}/research/${item.slug}`;
      const pubDate = new Date(
        item.published_at || item.updated_at
      ).toUTCString();
      return `
    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(item.summary)}</description>
      <category>${escapeXml(item.topic)}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_CONFIG.fullName)} — Research &amp; Exploration</title>
    <link>${escapeXml(`${baseUrl}/research`)}</link>
    <description>${escapeXml(SITE_CONFIG.seo.homeDescription)}</description>
    <language>en-in</language>
    <atom:link href="${escapeXml(`${baseUrl}/feed.xml`)}" rel="self" type="application/rss+xml"/>${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
