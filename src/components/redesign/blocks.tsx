import Link from "next/link";
import type { ReactNode } from "react";
import { SiteSlot } from "@/components/redesign/site-slot";
import { discussProgrammeHref } from "@/lib/redesign-content";
import { siteSlot, type SiteImageRecord } from "@/lib/site-images";

export function PageHero({
  eyebrow,
  title,
  children,
  imageId,
  images,
  primary = { href: discussProgrammeHref, label: "Discuss your programme" },
  secondary,
  footnote,
  variant = "split",
}: {
  eyebrow?: string;
  title: ReactNode;
  children: ReactNode;
  imageId: string;
  images: Record<string, SiteImageRecord>;
  primary?: { href: string; label: string } | null;
  secondary?: { href: string; label: string };
  footnote?: ReactNode;
  variant?: "split" | "banner";
}) {
  const slot = siteSlot(imageId);
  return (
    <section className={`rd-frame rd-hero${variant === "banner" ? " rd-hero-banner" : ""}`} aria-labelledby="hero-heading">
      <div className="rd-hero-copy">
        {eyebrow ? <p className="rd-eyebrow">{eyebrow}</p> : null}
        <h1 id="hero-heading" className="rd-display">{title}</h1>
        <div className="rd-body" style={{ marginTop: "1.25rem" }}>{children}</div>
        {primary ? (
          <div className="rd-actions">
            <Link className="rd-button rd-button-primary" href={primary.href}>{primary.label}</Link>
            {secondary ? <Link className="rd-button rd-button-secondary" href={secondary.href}>{secondary.label}</Link> : null}
          </div>
        ) : null}
        {footnote ? <p className="rd-hero-note">{footnote}</p> : null}
      </div>
      {slot ? <SiteSlot slot={slot} image={images[imageId]} className={variant === "banner" ? "rd-banner-slot" : undefined} sizes={variant === "banner" ? "100vw" : undefined} /> : null}
    </section>
  );
}

export function Closing({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rd-on-dark rd-section" aria-labelledby="close-heading">
      <div className="rd-frame">
        <h2 id="close-heading" className="rd-display" style={{ margin: 0, fontSize: "clamp(2rem, 5vw, 3.25rem)" }}>{title}</h2>
        <div className="rd-body" style={{ marginTop: "1rem" }}>{children}</div>
        <p style={{ marginTop: "1.5rem" }}>
          <Link className="rd-button rd-button-on-dark" href={discussProgrammeHref}>Discuss your programme</Link>
        </p>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div>
      {eyebrow ? <p className="rd-eyebrow">{eyebrow}</p> : null}
      <h2 className="rd-display" style={{ margin: eyebrow ? "0.75rem 0 0" : 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>{title}</h2>
      {children ? <div className="rd-body" style={{ marginTop: "1rem" }}>{children}</div> : null}
    </div>
  );
}
