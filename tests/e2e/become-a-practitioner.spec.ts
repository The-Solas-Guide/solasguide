import { expect, test } from "@playwright/test";
import {
  SOLAS_LETTER_SIGNUP_FORM_URL,
  SOLAS_TABLE_BOOKING_FORM_URL,
  isNextTableUpcoming,
} from "../../src/lib/membership-content";

test("explains practitioner membership", async ({ page }) => {
  await page.goto("/become-a-practitioner");
  await expect(page).toHaveURL(/\/membership$/);
  await expect(page).toHaveTitle("Wellness Practitioner Membership & Community | The Solas Guide");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://localhost:3000/membership");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Wellness Practitioner Membership & Community | The Solas Guide",
  );
  await expect(page.getByRole("heading", { level: 1, name: "For practitioners committed to the quality of their work." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The Solas Table" })).toBeVisible();
  await expect(page.getByText("We've been bringing practitioners from different disciplines together over a shared meal to connect, learn about one another's work and build professional relationships.")).toBeVisible();
  await expect(page.getByText("Since September 2026")).toHaveCount(0);
  await expect(page.getByText("Our community in practice")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Developing your practice." })).toBeVisible();
  await expect(page.getByText("Being good at what you do and building a sustainable practice require different skills. We bring in people with relevant expertise to help practitioners navigate both.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Practising in Bali" })).toBeVisible();
  await expect(page.getByText("September 2026")).toBeVisible();
  await expect(page.getByRole("heading", { name: "The Business Sustainability Blueprint" })).toBeVisible();
  await expect(page.getByText("With Nikki Heyder")).toBeVisible();
  await expect(page.getByText("November 2026")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Learning from one another." })).toHaveCount(0);
  await expect(page.getByText("USD 350 per year")).toBeVisible();
  await expect(page.getByText("If accepted, review and approve your proposed editorial profile.")).toBeVisible();
  await expect(page.getByText("we refund your fee in full within seven days.").first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "A personal commitment" })).toHaveCount(0);
  await expect(page.getByText("If after six months membership hasn't been worth it to you")).toHaveCount(0);
  await expect(page.locator("footer").getByRole("link", { name: "jitesh@solassolas.com" })).toHaveAttribute("href", "mailto:jitesh@solassolas.com");
  await expect(page.getByText("USD 200")).toHaveCount(0);
  await expect(page.getByText("Sari Hati School Warung, Sayan, Ubud")).toHaveCount(0);
  await expect(page.getByText("Thursday 10 December 2026")).toHaveCount(0);
  await expect(page.getByText("IDR 350k, including a welcome drink and dinner.")).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Membership" })).toHaveAttribute("href", "/membership");
  await expect(page.getByText("Solas does not provide immigration, legal or permit services.")).toHaveCount(0);
  await expect(page.getByText("Where the work fits, members can host events and retreats and practise through our Indonesian company, PT PMA Lejit Connections Bali. We discuss this on a call.")).toHaveCount(0);
  await page.getByRole("button", { name: "Can I apply if I am based outside Bali?" }).click();
  await expect(page.getByText("Practitioners based outside Bali are welcome to get in touch about eligibility.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Working in Bali briefing" })).toHaveAttribute("href", "/working-in-bali");
  await expect(page.getByText("It is not a visa or legal service.")).toHaveCount(0);
  await expect(page.getByText("Open briefing · The Solas Guide × Trident Treehouse")).toHaveCount(0);
  await expect(page.getByText("Trident Treehouse")).toHaveCount(0);

  const apply = page.getByRole("link", { name: "Apply for membership" });
  await expect(apply.first()).toBeVisible();
  await expect(page.locator('a[href="https://cal.com/solasguide/solas-discovery-call"]').first()).toBeVisible();
  await expect(page.locator('a[href="https://cal.com/solassolas/30min-private-conversation"]')).toHaveCount(0);
  await expect(apply.first()).toHaveAttribute("href", "/membership/apply");
  await expect(apply.first()).not.toHaveAttribute("target", "_blank");
  await expect(page.getByRole("link", { name: "Get in touch on WhatsApp" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "WhatsApp" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Message us on WhatsApp" })).toBeVisible();
  const membershipHtml = await page.content();
  expect(membershipHtml).not.toContain("447793050098");
  expect(membershipHtml).not.toContain("6281330631030");
  expect(membershipHtml).not.toContain("wa.me");
  await expect(page.locator('a[href="https://tally.so/r/bZqJ5o"]')).toHaveCount(0);
  const book = page.getByRole("link", { name: "Book your place", exact: true });
  const tableButton = page.getByRole("link", { name: "Book your place at the Table", exact: true });
  if (isNextTableUpcoming()) {
    await expect(book).toHaveCount(2);
    for (const link of await book.all()) {
      await expect(link).toHaveAttribute("href", SOLAS_TABLE_BOOKING_FORM_URL);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    await expect(tableButton).toHaveAttribute("href", SOLAS_TABLE_BOOKING_FORM_URL);
  } else {
    await expect(book).toHaveCount(0);
    await expect(tableButton).toHaveCount(0);
  }
  await expect(page.getByText("The booking form is being set up.")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Newsletter", exact: true })).toHaveAttribute("href", SOLAS_LETTER_SIGNUP_FORM_URL);

  await page.goto("/working-in-bali");
  await expect(page).toHaveTitle("Working in Bali · The Solas Guide");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "General information for practitioners considering clients, workshops, retreats or other work in Bali. Not immigration, legal or permit advice.",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://localhost:3000/working-in-bali");
  await expect(page.getByRole("navigation", { name: "On this page" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "I want to see my own clients" })).toBeVisible();
  await expect(page.getByText("There is no simple freelancer visa.")).toBeVisible();
  await expect(page.getByText("The Solas Guide does not provide immigration, legal or permit services.")).toHaveCount(1);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await expect(page.getByText("Trident Treehouse")).toHaveCount(0);

  const html = await page.content();
  const text = await page.locator("body").innerText();
  expect(html.toLowerCase()).not.toContain("solas-table-guest-contacts");
  expect(html).not.toContain("Human Library");
  expect(html).not.toContain("27 Sep");
  expect(html).not.toContain("27 September");
  expect(html).not.toContain("wa.me");
  expect(html).not.toContain("447793050098");
  expect(html).not.toContain("6281330631030");
  expect(html).not.toContain("Manu Ashwalayan");
  expect(text).not.toContain("USD 200");
  expect(text).not.toContain("$200");
  expect(text).not.toContain("Human Library");
  expect(text).not.toContain("no newsletter has been sent");

  await page.goto("/become-a-practitioner/express-interest");
  await expect(page).toHaveURL(/\/membership\/apply$/);
  await expect(page.getByText("Volume One: Bali", { exact: true })).toBeVisible();
  await expect(page.getByText("expanding across Southeast Asia")).toHaveCount(0);
});

test("submits and reviews a practitioner membership application", async ({ page }) => {
  let submittedBody: Record<string, unknown> | undefined;
  const analyticsEvents: unknown[][] = [];

  await page.exposeFunction("captureAnalyticsEvent", (...args: unknown[]) => {
    analyticsEvents.push(args);
  });
  await page.addInitScript(() => {
    const analyticsWindow = window as typeof window & {
      captureAnalyticsEvent: (...args: unknown[]) => void;
      va: (...args: unknown[]) => void;
    };
    analyticsWindow.va = (...args: unknown[]) => analyticsWindow.captureAnalyticsEvent(...args);
  });
  await page.route("**/script.debug.js", (route) => route.abort());

  await page.route("**/api/enquiries/practitioner", async (route) => {
    submittedBody = route.request().postDataJSON() as Record<string, unknown>;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, duplicate: false }),
    });
  });

  await page.goto("/membership/apply");

  await page.getByLabel("Professional role or practice").fill("Yoga teacher and facilitator");
  await page.getByLabel("Practice or business name (optional)").fill("Ubud Practice Studio");
  await page.getByRole("button", { name: "Based in Bali" }).click();
  await page.getByRole("button", { name: "Ubud" }).click();
  await page.getByLabel("Location detail (optional)").fill("Central Ubud");
  await page.getByRole("button", { name: /^Continue/ }).click();

  await page.getByRole("button", { name: "Yoga" }).click();
  await page.getByRole("button", { name: "Other" }).click();
  await page.getByLabel("Other practice").fill("Somatic education");
  await page.getByRole("button", { name: /^Continue/ }).click();

  await page.getByLabel("Relevant experience").fill(
    "I have led individual and small-group yoga sessions in Bali for eight years, with additional training in somatic education.",
  );
  await page.getByLabel("Primary website or profile (optional)").fill("https://example.com/practice");
  await page.getByLabel("Additional link 1 (optional)").fill("https://instagram.com/example");
  await page.getByRole("button", { name: /^Continue/ }).click();

  await page.getByLabel("Full name").fill("Alex Morgan");
  await page.getByLabel("Email address").fill("alex@example.com");
  await page.getByRole("button", { name: "WhatsApp" }).click();
  await page.getByRole("button", { name: /Review your application/ }).click();
  await expect(page.getByText("Add a phone number for phone or WhatsApp follow-up.")).toBeVisible();
  await page.getByLabel("Phone or WhatsApp number").fill("+62 812 555 0100");

  const persistedDraft = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("solas-practitioner-interest-draft-v1") || "null"),
  );
  expect(Object.keys(persistedDraft.draft).sort()).toEqual([
    "area",
    "baliRelationship",
    "practiceAreas",
    "submissionToken",
  ]);
  expect(JSON.stringify(persistedDraft)).not.toContain("alex@example.com");
  expect(JSON.stringify(persistedDraft)).not.toContain("eight years");

  await page.getByRole("button", { name: /Review your application/ }).click();

  await expect(page.getByText("Ubud Practice Studio")).toBeVisible();
  await page.getByRole("button", { name: "Edit your practice" }).click();
  await page.getByLabel("Professional role or practice").fill("Yoga teacher and somatic facilitator");
  await page.getByRole("button", { name: /^Return to review/ }).click();
  await expect(page.getByText("Yoga teacher and somatic facilitator")).toBeVisible();

  await page.getByRole("button", { name: "Send application" }).click();
  await expect(page.getByText("Confirm that we may use these details to review your membership application.")).toBeVisible();
  await page.getByRole("checkbox", { name: /may use these details/ }).check();
  await page.getByRole("button", { name: "Send application" }).click();

  await expect(page.getByRole("heading", { name: "Application received." })).toBeVisible();
  await expect(page.getByText("There's nothing to pay at this stage.")).toBeVisible();
  expect(submittedBody).toMatchObject({
    fullName: "Alex Morgan",
    email: "alex@example.com",
    phone: "+62 812 555 0100",
    contactPreference: "whatsapp",
    consentConfirmed: true,
    practiceName: "Ubud Practice Studio",
    websiteUrl: "https://example.com/practice",
    answers: {
      formVersion: 1,
      professionalRole: "Yoga teacher and somatic facilitator",
      baliRelationship: "based-in-bali",
      area: "ubud",
      locationDetail: "Central Ubud",
      practiceAreas: ["yoga", "other"],
      otherPractice: "Somatic education",
      experienceSummary:
        "I have led individual and small-group yoga sessions in Bali for eight years, with additional training in somatic education.",
      additionalLinks: ["https://instagram.com/example"],
    },
  });

  const eventNames = analyticsEvents
    .filter(([eventType]) => eventType === "event")
    .map(([, event]) => (event as { name?: unknown }).name);
  expect(eventNames).toEqual(expect.arrayContaining([
    "practitioner_interest_started",
    "practitioner_interest_step_completed",
    "practitioner_interest_reviewed",
    "practitioner_interest_submitted",
  ]));
  expect(JSON.stringify(analyticsEvents)).not.toContain("alex@example.com");
});

