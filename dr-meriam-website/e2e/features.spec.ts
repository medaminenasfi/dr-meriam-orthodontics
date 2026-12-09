import { test, expect } from './fixtures';

test.describe('clinic gallery lightbox', () => {
  test('opens as a modal, browses with arrows, closes with Escape and restores focus', async ({ page }) => {
    await page.goto('/cabinet');
    const items = page.getByTestId('gallery-item');
    await expect(items).toHaveCount(3);
    await items.nth(1).click();

    const dialog = page.getByTestId('lightbox');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Fermer' })).toBeFocused();
    await expect(dialog).toContainText('2 / 3');
    await page.keyboard.press('ArrowRight');
    await expect(dialog).toContainText('3 / 3');
    await page.keyboard.press('ArrowRight');
    await expect(dialog).toContainText('1 / 3');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(items.nth(1)).toBeFocused();
  });
});

test.describe('before / after results', () => {
  test('slider responds to keyboard and pointer', async ({ page }) => {
    await page.goto('/resultats');
    const slider = page.getByRole('slider').first();
    await expect(slider).toHaveAttribute('aria-valuenow', '50');
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    await expect(slider).toHaveAttribute('aria-valuenow', '54');
    await page.keyboard.press('Home');
    await expect(slider).toHaveAttribute('aria-valuenow', '3');

    const box = (await slider.boundingBox())!;
    await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.up();
    // The attribute is updated on the next render: poll instead of reading once.
    await expect
      .poll(async () => Number(await slider.getAttribute('aria-valuenow')))
      .toBeGreaterThan(75);
    expect(Number(await slider.getAttribute('aria-valuenow'))).toBeLessThan(85);
  });
});

test.describe('FAQ', () => {
  test('accordion toggles answers', async ({ page }) => {
    await page.goto('/faq');
    const buttons = page.locator('#faq button[aria-expanded]');
    await expect(buttons.first()).toHaveAttribute('aria-expanded', 'true');
    await buttons.nth(1).click();
    await expect(buttons.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(buttons.first()).toHaveAttribute('aria-expanded', 'false');
    await buttons.nth(1).click();
    await expect(buttons.nth(1)).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('contact', () => {
  test('exposes phone, WhatsApp and directions links', async ({ page }) => {
    await page.goto('/contact');
    const main = page.locator('main');
    await expect(main.locator('a[href="tel:+21629595314"]')).toBeVisible();
    await expect(main.locator('a[href="tel:+21675220777"]')).toBeVisible();
    await expect(main.locator('a[href^="https://wa.me/21629595314"]')).toBeVisible();
    await expect(main.locator('a[href^="https://www.google.com/maps/place"]')).toBeVisible();
    await expect(main.locator('iframe')).toHaveAttribute('title', /Carte/);
  });
});
