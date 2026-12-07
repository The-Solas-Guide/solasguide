import type { ReactNode } from "react";

/** Renders *emphasis*, **strong**, and ***strong emphasis*** so asterisks are not shown as raw text. */
export function EmphasisText({ text }: { text: string }) {
  const parts = text.split(/(\*{1,3}[^*]+\*{1,3})/g);
  return parts.map((part, index) => {
    const match = part.match(/^(\*{1,3})([^*]+)\1$/);
    if (!match) {
      const plain = part.replaceAll("*", "");
      return plain ? <span key={index}>{plain}</span> : null;
    }
    const marks = match[1].length;
    const content = match[2];
    let node: ReactNode = content;
    if (marks >= 2) node = <strong className="font-semibold">{node}</strong>;
    if (marks === 1 || marks === 3) node = <em>{node}</em>;
    return <span key={index}>{node}</span>;
  });
}
