import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EmphasisText } from "@/components/practitioners/emphasis";
import { isBreakNote } from "@/lib/practitioner-status";

describe("EmphasisText", () => {
  it("does not leave markdown asterisks in the markup", () => {
    const html = renderToStaticMarkup(<EmphasisText text="***Maternity Break***" />);
    expect(html).not.toContain("*");
    expect(html).toContain("Maternity Break");
    expect(html).toContain("<em>");
    expect(html).toContain("<strong");
  });

  it("treats a short break note as something the card can hide", () => {
    expect(isBreakNote("***Maternity Break***")).toBe(true);
    expect(isBreakNote("Supports people through sleep and dream practice, including a break between retreats.")).toBe(false);
  });
});
