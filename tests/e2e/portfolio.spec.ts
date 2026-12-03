import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/projects',
  '/projects/x-engine',
  '/projects/syncmusic',
  '/projects/propai',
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
];

test.describe('Portfolio Navigation, Functionality, SEO & A11y', () => {
  test('TC-HERO-001: Home renders cleanly with zero console errors and working CTAs', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('pageerror', (err) => consoleErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: /I Turn Ideas Into Experiences/i })
    ).toBeVisible();

    await page.getByRole('link', { name: /Explore My Work/i }).click();
    await expect(page).toHaveURL(/\/projects$/);
    expect(consoleErrors).toEqual([]);
  });

  test('All core routes load with H1, canonical link, and zero horizontal overflow', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    for (const route of PUBLIC_ROUTES) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1').first()).toBeVisible();
      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasOverflow).toBe(false);
    }
  });

  test('Legacy /work redirects cleanly and unknown route shows custom 404', async ({
    page,
  }) => {
    await page.goto('/work');
    await expect(page).toHaveURL(/\/projects$/);

    const res404 = await page.goto('/non-existent-portal-xyz');
    expect(res404?.status()).toBe(404);
    await expect(
      page.getByRole('heading', { name: /entered another universe/i })
    ).toBeVisible();
  });

  test('TC-PROJ-001 & TC-PROJ-002: Project filter and detail navigation', async ({
    page,
  }) => {
    await page.goto('/projects');
    await page.getByRole('tab', { name: 'AI' }).click();
    await expect(page.getByRole('heading', { name: 'X Engine' })).toBeVisible();

    await page.getByRole('link', { name: 'X Engine' }).first().click();
    await expect(page).toHaveURL(/\/projects\/x-engine$/);
    await expect(
      page.getByRole('heading', { name: 'X Engine' })
    ).toBeVisible();
  });

  test('Interactive Skills Constellation, Services Track, Process & Multiverse Portals', async ({
    page,
  }) => {
    await page.goto('/skills');
    await page.getByRole('tab', { name: /Development/i }).click();
    await expect(page.getByText(/TypeScript, React/i).first()).toBeVisible();

    await page.goto('/services');
    await page.getByRole('button', { name: /04 \/ LAUNCH/i }).click();
    await expect(
      page.getByText(/Execution, SEO & Growth/i)
    ).toBeVisible();

    await page.goto('/process');
    await page.getByRole('button', { name: /06.*Launch & Learn/i }).click();
    await expect(page.getByText(/STAGE 06 \/ 06/i)).toBeVisible();

    await page.goto('/interests');
    await page.getByRole('button', { name: /Quantum Computing/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: /Close portal details/i }).click();
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('Research search & topic navigation work properly', async ({ page }) => {
    await page.goto('/research');
    await page.getByLabel(/Search research notes/i).fill('Quantum');
    await expect(
      page.getByText(/Quantum Computing from First Principles/i)
    ).toBeVisible();
  });

  test('TC-COL-001: Collaboration form validates invalid input and submits cleanly', async ({
    page,
  }) => {
    await page.goto('/collaboration');

    await page
      .getByRole('button', { name: /Have an idea\? Let's talk/i })
      .click();
    await expect(page.locator('form [role="alert"]')).toBeVisible();

    await page.getByLabel(/^Name/i).fill('Alex Builder');
    await page.getByLabel(/^Email/i).fill('alex@example.com');
    await page
      .getByLabel(/Profession \/ Background/i)
      .fill('AI Researcher');
    await page
      .getByLabel(/What are you interested in building/i)
      .fill('Building a multi-agent research workflow prototype together.');

    await page
      .getByRole('button', { name: /Have an idea\? Let's talk/i })
      .click();

    await expect(page.getByRole('status')).toContainText(
      /Message received\. Let's see where this takes us\./i
    );
  });

  test('Contact form validates and submits cleanly', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: /Send Message/i }).click();
    await expect(page.locator('form [role="alert"]')).toBeVisible();

    await page.getByLabel(/^Name/i).fill('Recruiter Test');
    await page.getByLabel(/^Email/i).fill('recruiter@example.com');
    await page.getByLabel(/^Subject/i).fill('Product Role Discussion');
    await page
      .getByLabel(/^Message/i)
      .fill('Hi Nithin, impressed by X Engine and MAEGA experience.');

    await page.getByRole('button', { name: /Send Message/i }).click();
    await expect(page.getByRole('status')).toContainText(/Message received/i);
  });

  test('TC-ADM-001: Private admin routes & APIs block unauthenticated access', async ({
    page,
    request,
  }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/admin\/login/);

    const apiRes = await request.get('/api/admin/content?table=projects');
    expect(apiRes.status()).toBe(401);
  });

  test('SEO endpoints (robots.txt, sitemap.xml, feed.xml, health) return valid output', async ({
    request,
  }) => {
    const robots = await request.get('/robots.txt');
    expect(robots.status()).toBe(200);
    const robotsText = await robots.text();
    expect(robotsText).toContain('Disallow: /admin/');
    expect(robotsText).toContain('Sitemap: https://nithinteja.in/sitemap.xml');

    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    const sitemapText = await sitemap.text();
    expect(sitemapText).toContain('https://nithinteja.in/projects/x-engine');
    expect(sitemapText).not.toContain('/admin');

    const feed = await request.get('/feed.xml');
    expect(feed.status()).toBe(200);
    expect(await feed.text()).toContain('<rss');

    const health = await request.get('/api/health');
    expect(health.status()).toBe(200);
    const healthJson = await health.json();
    expect(healthJson.status).toBe('ok');
  });

  test('Accessibility check (axe-core) on core pages', async ({ page }) => {
    test.setTimeout(60_000);
    for (const url of [
      '/',
      '/projects',
      '/research',
      '/case-studies',
      '/services',
      '/interests',
      '/education',
      '/collaboration',
      '/contact',
    ]) {
      await page.goto(url);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze();
      const critical = results.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious'
      );
      expect(critical).toEqual([]);
    }
  });
});
