/** Quiet status shown on a practitioner card. Change the wording here only. */
export const onBreakStatusLabel = "On a break";

export const practitionerCardStatus: Readonly<Record<string, string>> = {
  "livy-von-goh": onBreakStatusLabel,
};

/** A card summary that only restates a break, such as "***Maternity Break***". */
export function isBreakNote(summary: string) {
  const plain = summary.replaceAll("*", "").trim();
  return plain.length > 0 && plain.length <= 48 && /break/i.test(plain);
}
