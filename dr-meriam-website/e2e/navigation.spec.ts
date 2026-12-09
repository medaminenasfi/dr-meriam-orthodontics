import { test, expect, ROUTES } from './fixtures';

test.describe('navigation', () => {
  for (const route of ROUTES) {
    test(`${route.path} renders with a translated title and no raw i18n keys`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(route.path);
      await expect(page).toHaveTitle(route.title);
      await expect(page.locator('main h1, main h2').first()).toBeVisible();
      const text = await page.locator('body').innerText();
      expect(text).not.toMatch(/\b(nav|hero|appointment|faq|titles|gallery)\.[a-z]+\b/);
      expect(errors).toEqual([]);
    });
  }

  test('deep links work and unknown URLs show a 404 page', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cette page est introuvable');
    await expect(page).toHaveTitle('Page introuvable — Dr. Meriam Nasfi Bahri');
    await page.getByRole('link', { name: "Retour à l'accueil" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('marks the current page in the navigation', async ({ page, isMobile }) => {
    await page.goto('/faq');
    if (isMobile) await page.getByTestId('menu-toggle').click();
    const nav = page.locator(isMobile ? '#mobile-menu' : 'header nav').first();
    await expect(nav.locator('[aria-current="page"]')).toHaveText('FAQ');
    await page.goto('/rendez-vous');
    // only the appointment call-to-action is current, no regular nav link stays highlighted
    await expect(page.locator('header nav a[aria-current="page"]:not(.btn-primary)')).toHaveCount(0);
  });

  test('skip link moves focus to the main content', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard navigation is a desktop scenario');
    await page.goto('/contact');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Aller au contenu' });
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main#main')).toBeFocused();
  });
});

test.describe('mobile menu', () => {
  test.beforeEach(({ isMobile }) => test.skip(!isMobile, 'mobile only'));

  test('collapsed menu is not focusable; opens, navigates and closes', async ({ page }) => {
    await page.goto('/');
    const menu = page.locator('#mobile-menu');
    await expect(menu).toHaveAttribute('inert', '');
    const toggle = page.getByTestId('menu-toggle');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(menu).not.toHaveAttribute('inert', '');
    await menu.getByRole('link', { name: 'Traitements' }).click();
    await expect(page).toHaveURL(/\/traitements$/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toHaveAttribute('inert', '');
  });

  test('Escape closes the menu', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('menu-toggle').click();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('menu-toggle')).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('floating actions', () => {
  test('mobile: no duplicate appointment shortcut on the appointment page', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Rendez-vous', exact: true })).toBeVisible();
    await page.goto('/rendez-vous');
    await expect(page.getByRole('link', { name: 'Rendez-vous', exact: true })).toHaveCount(0);
  });
});
