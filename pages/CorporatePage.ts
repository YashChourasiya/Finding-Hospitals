import { Page, Locator } from "@playwright/test";

export class CorporatePage {

  constructor(private page: Page) {}

  async fillForm(data: any) {
    await this.page.getByRole('textbox', { name: 'Name', exact: true }).fill(data.name);
    await this.page.getByRole('textbox', { name: 'Organization Name' }).fill(data.company);
    await this.page.getByRole('textbox', { name: 'Official Email ID' }).fill(data.email);
    await this.page.getByRole('textbox', { name: 'Contact Number' }).fill(data.phone);

    await this.page.locator('#header #organizationSize').selectOption('1001-5000');
    await this.page.locator('#header #interestedIn').selectOption('Taking a demo');
  }

  async submit() {
    await this.submitControl().click();
  }

  // Targets the interactive submit control (button/input/anchor) — not the H2 title.
  private submitControl(): Locator {
    const byRoleBtn    = this.page.getByRole('button', { name: /schedule a demo/i }).first();
    const btnInHeader  = this.page.locator('#header button:has-text("Schedule a Demo")').first();
    const inputSubmit  = this.page.locator('#header input[type="submit"]').first();
    const anchorButton = this.page.locator('#header a:has-text("Schedule a Demo")').first();
    return byRoleBtn.or(btnInHeader).or(inputSubmit).or(anchorButton);
  }

  async isSubmitButtonEnabled(): Promise<boolean> {
    const btn = this.submitControl();
    await btn.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    const enabledByAPI = await btn.isEnabled().catch(() => false);
    if (!enabledByAPI) return false;

    const ariaDisabled = await btn.getAttribute('aria-disabled');
    if (ariaDisabled === 'true') return false;

    const disabledAttr = await btn.getAttribute('disabled');
    if (disabledAttr !== null) return false;

    return true;
  }
}