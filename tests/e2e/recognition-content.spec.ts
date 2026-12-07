import { expect, test } from "@playwright/test";

test.describe("homepage recognition content", () => {
  test("shows the approved recognition process without verification content", async ({ page }) => {
    await page.goto("/");

    const recognition = page.locator("#recognition");

    await expect(
      recognition.getByRole("heading", {
        level: 2,
        name: "Recognition is earned through verification.",
      }),
    ).toBeVisible();
    await expect(
      recognition.getByText(
        "Every practitioner is reviewed before being recognised by The Solas Guide.",
        { exact: true },
      ),
    ).toBeVisible();
    await expect(
      recognition.getByText(
        "We look at professional standing, experience, training and contribution to practice, and verify the claims we publish where they can be independently corroborated.",
        { exact: true },
      ),
    ).toBeVisible();
    const processStatement = recognition.locator("p").filter({
      hasText: "What we publish can't be bought.",
    });
    await expect(processStatement).toContainText(
      "What we publish can't be bought. We publish only the claims we've checked, and our editorial judgement is independent.",
    );

    const standards = [
      [
        "Independent Review",
        "We review professional history, training and the information that can be independently verified.",
      ],
      [
        "Editorial Profile",
        "Every profile is written and maintained by Solas to give readers a clear and consistent picture of the practitioner and their work.",
      ],
      [
        "Thoughtful Introductions",
        "If you would like help choosing, tell us what you are looking for and we’ll suggest who we think may be worth speaking to.",
      ],
    ] as const;

    for (const [title, description] of standards) {
      await expect(recognition.getByRole("heading", { level: 3, name: title })).toBeVisible();
      await expect(recognition.getByText(description, { exact: true })).toBeVisible();
    }

    await expect(page.locator("footer").getByRole("link", { name: "How Recognition Works" })).toHaveAttribute(
      "href",
      "/#recognition",
    );
    await expect(page.locator('a[href="/verify"]')).toHaveCount(0);
    const statisticCards = page.locator("#why-solas > div:last-child > div");
    for (const [value, label] of [
      ["6", "Practitioners in Volume One"],
      ["8", "Practice Disciplines"],
      ["100%", "Reviewed before publication"],
    ] as const) {
      const statistic = statisticCards.filter({ hasText: value }).filter({ hasText: label });
      await expect(statistic).toHaveCount(1);
      await expect(statistic.getByText(value, { exact: true })).toBeVisible();
      await expect(statistic.getByText(label, { exact: true })).toBeVisible();
    }
  });
});
