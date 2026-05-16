import { expect, test } from "@playwright/test";

const oncologyRoutes = [
  "/applications/oncology/dna-tunneling",
  "/applications/oncology/rpm-ros",
  "/applications/oncology/pdt",
  "/applications/oncology/bnct"
];

test.describe("oncology applications", () => {
  for (const route of oncologyRoutes) {
    test(`${route} renders clinical relevance and tier tooltips`, async ({ page }) => {
      await page.goto(route);

      await expect(page.locator(".clinical-box").first()).toBeVisible();
      await expect(page.locator(".tier-tooltip").first()).toBeAttached();
    });
  }

  test("M1 page exposes Slocombe DOI chain", async ({ page }) => {
    await page.goto("/applications/oncology/dna-tunneling");

    await expect(page.getByText("10.1039/D0CP05781A")).toBeVisible();
    await expect(page.getByText("10.1038/s42005-022-00881-8").first()).toBeVisible();
  });
});
