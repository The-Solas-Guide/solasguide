import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionTitle } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { getSiteImageMap, siteSlot } from "@/lib/site-images";

export const metadata: Metadata = {
  title: "About The Solas Guide",
  description: "Why The Solas Guide exists, and how independent review works.",
  alternates: { canonical: "/about" },
};

export const dynamic = "force-dynamic";

const standards = [
  ["Considered selection", "We consider practitioners individually, taking into account their professional experience, training and approach."],
  ["Professional verification", "We review relevant claims and credentials and seek supporting evidence where appropriate. This is not a guarantee of individual outcomes."],
  ["Editorial independence", "The Solas Guide retains responsibility for what it publishes. Membership fees do not purchase favourable coverage or guarantee publication."],
  ["Appropriate introductions", "When considering practitioners for programmes, we take into account the group, the practitioner’s experience and the suitability of their approach. Introductions are considered, not guaranteed."],
  ["Transparency", "The review is meant to give useful information and greater confidence. It is not a substitute for appropriate professional advice."],
] as const;

export default async function AboutPage() {
  const images = await getSiteImageMap();
  const picture = (id: string) => {
    const slot = siteSlot(id);
    return slot ? <SiteSlot slot={slot} image={images[id]} /> : null;
  };
  return (
    <RedesignShell>
      <main id="main-content">
        <PageHero eyebrow="About The Solas Guide" title="Wellness has grown. Trust needs to keep pace." imageId="A01" images={images} primary={{ href: "/practitioners", label: "Explore the Guide" }}>
          <p>The Solas Guide was created to recognise people doing good work and make their expertise easier to discover.</p>
          <p>We believe the quality of the person delivering an experience matters as much as the experience itself.</p>
        </PageHero>
        <section className="rd-frame rd-section">
          <SectionTitle title="Knowing who to trust.">
            <p>Finding a practitioner has become increasingly easy. Understanding their experience, training and suitability can be much more difficult. We take the time to get to know practitioners and review the professional information they share. That knowledge also informs the programmes we create.</p>
          </SectionTitle>
        </section>
        <section id="standards" className="rd-frame rd-section">
          <SectionTitle title="Our approach to independent review." />
          <div className="rd-features" style={{ marginTop: "2rem" }}>
            {standards.map(([title, copy]) => (
              <article key={title}><h3 className="rd-display">{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </section>
        <section className="rd-frame rd-section">
          <div className="rd-split-inner">
            <div>
              <p className="rd-eyebrow">The founder</p>
              <h2 className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Jitesh Patel</h2>
              <div className="rd-body">
                <p>Originally from London and now based in Bali, Jitesh founded The Solas Guide to bring together people whose work he believes deserves to be better understood.</p>
                <p>His professional experience spans organisational change, facilitation and the development of experiences that bring people together. He works directly with practitioners, organisers and professional groups.</p>
                <p>[PLACEHOLDER: expand only from Jitesh’s approved biography. No qualifications have been added here.]</p>
              </div>
            </div>
            {picture("A02")}
          </div>
        </section>
        <section className="rd-frame rd-section">
          <SectionTitle title="Rooted in Bali. International in outlook.">
            <p>Bali is home to a remarkable community of practitioners and is the starting point for The Solas Guide. As the Guide develops, we intend to extend that approach beyond Bali. That is an intention, not current coverage.</p>
          </SectionTitle>
        </section>
        <section className="rd-frame rd-section">
          <div className="rd-features">
            <article>
              <h2 className="rd-display">Explore our practitioners</h2>
              <p>Meet the people behind The Solas Guide.</p>
              <p><Link className="rd-button rd-button-primary" href="/practitioners">Explore the Guide</Link></p>
            </article>
            <article>
              <h2 className="rd-display">Work with Solas</h2>
              <p>Discover how we design programmes around your group.</p>
              <p><Link className="rd-button rd-button-secondary" href="/programmes">Explore programmes</Link></p>
            </article>
          </div>
        </section>
      </main>
    </RedesignShell>
  );
}
