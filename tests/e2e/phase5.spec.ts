import { expect, test } from "@playwright/test";

const phase5Routes = [
  "/applications/ophthalmology/rhodopsin-ci",
  "/applications/ophthalmology/retinal-diseases",
  "/applications/pharmacology/cyp450-tunneling",
  "/applications/pharmacology/deuterated-drugs",
  "/applications/mitochondrial",
  "/applications/pharmacology/quantum-drug-design"
];

test.describe("phase 5 applications", () => {
  for (const route of phase5Routes) {
    test(`${route} renders clinical relevance and tier evidence`, async ({ page }) => {
      await page.goto(route);

      await expect(page.locator(".clinical-box").first()).toBeVisible();
      await expect(page.locator(".tier-tooltip").first()).toBeAttached();
    });
  }

  test("CYP450 route exposes the P450cam KIE gate", async ({ page }) => {
    await page.goto("/applications/pharmacology/cyp450-tunneling");

    await expect(page.getByText("P450cam camphor")).toBeVisible();
    await expect(page.getByTestId("kie-observed")).toBeVisible();
  });
});
