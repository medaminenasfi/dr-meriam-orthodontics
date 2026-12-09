import { test, expect, Page } from '@playwright/test';
import { mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

/** ~75 s walkthrough of the portfolio demo build (1920x1080). Output: ../docs/media/video/walkthrough.webm */
const OUT = join(__dirname, '..', '..', 'docs', 'media', 'video');
const BASE = 'http://localhost:4301';

test.use({
  viewport: { width: 1920, height: 1080 },
  video: { mode: 'on', size: { width: 1920, height: 1080 } },
  locale: 'fr-FR',
});

/** On-screen caption, so the video explains itself without narration. */
async function caption(page: Page, text: string): Promise<void> {
  await page.evaluate((t) => {
    let el = document.getElementById('__caption');
    if (!el) {
      el = document.createElement('div');
      el.id = '__caption';
      el.setAttribute('style', 'position:fixed;left:50%;top:96px;transform:translateX(-50%);z-index:2147483647;background:rgba(14,32,29,.92);color:#fff;font:600 22px Inter,system-ui,sans-serif;padding:14px 26px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.25);transition:opacity .3s;pointer-events:none;direction:ltr');
      document.body.appendChild(el);
    }
    el.textContent = t;
    el.style.opacity = '1';
  }, text);
}

async function smoothScroll(page: Page, distance: number, ms = 3000): Promise<void> {
  await page.evaluate(async ([d, duration]) => {
    const start = window.scrollY;
    const t0 = performance.now();
    await new Promise<void>((resolve) => {
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        window.scrollTo(0, start + d * ease);
        p < 1 ? requestAnimationFrame(step) : resolve();
      };
      requestAnimationFrame(step);
    });
  }, [distance, ms] as const);
}

async function go(page: Page, path: string, text: string): Promise<void> {
  await page.goto(BASE + path);
  await page.evaluate(() => document.fonts.ready);
  await caption(page, text);
  await page.waitForTimeout(1560);
}

test('walkthrough', async ({ page }) => {
  test.setTimeout(240_000);
  await page.addInitScript(() => { window.open = () => null; });

  await go(page, '/', 'Dr. Meriam Nasfi Bahri — orthodontic clinic website (Angular 19)');
  await page.waitForTimeout(3250);
  await smoothScroll(page, 1000, 3000);
  await caption(page, 'Doctor profile, specialties and clinic strengths');
  await page.waitForTimeout(1950);
  await smoothScroll(page, 1200, 3000);
  await page.waitForTimeout(1950);

  await go(page, '/traitements', 'Treatments for children and adults');
  await smoothScroll(page, 700, 2500);
  await page.waitForTimeout(1950);

  await go(page, '/resultats', 'Interactive before / after comparison (mouse, touch, keyboard)');
  const slider = page.getByRole('slider').first();
  const box = (await slider.boundingBox())!;
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width * 0.5, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.15, y, { steps: 25 });
  await page.mouse.move(box.x + box.width * 0.85, y, { steps: 40 });
  await page.mouse.move(box.x + box.width * 0.5, y, { steps: 20 });
  await page.mouse.up();
  await page.waitForTimeout(1950);

  await go(page, '/cabinet', 'Clinic gallery with an accessible lightbox');
  await page.getByTestId('gallery-item').nth(1).click();
  await page.waitForTimeout(1950);
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(1950);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(780);

  await go(page, '/rendez-vous', 'Appointment request with validation');
  await page.getByRole('button', { name: 'Envoyer la demande' }).click();
  await page.waitForTimeout(2340);
  await page.locator('#fullName').pressSequentially('Amel Ben Salah', { delay: 45 });
  await page.locator('#phone').pressSequentially('29 595 314', { delay: 60 });
  await page.locator('#patientCategory').selectOption('child');
  const d = new Date(); d.setDate(d.getDate() + 7);
  await page.locator('#preferredDate').fill(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
  await page.locator('#message').pressSequentially('Contrôle pour notre fille, samedi matin si possible.', { delay: 25 });
  await page.getByRole('checkbox').check();
  await page.waitForTimeout(780);
  await caption(page, 'Demo build: the submission is simulated, nothing is sent');
  await page.getByRole('button', { name: 'Envoyer la demande' }).click();
  await expect(page.getByTestId('appointment-result')).toBeVisible();
  await page.waitForTimeout(3640);

  await go(page, '/contact', 'Contact: phone, WhatsApp, directions and map');
  await page.locator('main a[href^="https://wa.me"]').click();
  await caption(page, 'WhatsApp hand-off with a pre-filled message (simulated in the demo)');
  await page.waitForTimeout(4160);
  await page.keyboard.press('Escape');

  await go(page, '/', 'Three languages: French, English and Arabic (right-to-left)');
  await page.getByRole('button', { name: /Langue/ }).click();
  await page.waitForTimeout(1170);
  await page.getByTestId('lang-ar').click();
  await page.waitForTimeout(3900);
  await smoothScroll(page, 900, 2500);
  await page.waitForTimeout(1560);
  await page.getByRole('button', { name: /اللغة/ }).click();
  await page.waitForTimeout(910);
  await page.getByTestId('lang-en').click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(2600);

  await go(page, '/faq', 'Accessible (WCAG 2.1 AA checks), responsive, covered by unit + end-to-end tests');
  await page.locator('#faq button[aria-expanded]').nth(1).click();
  await page.waitForTimeout(3900);

  const video = page.video()!;
  await page.close();
  mkdirSync(OUT, { recursive: true });
  copyFileSync(await video.path(), join(OUT, 'walkthrough.webm'));
});
