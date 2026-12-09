import { test as base, expect, Page } from '@playwright/test';

/** Records window.open calls instead of opening WhatsApp, so tests never contact the real clinic. */
export async function stubWindowOpen(page: Page): Promise<void> {
  await page.addInitScript(() => {
    (window as unknown as { __opened: string[] }).__opened = [];
    window.open = ((url?: string | URL) => {
      (window as unknown as { __opened: string[] }).__opened.push(String(url));
      return null;
    }) as typeof window.open;
  });
}

export async function openedUrls(page: Page): Promise<string[]> {
  return page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
}

/** Every test starts in French with a clean storage, and the Google Maps iframe is not loaded. */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route(/google\.com\/maps/, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<p>map</p>' }));
    await use(page);
  },
});

export { expect };

export const ROUTES = [
  { path: '/', title: 'Dr. Meriam Nasfi Bahri — Orthodontiste à Gabès', heading: 'Un sourire harmonieux commence ici.' },
  { path: '/resultats', title: 'Nos sourires — Dr. Meriam Nasfi Bahri' },
  { path: '/traitements', title: 'Traitements — Dr. Meriam Nasfi Bahri' },
  { path: '/aligneurs', title: 'Aligneurs transparents — Dr. Meriam Nasfi Bahri' },
  { path: '/cabinet', title: 'Le cabinet — Dr. Meriam Nasfi Bahri' },
  { path: '/contact', title: 'Contact — Dr. Meriam Nasfi Bahri' },
  { path: '/rendez-vous', title: 'Prendre rendez-vous — Dr. Meriam Nasfi Bahri' },
  { path: '/faq', title: 'FAQ — Dr. Meriam Nasfi Bahri' },
] as const;
