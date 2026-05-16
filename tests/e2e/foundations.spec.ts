import { expect, test } from "@playwright/test";

const conceptPages = [
  "/foundations/tunneling",
  "/foundations/coherence",
  "/foundations/entanglement",
  "/foundations/spin",
  "/foundations/open-systems",
  "/foundations/enaqt"
];

test.describe("Part I theoretical foundations", () => {
  for (const route of conceptPages) {
    test(`${route} renders equations and medical relevance`, async ({ page }) => {
      await page.goto(route);

      await expect(page.locator(".equation-render")).toBeVisible();
      await expect(page.locator(".clinical-box").first()).toBeVisible();
      await expect(page.locator('a[href^="/applications/"]').first()).toBeVisible();
    });
  }

  test("decoherence caveat is explicit", async ({ page }) => {
    await page.goto("/foundations/decoherence");

    await expect(page.getByText("applies only to mesoscopic position superpositions")).toBeVisible();
    await expect(page.getByText(/not to relevant biological degrees of freedom/)).toBeVisible();
  });
});
