import { test, expect, Page } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUT = join(__dirname, '..', '..', 'docs', 'media', 'screenshots');
const BASE = 'http://localhost:4300';

const VIEWPORTS = [
  { name: 'desktop', width: 1920, height: 1080, mobile: false },
  { name: 'tablet', width: 768, height: 1024, mobile: true },
  { name: 'mobile', width: 390, height: 844, mobile: true },
] as const;

function tomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

async function settle(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle').catch(() => undefined);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    // load lazy images by scrolling through the page, then return to the top
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
    await Promise.all(Array.from(document.images).map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; }))));
  });
  await page.waitForTimeout(400);
}

for (const vp of VIEWPORTS) {
  test.describe(vp.name, () => {
    test.use({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
      isMobile: vp.mobile,
      hasTouch: vp.mobile,
      reducedMotion: 'reduce',
      locale: 'fr-FR',
    });

    test(`capture ${vp.name}`, async ({ page }) => {
      const dir = join(OUT, vp.name);
      mkdirSync(dir, { recursive: true });
      const shot = async (name: string, fullPage = false) => {
        await page.screenshot({ path: join(dir, `${name}.png`), fullPage });
      };
      await page.addInitScript(() => { window.open = () => null; });

      const pages: [string, string][] = [
        ['01-home', '/'],
        ['03-treatments', '/traitements'],
        ['04-aligners', '/aligneurs'],
        ['05-results-before-after', '/resultats'],
        ['06-clinic-gallery', '/cabinet'],
        ['08-faq', '/faq'],
        ['09-contact', '/contact'],
      ];
      for (const [name, path] of pages) {
        await page.goto(BASE + path);
        await settle(page);
        await shot(name);
        if (name === '01-home') await shot('02-home-full-page', true);
      }

      // Gallery lightbox
      await page.goto(BASE + '/cabinet');
      await settle(page);
      await page.getByTestId('gallery-item').first().click();
      await expect(page.getByTestId('lightbox')).toBeVisible();
      await page.waitForTimeout(300);
      await shot('07-gallery-lightbox');
      await page.keyboard.press('Escape');

      // Appointment workflow: form -> validation -> WhatsApp hand-off
      await page.goto(BASE + '/rendez-vous');
      await settle(page);
      await shot('10-appointment-form');
      await page.getByRole('button', { name: 'Envoyer la demande' }).click();
      await page.locator('#phone').fill('1234');
      await page.locator('#fullName').focus();
      await page.locator('#fullName').scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy(0, -140));
      await page.waitForTimeout(200);
      await shot('11-appointment-validation');
      await page.locator('#fullName').fill('Amel Ben Salah');
      await page.locator('#phone').fill('29 595 314');
      await page.locator('#patientCategory').selectOption('child');
      await page.locator('#treatmentType').selectOption('orthodontie-enfant');
      await page.locator('#preferredDate').fill(tomorrow());
      await page.locator('#message').fill('Contrôle pour notre fille de 9 ans, de préférence le samedi matin.');
      await page.getByRole('checkbox').check();
      await page.getByRole('button', { name: 'Envoyer la demande' }).click();
      await expect(page.getByTestId('appointment-result')).toBeVisible();
      await page.getByTestId('appointment-result').scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy(0, -160));
      await page.waitForTimeout(300);
      await shot('12-appointment-whatsapp-handoff');

      // Arabic, right-to-left
      await page.evaluate(() => localStorage.setItem('dr-meriam-lang', 'ar'));
      await page.goto(BASE + '/');
      await settle(page);
      await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
      await shot('13-home-arabic-rtl');
      await page.goto(BASE + '/resultats');
      await settle(page);
      await shot('14-results-arabic-rtl');
      await page.evaluate(() => localStorage.setItem('dr-meriam-lang', 'en'));
      await page.goto(BASE + '/traitements');
      await settle(page);
      await shot('15-treatments-english');
      await page.evaluate(() => localStorage.removeItem('dr-meriam-lang'));

      if (vp.mobile) {
        await page.goto(BASE + '/');
        await settle(page);
        await page.getByTestId('menu-toggle').click();
        await page.waitForTimeout(400);
        await shot('16-mobile-menu');
      } else {
        await page.goto(BASE + '/');
        await settle(page);
        await page.getByRole('button', { name: /Langue/ }).click();
        await page.waitForTimeout(300);
        await shot('16-language-menu');
      }

      await page.goto(BASE + '/page-inexistante');
      await settle(page);
      await shot('17-not-found');
    });
  });
}

test.describe('demo build', () => {
  test.use({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce', locale: 'fr-FR' });

  test('capture simulated features', async ({ page }) => {
    const dir = join(OUT, 'desktop');
    mkdirSync(dir, { recursive: true });
    await page.goto('http://localhost:4301/contact');
    await settle(page);
    await page.locator('main a[href^="https://wa.me"]').click();
    await expect(page.getByTestId('demo-notice')).toBeVisible();
    await page.waitForTimeout(300);
    await page.screenshot({ path: join(dir, '18-demo-simulated-whatsapp.png') });
  });
});
