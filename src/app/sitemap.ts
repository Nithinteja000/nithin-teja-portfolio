import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';
import {
  getPublishedCaseStudies,
  getPublishedProjects,
  getPublishedResearch,
} from '@/lib/data/portfolio';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, '');
  const [projects, research, caseStudies] = await Promise.all([
    getPublishedProjects(),
    getPublishedResearch(),
    getPublishedCaseStudies(),
  ]);

  const staticRoutes = [
    '/',
    '/about',
    '/projects',
    '/research',
    '/case-studies',
    '/services',
    '/skills',
    '/interests',
    '/collaboration',
    '/experience',
    '/education',
    '/process',
    '/contact',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: route === '/' ? `${baseUrl}/` : `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === '/' ? 'weekly' : 'monthly') as
      | 'weekly'
      | 'monthly',
    priority: route === '/' ? 1 : 0.8,
  }));

  const projectRoutes = projects
    .filter((p) => !p.noindex)
    .map((p) => ({
      url: `${baseUrl}/projects/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    }));

  const researchTopicSet = new Set<string>();
  const researchRoutes: MetadataRoute.Sitemap = [];

  for (const item of research) {
    if (item.noindex) continue;
    if (!researchTopicSet.has(item.topic_slug)) {
      researchTopicSet.add(item.topic_slug);
      researchRoutes.push({
        url: `${baseUrl}/research/${item.topic_slug}`,
        lastModified: new Date(item.updated_at),
        changeFrequency: 'weekly',
        priority: 0.75,
      });
    }
    researchRoutes.push({
      url: `${baseUrl}/research/${item.slug}`,
      lastModified: new Date(item.updated_at),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  const caseStudyRoutes = caseStudies
    .filter((c) => !c.noindex)
    .map((c) => ({
      url: `${baseUrl}/case-studies/${c.slug}`,
      lastModified: new Date(c.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    }));

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...researchRoutes,
    ...caseStudyRoutes,
  ];
}
