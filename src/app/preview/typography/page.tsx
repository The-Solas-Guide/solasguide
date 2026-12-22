import type { Metadata } from "next";
import { RedesignShell } from "@/components/redesign/shell";

export const metadata: Metadata = {
  title: { absolute: "Typography comparison" },
  robots: { index: false, follow: false },
};

const options = [
  { id: "a", name: "Option A", faces: "Newsreader and Manrope" },
  { id: "b", name: "Option B", faces: "Libre Baskerville and DM Sans" },
  { id: "c", name: "Option C", faces: "Playfair Display and Inter" },
  { id: "d", name: "Option D", faces: "Fraunces and Inter, the current site" },
] as const;

export default function TypographyPreviewPage() {
  return (
    <main>
      {options.map((option) => (
        <RedesignShell key={option.id} pairing={option.id} showChrome={false}>
          <article className="rd-frame rd-section" aria-labelledby={`type-${option.id}`}>
            <p className="rd-eyebrow">{option.name}</p>
            <h1 id={`type-${option.id}`} className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(2.25rem, 6vw, 4.25rem)" }}>
              Trusted practitioners.
              <br />
              Thoughtfully designed programmes.
            </h1>
            <p className="rd-body" style={{ marginTop: "1.25rem" }}>
              The Solas Guide brings together independently reviewed wellness practitioners and designs bespoke programmes for leadership groups, organisations and retreat organisers.
            </p>
            <p className="rd-body" style={{ marginTop: "0.75rem" }}>
              {option.faces}. Navigation and buttons use the sans. Headlines use the serif.
            </p>
            <p style={{ marginTop: "1.25rem" }}>
              <span className="rd-button rd-button-primary">Discuss your programme</span>
            </p>
          </article>
        </RedesignShell>
      ))}
    </main>
  );
}