test("rejects an unreadable practitioner submission", async ({ request }) => {
  const response = await request.post("/api/enquiries/practitioner", {
    data: { answers: "not-an-object" },
  });

  expect(response.status()).toBe(400);
  await expect(response.json()).resolves.toEqual({ error: "The membership application could not be read." });
});

test("recovers from a submission token conflict", async ({ page }) => {
  await page.route("**/api/enquiries/practitioner", (route) => route.fulfill({
    status: 409,
    contentType: "application/json",
    body: JSON.stringify({ error: "This membership application could not be retried." }),
  }));
  await page.goto("/membership/apply");

  await page.getByLabel("Professional role or practice").fill("Yoga teacher");
  await page.getByRole("button", { name: "Based in Bali" }).click();
  await page.getByRole("button", { name: "Ubud" }).click();
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page.getByRole("button", { name: "Yoga" }).click();
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page.getByLabel("Relevant experience").fill(
    "I have supported regular yoga sessions in Bali for more than five years.",
  );
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page.getByLabel("Full name").fill("Alex Morgan");
  await page.getByLabel("Email address").fill("alex@example.com");
  await page.getByRole("button", { name: /Review your application/ }).click();
  await page.getByRole("checkbox", { name: /may use these details/ }).check();
  const originalToken = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("solas-practitioner-interest-draft-v1") || "null").draft.submissionToken,
  );
  await page.getByRole("button", { name: "Send application" }).click();
  await page.getByRole("button", { name: "Start a new application" }).click();

  await expect(page.getByRole("heading", { name: "Tell us about your work." })).toBeFocused();
  await expect(page.getByLabel("Professional role or practice")).toHaveValue("");
  const replacementToken = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("solas-practitioner-interest-draft-v1") || "null").draft.submissionToken,
  );
  expect(replacementToken).not.toBe(originalToken);
});

test("keeps the practitioner journey usable at 390px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/membership");

  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const cta = page.getByRole("link", { name: "Apply for membership" }).first();
  expect((await cta.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await page.goto("/membership/apply");

  await expect.poll(() => page.evaluate(() => localStorage.getItem("solas-practitioner-interest-draft-v1"))).not.toBeNull();
  const initialExpiry = await page.evaluate(() => JSON.parse(
    localStorage.getItem("solas-practitioner-interest-draft-v1") as string,
  ).expiresAt);
  await page.reload();
  const restoredExpiry = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("solas-practitioner-interest-draft-v1") || "null").expiresAt,
  );
  expect(restoredExpiry).toBe(initialExpiry);

  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("button", { name: /^Continue/ }).click();
  const formAlert = page.getByRole("alert").filter({ hasText: "A little more detail is needed" });
  await expect(formAlert).toContainText("Add your professional role or practice.");
  expect(await formAlert.evaluate((element) => element.parentElement === document.activeElement)).toBe(true);
});
