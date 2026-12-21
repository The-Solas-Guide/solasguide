import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { getSiteImageMap, siteSlot } from "@/lib/site-images";

const title = "About The Solas Guide | Independent Editorial Standards";
const description =
  "Why The Solas Guide exists, how we review practitioners, and the professional background of founder Jitesh Patel.";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about" },
};

const standards = [
  ["Who we consider", "We consider practitioners individually, taking into account their professional experience, training and approach to their work."],
  ["What we review", "We review relevant professional claims and credentials and seek supporting evidence where appropriate. The scope of our review reflects the nature of each practitioner's work."],
  ["How we maintain independence", "Applications are reviewed before practitioners are invited to pay for membership. Practitioners can review their proposed profiles for accuracy, while The Solas Guide retains responsibility for its editorial content and publication decisions."],
  ["How we recommend practitioners", "When considering practitioners for programmes, we look at their experience, approach and suitability for the needs of the group."],
] as const;

export default async function AboutPage() {
  const images = await getSiteImageMap();
  const portrait = siteSlot("10");
  return (
    <RedesignShell>
      <main id="main-content">
        <PageHero
          eyebrow="About The Solas Guide"
          title={<>Wellness has grown.<br />Trust needs to keep pace.</>}
          imageId="03"
          images={images}
          primary={null}
        >
          <p>Finding a wellness practitioner has become easier. Understanding their experience, training and suitability remains more difficult.</p>
          <p>The Solas Guide was created to help people make better-informed choices and recognise practitioners whose work deserves to be better understood.</p>
          <p>Our knowledge of these practitioners also informs the programmes we design for organisations and groups.</p>
        </PageHero>

        <section id="editorial-standards" className="rd-frame rd-section">
          <span id="standards" />
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Our editorial standards</h2>
          <div className="rd-features" style={{ marginTop: "2rem" }}>
            {standards.map(([heading, copy]) => (
              <article key={heading}>
                <h3 className="rd-display">{heading}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <p className="rd-body" style={{ marginTop: "1.5rem" }}>
            Our editorial review is intended to help people make better-informed decisions. It does not guarantee individual outcomes or replace appropriate professional advice.
          </p>
        </section>

        <section className="rd-frame rd-section">
          <div className="rd-split-inner rd-founder-split">
            {portrait ? <SiteSlot slot={portrait} image={images["10"]} /> : null}
            <div>
              <p className="rd-eyebrow">The founder</p>
              <h2 className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Jitesh Patel</h2>
              <p>Founder, The Solas Guide</p>
              <p>Originally from London and now based in Bali, Jitesh brings over 20 years of experience in business and organisational change, with previous professional experience including Chanel, Freshfields Bruckhaus Deringer, Norton Rose Fulbright and NHS England.</p>
              <p>His work has focused on people, teams and how organisations navigate change.</p>
              <p>A Gottman Seven Principles Leader, Jitesh also designs and facilitates experiences focused on relationships, connection and personal development. His facilitation and collaborative work includes YPO, Green School Bali and the Ubud Writers &amp; Readers Festival.</p>
              <p>He founded The Solas Guide to make trusted practitioner expertise easier to discover and develop a professional community around the quality of their work.</p>
              <p>Today, he combines his corporate experience, facilitation skills and practitioner relationships to design bespoke programmes for leadership teams, professional groups and retreat organisers.</p>
              <p>Based in Bali. Available internationally.</p>
            </div>
          </div>
        </section>

        <section className="rd-frame rd-section">
          <div className="rd-features">
            <article>
              <h2 className="rd-display">Explore the Guide</h2>
              <p>Meet the practitioners behind The Solas Guide.</p>
              <p><Link className="rd-button rd-button-primary" href="/practitioners">Explore the Guide</Link></p>
            </article>
            <article>
              <h2 className="rd-display">Explore programmes</h2>
              <p>Discover how we can work with your group.</p>
              <p><Link className="rd-button rd-button-secondary" href="/programmes">Explore programmes</Link></p>
            </article>
          </div>
        </section>
      </main>
    </RedesignShell>
  );
}
