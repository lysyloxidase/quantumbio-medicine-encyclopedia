import { expect, test } from "@playwright/test";

test("cryptochrome 4 viewer renders local PDB 6PU0 quickly", async ({ page }) => {
  await page.goto("/computation");

  await expect(page.getByText(/Rendered PDB 6PU0 in/)).toBeVisible({ timeout: 2000 });
});
