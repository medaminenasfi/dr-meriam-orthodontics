import { test, expect, stubWindowOpen, openedUrls } from './fixtures';

test.describe('portfolio demo build', () => {
  test.beforeEach(async ({ page }) => stubWindowOpen(page));

  test('is labelled as a demo and not indexable', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('demo-badge')).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await page.getByTestId('demo-badge').click();
    await expect(page.getByRole('dialog', { name: /Démo portfolio/ })).toBeVisible();
  });

  test('appointment requests are simulated, nothing is sent', async ({ page }) => {
    const external: string[] = [];
    page.on('request', (r) => { if (/emailjs|wa\.me|api\./.test(r.url())) external.push(r.url()); });
    await page.goto('/rendez-vous');
    await page.locator('#fullName').fill('Demo Patient');
    await page.locator('#phone').fill('29000000');
    const d = new Date(); d.setDate(d.getDate() + 3);
    await page.locator('#preferredDate').fill(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Envoyer la demande' }).click();
    await expect(page.getByRole('button', { name: /Envoi en cours/ })).toBeVisible();
    const result = page.getByTestId('appointment-result');
    await expect(result).toHaveAttribute('data-outcome', 'simulated');
    await expect(result).toContainText('démo');
    expect(external).toEqual([]);
  });

  test('WhatsApp and phone actions show a simulated notice instead of contacting the clinic', async ({ page }) => {
    await page.goto('/contact');
    await page.locator('main a[href="tel:+21629595314"]').click();
    const notice = page.getByTestId('demo-notice');
    await expect(notice).toBeVisible();
    await expect(notice).toContainText('+216 29 595 314');
    await notice.getByRole('button', { name: 'Fermer' }).click();
    await expect(notice).toBeHidden();
    await expect(page).toHaveURL(/\/contact$/);

    await page.locator('main a[href^="https://wa.me"]').click();
    await expect(notice).toContainText('Bonjour');
    await page.keyboard.press('Escape');

    await page.goto('/');
    await page.getByRole('button', { name: 'Discuter sur WhatsApp' }).click();
    await expect(notice).toBeVisible();
    expect(await openedUrls(page)).toEqual([]);
  });
});

test('results page labels the before/after images as illustrative in the demo', async ({ page }) => {
  await page.goto('/resultats');
  await expect(page.getByTestId('illustrative-note')).toBeVisible();
});
