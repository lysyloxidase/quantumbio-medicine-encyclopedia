import { expect, test } from "@playwright/test";

const phase6Routes = [
  "/applications/magnetic-therapy",
  "/applications/photobiomodulation",
  "/applications/cardiology",
  "/applications/immunology",
  "/applications/diagnostics",
  "/applications/misfolding",
  "/applications/aging",
  "/applications/antimicrobials"
];

test.describe("phase 6 applications", () => {
  for (const route of phase6Routes) {
    test(`${route} renders clinical relevance and tier evidence`, async ({ page }) => {
      await page.goto(route);

      await expect(page.locator(".clinical-box").first()).toBeVisible();
      await expect(page.locator(".tier-tooltip").first()).toBeAttached();
    });
  }

  test("magnetic therapy shows the cryptochrome sensitivity gap", async ({ page }) => {
    await page.goto("/applications/magnetic-therapy");

    await expect(page.getByTestId("compass-sensitivity-gap")).toContainText("mT in vitro vs 50 microtesla in vivo");
  });

  test("diagnostics exposes a sortable sensing table", async ({ page }) => {
    await page.goto("/applications/diagnostics");

    await expect(page.getByTestId("diagnostic-comparison-table")).toBeVisible();
    await page.getByRole("button", { name: /Sensitivity/ }).click();
    await expect(page.getByText("EPR / Overhauser MRI")).toBeVisible();
  });
});
