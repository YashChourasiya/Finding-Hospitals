import { Page } from "@playwright/test";

export class HomePage {

  constructor(private page: Page) {}

  async open() {
    await this.page.goto("/");
  }

  async openCorporatePage() {
    // Click "For Corporates" from navbar dropdown
    await this.page.getByText('For Corporates').first().click();

    // Click "Health & Wellness Plans"
    await this.page.getByRole('link', { name: 'Health & Wellness Plans' }).click();
  }
}