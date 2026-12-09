import { test, expect } from './fixtures';

test.describe('languages', () => {
  test('switches to Arabic (RTL), persists across reloads, then to English', async ({ page }) => {
    await page.goto('/traitements');
    await page.getByRole('button', { name: /Langue/ }).click();
    await page.getByTestId('lang-ar').click();

    const html = page.locator('html');
    await expect(html).toHaveAttribute('dir', 'rtl');
    await expect(html).toHaveAttribute('lang', 'ar');
    await expect(page).toHaveTitle('العلاجات — الدكتورة مريم ناصفي بحري');

    await page.reload();
    await expect(html).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('main h2').first()).not.toBeEmpty();

    await page.getByRole('button', { name: /اللغة/ }).click();
    await page.getByTestId('lang-en').click();
    await expect(html).toHaveAttribute('dir', 'ltr');
    await expect(page).toHaveTitle('Treatments — Dr. Meriam Nasfi Bahri');
  });

  test('language menu closes on outside click and Escape', async ({ page }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: /Langue/ });
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.click();
    await page.locator('main').click({ position: { x: 5, y: 300 } });
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  });
});
