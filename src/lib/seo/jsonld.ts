import { SITE_CONFIG } from '@/config/site';
import type { ProjectItem, ResearchItem } from '@/types/database';

const BASE_URL = SITE_CONFIG.url.replace(/\/+$/, '');

export function buildPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: SITE_CONFIG.fullName,
    alternateName: [SITE_CONFIG.legalName, SITE_CONFIG.brandName, SITE_CONFIG.domain],
    url: `${BASE_URL}/`,
    mainEntityOfPage: `${BASE_URL}/`,
    jobTitle: 'Product Builder and Technology Explorer',
    description: SITE_CONFIG.seo.homeDescription,
    email: `mailto:${SITE_CONFIG.contact.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressCountry: 'IN',
    },
    sameAs: [
      SITE_CONFIG.contact.linkedinUrl,
      SITE_CONFIG.contact.githubUrl,
      SITE_CONFIG.contact.instagramUrl,
    ],
  };
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    name: SITE_CONFIG.fullName,
    alternateName: [SITE_CONFIG.brandName, SITE_CONFIG.domain],
    url: `${BASE_URL}/`,
    description: SITE_CONFIG.seo.homeDescription,
    publisher: {
      '@id': `${BASE_URL}/#person`,
    },
  };
}

export function buildSoftwareApplicationJsonLd(project: ProjectItem) {
  const isMusic = project.slug === 'syncmusic';
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    description: project.short_description,
    applicationCategory: isMusic ? 'MultimediaApplication' : 'AI Software',
    operatingSystem: 'Web',
    url: `${BASE_URL}/projects/${project.slug}`,
    author: {
      '@type': 'Person',
      name: SITE_CONFIG.fullName,
      url: `${BASE_URL}/`,
    },
  };
}

export function buildArticleJsonLd(article: ResearchItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    author: {
      '@type': 'Person',
      name: SITE_CONFIG.fullName,
      url: `${BASE_URL}/`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/research/${article.slug}`,
    },
    datePublished: article.published_at || article.updated_at,
    dateModified: article.updated_at,
    image: article.og_image_url || `${BASE_URL}/opengraph-image`,
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${BASE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}
