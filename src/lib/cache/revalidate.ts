import { revalidatePath } from 'next/cache';

const TABLE_ROUTE_MAP: Record<string, string[]> = {
  profile: ['/', '/about', '/contact'],
  projects: ['/', '/projects', '/sitemap.xml'],
  research: ['/', '/research', '/sitemap.xml', '/feed.xml'],
  case_studies: ['/', '/case-studies', '/sitemap.xml'],
  experience: ['/', '/experience', '/about'],
  education: ['/', '/education', '/about'],
  skills: ['/', '/skills'],
  interests: ['/', '/interests'],
  services: ['/', '/services'],
  contact_settings: ['/', '/contact', '/collaboration', '/privacy'],
  site_settings: ['/', '/sitemap.xml', '/robots.txt'],
  media_assets: ['/', '/about', '/contact', '/projects', '/research', '/case-studies'],
};

/**
 * Immediately invalidates Next.js full-route and dynamic slug caches after a CMS save or upload.
 */
export function revalidatePortfolioPaths(table: string, slug?: string | null) {
  const routes = TABLE_ROUTE_MAP[table] ?? ['/'];
  for (const route of routes) {
    revalidatePath(route);
  }

  if (slug) {
    if (table === 'projects') revalidatePath(`/projects/${slug}`);
    if (table === 'research') revalidatePath(`/research/${slug}`);
    if (table === 'case_studies') revalidatePath(`/case-studies/${slug}`);
  }

  // Purge dynamic detail templates & shared root layout immediately on any CMS mutation
  if (table === 'projects') revalidatePath('/projects/[slug]', 'page');
  if (table === 'research') revalidatePath('/research/[slug]', 'page');
  if (table === 'case_studies') revalidatePath('/case-studies/[slug]', 'page');

  revalidatePath('/', 'layout');
}
