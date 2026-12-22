import { expect, test } from "@playwright/test";
import { installPractitionerImageFixture } from "./practitioner-fixtures";
import { redesignDescription, redesignTitle } from "../../src/lib/redesign-content";

test.beforeEach(async ({ page }) => {
  await installPractitionerImageFixture(page);
});

test.describe("homepage", () => {
  test("includes canonical and complete social metadata", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^http:\/\/localhost:3000\/?$/);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", /^http:\/\/localhost:3000\/?$/);
    await expect(page).toHaveTitle(redesignTitle);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", redesignDescription);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", redesignDescription);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute("content", redesignDescription);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", redesignTitle);
    expect(await page.locator('script[type="application/ld+json"]').textContent()).not.toContain("Bali");
    expect(redesignTitle).not.toMatch(/Bali/i);
    expect(redesignDescription).not.toMatch(/Bali/i);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /solas-facebook\.png$/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await page.goto("/practitioners");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://localhost:3000/practitioners");
  });

  test("follows the approved client flow", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1, name: /Trusted practitioners/ })).toBeVisible();
    await expect(page.locator('img[src*="solas-hero-pavilion"]')).toBeVisible();
    await expect(page.getByText("IMAGE 01 — Professional group experience")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Discuss your programme" }).first()).toHaveAttribute("href", "/programmes#enquire");
    await expect(page.getByRole("link", { name: "Explore the Guide" }).first()).toHaveAttribute("href", "/practitioners");
    await expect(page.getByText("4.8")).toHaveCount(0);
    await expect(page.getByText("Dec 2024")).toHaveCount(0);
    await expect(page.getByText("Naveen Philip")).toHaveCount(0);

    const html = await page.content();
    expect(html).not.toContain("447793050098");
    expect(html).not.toContain("6281330631030");
    expect(html).not.toContain("wa.me");
    const whatsApp = page.getByRole("button", { name: "Message us on WhatsApp" }).first();
    await expect(whatsApp).toBeVisible();
    const popupPromise = page.waitForEvent("popup");
    await whatsApp.click();
    const popup = await popupPromise;
    await expect(popup).toHaveURL(/phone=6281330631030/);
    await popup.close();
    await expect(page.locator("footer").getByRole("link", { name: "jitesh@solassolas.com" })).toHaveAttribute(
      "href",
      "mailto:jitesh@solassolas.com",
    );
    await expect(page.locator("footer").getByRole("link", { name: "info@solassolas.com" })).toHaveCount(0);
    await expect(page.locator("footer").getByRole("link", { name: "Membership", exact: true })).toHaveAttribute(
      "href",
      "/membership",
    );
    await expect(page.getByRole("heading", { name: "Selected experience" })).toBeVisible();
    await expect(page.getByText("Facilitation & practitioner curation")).toBeVisible();
    await expect(page.getByText("Relationship workshops")).toBeVisible();
    await expect(page.getByText("Human Library collaboration")).toBeVisible();
  });

  test("shows the featured practitioners", async ({ page }) => {
    await page.goto("/");

    const registry = page.getByRole("region", { name: "Featured practitioners" });
    await expect(registry).toBeVisible();
    await expect(registry.locator("article")).toHaveCount(3);
    await expect(registry.getByRole("heading", { level: 3, name: "Kartika Alexandra" })).toBeVisible();
    await expect(registry.getByRole("heading", { level: 3, name: "Indri Hapsari" })).toBeVisible();
    await expect(registry.getByRole("heading", { level: 3, name: "Sandra Echemendia" })).toBeVisible();
    await expect(registry.getByRole("heading", { name: "Rajiv Arapurakal" })).toHaveCount(0);
    await expect(registry.getByRole("link", { name: /Kartika Alexandra/ })).toHaveAttribute(
      "href",
      "/practitioners/kartika-alexandra",
    );
    await expect(registry.getByText("Works with subconscious patterns, trauma and nervous-system regulation to support lasting change in wellbeing, relationships and performance.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Explore the full Guide" })).toHaveAttribute("href", "/practitioners");
    await expect(page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "The Guide" })).toHaveAttribute(
      "href",
      "/practitioners",
    );
  });

  test("opens the mobile menu without crowding the programmes link", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(menu.getByRole("link", { name: "Discuss your programme" })).toHaveAttribute("href", "/programmes#enquire");
    await expect(menu.getByRole("link", { name: "Membership", exact: true })).toBeVisible();
    await expect(menu.getByRole("link", { name: "About", exact: true })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow).toBe(false);
  });

  test("keeps the featured practitioners usable at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const registry = page.getByRole("region", { name: "Featured practitioners" });
    await expect(registry.locator("article")).toHaveCount(3);
    await expect(registry.getByRole("heading", { name: "Kartika Alexandra" })).toBeVisible();
    await expect(page.getByText("Facilitation & practitioner curation")).toBeVisible();
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasOverflow).toBe(false);
  });
});
