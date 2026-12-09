import { test, expect, stubWindowOpen, openedUrls } from './fixtures';

function tomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

test.describe('appointment request', () => {
  test.beforeEach(async ({ page }) => {
    await stubWindowOpen(page);
    await page.goto('/rendez-vous');
  });

  test('validates the form and focuses the first invalid field', async ({ page }) => {
    await page.getByRole('button', { name: 'Envoyer la demande' }).click();
    await expect(page.locator('#fullName')).toBeFocused();
    await expect(page.locator('#fullName')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('.field-error-text')).toHaveCount(4);

    await page.locator('#phone').fill('1234');
    await page.locator('#phone').blur();
    await expect(page.locator('#phone-error')).toContainText(/numéro/i);
  });

  test('a valid request hands over to WhatsApp with a pre-filled message', async ({ page }) => {
    await page.locator('#fullName').fill('Amel Ben Salah');
    await page.locator('#phone').fill('29 595 314');
    await page.locator('#patientCategory').selectOption('child');
    await page.locator('#treatmentType').selectOption('orthodontie-invisible');
    await page.locator('#preferredDate').fill(tomorrow());
    await page.locator('#message').fill('Disponible le matin');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Envoyer la demande' }).click();

    const result = page.getByTestId('appointment-result');
    // EmailJS is not configured in production: the page must not claim the request was sent.
    await expect(result).toHaveAttribute('data-outcome', 'not-configured');
    await expect(result).not.toContainText('Demande envoyée');
    await expect(result.getByRole('heading')).toBeFocused();

    await result.getByRole('button', { name: /WhatsApp/ }).click();
    const [url] = await openedUrls(page);
    expect(url).toMatch(/^https:\/\/wa\.me\/21629595314\?text=/);
    const message = decodeURIComponent(url.split('text=')[1]);
    expect(message).toContain('Amel Ben Salah');
    expect(message).toContain('Orthodontie invisible');
    expect(message).toContain('Disponible le matin');

    await result.getByRole('button', { name: /Nouvelle demande/ }).click();
    await expect(page.locator('#fullName')).toHaveValue('');
  });

  test('past dates are refused', async ({ page }) => {
    const input = page.locator('#preferredDate');
    await input.fill('2020-01-01');
    await input.blur();
    await expect(page.locator('#preferredDate-error')).toBeVisible();
  });
});
