import { describe, expect, it } from "vitest";
import { legalPlaceholders, privacySections, termsSections } from "@/lib/legal-content";

const text = JSON.stringify({ privacySections, termsSections });

describe("legal pages", () => {
  it("marks unknown operator details instead of inventing them", () => {
    for (const placeholder of legalPlaceholders) {
      expect(text).toContain(placeholder);
    }
    expect(text).not.toMatch(/\b(Jl\.|Street|Road|Suite)\b/);
    expect(text).not.toContain("governed by the laws of");
    expect(text).not.toContain("jitesh@");
    expect(text).not.toContain("operations@example.com");
    expect(text).not.toContain("22 seats");
    expect(text).toContain("newsletter sign-up");
    expect(text).toContain("first name, last name, primary modality, email address, and WhatsApp number");
    expect(text).not.toContain("The Letter sign-up is not collecting details");
    expect(text).not.toContain("not open on this website yet");
  });

  it("describes the services the website actually uses", () => {
    expect(text).toContain("Supabase");
    expect(text).toContain("Vercel");
    expect(text).toContain("MailerSend");
    expect(text).toContain("Airtable");
    expect(text).toContain("Tally");
    expect(text).toContain("Cal.com");
    expect(text).toContain("WhatsApp");
    expect(text).toContain("Law No. 27 of 2022");
    const lowered = text.toLowerCase();
    expect(lowered).not.toContain(["non", "refundable"].join("-"));
    expect(lowered).not.toContain(["non", "refundable"].join(""));
    expect(lowered).not.toContain(["not", "refundable"].join(" "));
    expect(text).toContain("Once your profile is live, the fee for that year is final, because the checking and writing are done.");
    expect(text).toContain("Introductions are not guaranteed");
  });
});
