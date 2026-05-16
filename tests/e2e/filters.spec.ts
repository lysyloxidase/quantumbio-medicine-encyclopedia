import { expect, test } from "@playwright/test";

test("tier filter hides non-selected evidence tiers", async ({ page }) => {
  await page.goto("/applications");
  await page.getByLabel("Show Robust tier content").click();

  await expect(page.locator('.tier-content[data-tier="1"]').first()).toBeVisible();
  await expect(page.locator('.tier-content[data-tier="2"]').first()).toBeHidden();
  await expect(page.locator('.tier-content[data-tier="3"]').first()).toBeHidden();
});

test("topic filter selecting Oncology shows M1-M4 only", async ({ page }) => {
  await page.goto("/applications");
  await page.getByLabel("Show Oncology").click();

  await expect(page.getByText("§M1")).toBeVisible();
  await expect(page.getByText("§M2")).toBeVisible();
  await expect(page.getByText("§M3")).toBeVisible();
  await expect(page.getByText("§M4")).toBeVisible();
  await expect(page.getByText("§M5")).toBeHidden();
});

test("mobile viewport has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 380, height: 844 });
  await page.goto("/");

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});
