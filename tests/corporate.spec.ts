import { test, expect } from "@playwright/test";
import invalidData from "../data/invalidData.json";
import { HomePage } from "../pages/HomePage";
import { CorporatePage } from "../pages/CorporatePage";

test.describe("@corporate @buttonstate @negative", () => {
  test("Corporate Wellness - invalid data keeps the button disabled", async ({ page }) => {
    const home = new HomePage(page);
    await page.pause();
    const corp = new CorporatePage(page);

    await home.open();
    await home.openCorporatePage();

    // Fill INVALID data (from JSON)
    await corp.fillForm(invalidData);

    // Assert: With invalid data, submit button must be disabled
    const isEnabled = await corp.isSubmitButtonEnabled();
    expect(isEnabled).toBeFalsy();

    // Log for clarity (as requested)
    if (!isEnabled) {
      console.log("✅ Since the data is invalid, the 'Schedule a Demo' button is disabled.");
    }

    // Evidence screenshot
    await page.screenshot({ path: "button-disabled-invalid.png", fullPage: true });
  });
});