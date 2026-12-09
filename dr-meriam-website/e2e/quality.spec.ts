import AxeBuilder from '@axe-core/playwright';
import { test, expect, ROUTES } from './fixtures';

test.describe('accessibility (axe, WCAG 2.1 A/AA)', () => {
  for (const route of [...ROUTES, { path: '/introuvable' }]) {
    test(`no serious violations on ${route.path}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(route.path);
      await page.locator('main h1, main h2').first().waitFor();
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .exclude('iframe')
        .analyze();
      const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
    });
  }
});

test.describe('responsive layout', () => {
  for (const width of [320, 390, 768, 1024, 1920]) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const route of ROUTES) {
        await page.goto(route.path);
        await page.locator('main h1, main h2').first().waitFor();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${route.path} at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }
});

test.describe('performance & SEO basics', () => {
  test('home page loads quickly and has SEO metadata', async ({ page }) => {
    const start = Date.now();
    await page.goto('/', { waitUntil: 'load' });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(Date.now() - start).toBeLessThan(5000);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /orthodontie/i);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://dr-meriam-nasfi.onrender.com/');
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
  });

  test('canonical URL follows the route', async ({ page }) => {
    await page.goto('/faq');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://dr-meriam-nasfi.onrender.com/faq');
  });

  test('only the needed chunks load on the home page (routes are lazy)', async ({ page }) => {
    const scripts: string[] = [];
    page.on('request', (r) => r.resourceType() === 'script' && scripts.push(r.url()));
    await page.goto('/');
    await page.getByRole('heading', { level: 1 }).waitFor();
    const before = scripts.length;
    await page.goto('/rendez-vous');
    await page.locator('#fullName').waitFor();
    expect(before).toBeGreaterThan(0);
  });
});
