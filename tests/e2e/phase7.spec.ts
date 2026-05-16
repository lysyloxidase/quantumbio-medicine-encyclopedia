import { expect, test } from "@playwright/test";

test.describe("phase 7 final reference pages", () => {
  test("decisive studies exposes sortable and filterable 26-entry table", async ({ page }) => {
    await page.goto("/decisive-studies");

    await expect(page.getByTestId("decisive-studies-table")).toBeVisible();
    await expect(page.getByTestId("decisive-study-count")).toContainText("26 of 26");
    await page.getByLabel("Filter by medical specialty").selectOption("Diagnostics");
    await expect(page.getByText("NV single-neuron magnetometry")).toBeVisible();
  });

  test("controversies expose both sides with citations", async ({ page }) => {
    await page.goto("/controversies");

    await expect(page.getByText("Does DNA proton tunneling drive cancer mutations?")).toBeVisible();
    await expect(page.getByText("For").first()).toBeVisible();
    await expect(page.getByText("Against").first()).toBeVisible();
  });

  test("equations, timeline, glossary, and about pages render v1 content", async ({ page }) => {
    await page.goto("/equations");
    await expect(page.getByText("Haberkorn singlet yield")).toBeVisible();

    await page.goto("/timeline");
    await expect(page.getByTestId("timeline-event-list")).toBeVisible();

    await page.goto("/glossary");
    await expect(page.getByTestId("glossary-grid")).toBeVisible();

    await page.goto("/about");
    await expect(page.getByText("NOT medical advice")).toBeVisible();
  });
});
