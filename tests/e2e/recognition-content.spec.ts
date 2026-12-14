import { expect, test } from "@playwright/test";

test.describe("homepage recognition content", () => {
  test("shows the review approach without a verification product", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 2, name: /Knowing who to trust is/ })).toBeVisible();
    await expect(page.getByText("We take the time to understand our practitioners, review their experience and verify relevant credentials.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Our editorial approach" })).toHaveAttribute("href", "/about#editorial-standards");
    await expect(page.locator('a[href="/verify"]')).toHaveCount(0);
    await expect(page.getByText("100%")).toHaveCount(0);
  });
});
