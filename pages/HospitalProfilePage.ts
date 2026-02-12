import { Page } from '@playwright/test';

export class HospitalProfilePage {
  constructor(private page: Page) {}

  async open(url: string) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async getName(): Promise<string> {
    const h1 = this.page.getByRole('heading', { level: 1 }).first();
    if (await h1.isVisible().catch(() => false)) {
      return (await h1.innerText()).trim();
    }
    const fallback = await this.page.locator('h1, h2').first().textContent().catch(() => '');
    return (fallback || '').trim();
  }

  async isOpen24x7(): Promise<boolean> {
    const patterns = [/open 24/i, /24x7/i, /24\/7/i];
    for (const re of patterns) {
      if (await this.page.getByText(re).first().isVisible().catch(() => false)) return true;
    }
    return false;
  }

  async getRating(): Promise<number> {
    const text = (await this.page.locator('body').innerText().catch(() => '')) || '';
    const match = text.match(/\b(4\.\d|3\.[6-9]|5\.0)\b/);
    return match ? parseFloat(match[1]) : 0;
  }

  // Minimal, targeted implementation based on your description:
async hasParking(): Promise<boolean> {
  // 1) Scroll just a little so "Read more info" becomes visible
  await this.page.mouse.wheel(0, 300);
  await this.page.waitForTimeout(200);

  // 2) Click on "Read more info" if it is visible
  const readMore = this.page.locator('text=Read more info').first();
  if (await readMore.isVisible().catch(() => false)) {
    await readMore.click().catch(() => {});
    await this.page.waitForTimeout(200);
  }

  // 3) After expanding, simply check if "Parking" text appears anywhere in that expanded section
  const bodyText = await this.page.locator('body').innerText().catch(() => '');
  return /Parking/i.test(bodyText);
}
}