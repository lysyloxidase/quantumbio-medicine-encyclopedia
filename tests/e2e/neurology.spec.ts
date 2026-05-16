import { expect, test } from "@playwright/test";

const neurologyRoutes = [
  "/applications/neurology/orch-or-anesthesia",
  "/applications/neurology/lithium-posner",
  "/applications/neurology/consciousness",
  "/applications/neurology/tryptophan-superradiance",
  "/applications/neurology/magnetic-eeg",
  "/applications/neurology/neurotransmitters"
];

test.describe("neurology and psychiatry applications", () => {
  for (const route of neurologyRoutes) {
    test(`${route} renders clinical relevance and tier tooltips`, async ({ page }) => {
      await page.goto(route);

      await expect(page.locator(".clinical-box").first()).toBeVisible();
      await expect(page.locator(".tier-tooltip").first()).toBeAttached();
    });
  }

  test("M8 renders the superradiance interactive", async ({ page }) => {
    await page.goto("/applications/neurology/tryptophan-superradiance");

    await expect(page.getByText("Dicke tryptophan superradiance")).toBeVisible();
    await expect(page.getByTestId("superradiance-enhancement")).toBeVisible();
  });
});
