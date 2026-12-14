import type { Metadata } from "next";
import { EnquireForm } from "@/components/redesign/enquire-form";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { bookCallHref } from "@/lib/membership-content";
import { guideEmail } from "@/lib/public-journeys";
import { getSiteImageMap, siteSlot } from "@/lib/site-images";

export const metadata: Metadata = {
  title: "Tell us what you’re planning",
  description: "Start a conversation about your group, your plans and what you would like to achieve.",
  alternates: { canonical: "/enquire" },
};

export const dynamic = "force-dynamic";

export default async function EnquirePage() {
  const images = await getSiteImageMap();
  const portrait = siteSlot("E01");
  return (
    <RedesignShell>
      <main id="main-content" className="rd-frame rd-section">
        <p className="rd-eyebrow">Start a conversation</p>
        <h1 className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(2.25rem, 6vw, 4rem)" }}>Tell us what you’re planning.</h1>
        <p className="rd-body">We start by understanding your group, your plans and what you would like to achieve. You don’t need to have everything decided.</p>
        <div className="rd-split-inner" style={{ marginTop: "2rem" }}>
          <EnquireForm />
          <div>
            <h2 className="rd-display" style={{ fontSize: "1.75rem" }}>A personal conversation.</h2>
            <p>Jitesh Patel, founder of The Solas Guide, works directly with organisers.</p>
            <p><a className="rd-text-link" href={bookCallHref} target="_blank" rel="noopener noreferrer">Book a call</a></p>
            <p><a className="rd-text-link" href={`mailto:${guideEmail}`}>{guideEmail}</a></p>
            {portrait ? <SiteSlot slot={portrait} image={images.E01} /> : null}
          </div>
        </div>
      </main>
    </RedesignShell>
  );
}
