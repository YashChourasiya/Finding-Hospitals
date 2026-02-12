import { Page } from '@playwright/test';

export class HospitalsListingPage {
  constructor(private page: Page) {}

  async gotoBangalore() {
    await this.page.goto('/bangalore/hospitals', { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await this.dismissPopups();
  }

  async dismissPopups() {
    const selectors = [
      'button:has-text("Accept")',
      'button:has-text("OK")',
      '[aria-label="Close"]',
      '[data-qa="close"]',
      '[data-testid="close"]',
      '[role="button"][aria-label*="close" i]'
    ];
    for (const s of selectors) {
      const el = this.page.locator(s);
      if (await el.isVisible().catch(() => false)) {
        await el.click({ timeout: 500 }).catch(() => {});
      }
    }
  }

  async collectHospitalProfileLinks(maxLinks = 50): Promise<string[]> {
    const collected = new Set<string>();

    // Loop over first few pages to increase coverage
    for (let pageNo = 1; pageNo <= 3 && collected.size < maxLinks; pageNo++) {
      if (pageNo > 1) {
        const next = this.page.getByRole('link', { name: /next/i });
        if (await next.isVisible().catch(() => false)) {
          await Promise.all([
            this.page.waitForLoadState('domcontentloaded'),
            next.click()
          ]);
          await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
          await this.dismissPopups();
        } else {
          break;
        }
      }

      // Scroll to load lazy content
      let prevHeight = 0;
      for (let i = 0; i < 8; i++) {
        await this.page.mouse.wheel(0, 1600);
        await this.page.waitForTimeout(400);
        const h = await this.page.evaluate(() => document.body.scrollHeight);
        if (h === prevHeight) break;
        prevHeight = h;
      }

      const links = await this.page.locator('a[href*="/bangalore/hospital/"]').evaluateAll(as => {
        const hrefs = as.map((a: any) => a.href).filter(Boolean);
        return Array.from(new Set(hrefs));
      });

      links.forEach(l => {
        if (collected.size < maxLinks) collected.add(l);
      });
    }

    return Array.from(collected);
  }
}