import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EmphasisText } from "@/components/practitioners/emphasis";

describe("EmphasisText", () => {
  it("does not leave markdown asterisks in the markup", () => {
    const html = renderToStaticMarkup(<EmphasisText text="***Maternity Break***" />);
    expect(html).not.toContain("*");
    expect(html).toContain("Maternity Break");
    expect(html).toContain("<em>");
    expect(html).toContain("<strong");
  });
});
