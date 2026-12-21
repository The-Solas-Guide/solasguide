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
  ["Considered selection", "We consider practitioners individually, taking into account their professional experience, training and approach."],
  ["Professional verification", "We review relevant claims and credentials and seek supporting evidence where appropriate."],
  ["Editorial independence", "The Solas Guide retains responsibility for the editorial content it publishes. Membership fees do not purchase favourable coverage or guarantee publication."],
  ["Appropriate introductions", "When considering practitioners for programmes, we take into account the group's needs and the suitability of the practitioner's experience and approach."],
] as const;

const credentials = [
  "Over 20 years of business and organisational change experience.",
  "Certified Gottman Seven Principles Leader.",
  "Selected previous professional experience: Chanel, Freshfields Bruckhaus Deringer, Norton Rose Fulbright and NHS England.",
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
          <p>Finding a practitioner has become increasingly easy. Understanding their experience, training and suitability can be much more difficult.</p>
          <p>The Solas Guide was created to make it easier to find people doing good work.</p>
          <p>We take the time to understand practitioners, review their professional experience and verify relevant credentials.</p>
          <p>The knowledge and relationships we develop also inform the programmes we create for organisations and groups.</p>
        </PageHero>

        <section id="editorial-standards" className="rd-frame rd-section">
          <span id="standards" />
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Our approach to independent review.</h2>
          <div className="rd-features" style={{ marginTop: "2rem" }}>
            {standards.map(([heading, copy]) => (
              <article key={heading}>
                <h3 className="rd-display">{heading}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <p className="rd-body" style={{ marginTop: "1.5rem" }}>
            Our editorial review provides useful information and greater confidence. It does not guarantee individual outcomes or replace appropriate professional advice.
          </p>
        </section>

        <section className="rd-frame rd-section">
          <div className="rd-split-inner rd-founder-split">
            {portrait ? <SiteSlot slot={portrait} image={images["10"]} /> : null}
            <div>
              <p className="rd-eyebrow">The founder</p>
              <h2 className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Jitesh Patel</h2>
              <p>Founder, The Solas Guide</p>
              <p>Originally from London and now based in Bali, Jitesh brings over 20 years of experience in business and organisational change, having worked with organisations including Chanel, Freshfields Bruckhaus Deringer, Norton Rose Fulbright and NHS England.</p>
              <p>His work has centred on the people side of change, helping individuals, teams and organisations navigate new ways of working.</p>
              <p>A certified Gottman Seven Principles Leader, Jitesh also designs and facilitates programmes focused on relationships, connection and personal development. His experience includes working with YPO, Green School Bali and the Ubud Writers &amp; Readers Festival.</p>
              <p>He founded The Solas Guide to make trusted wellness expertise easier to discover and to bring experienced practitioners together through a professional community.</p>
              <p>Today, he combines his corporate background, facilitation experience and practitioner relationships to design bespoke programmes for leadership groups, professional communities and retreat organisers.</p>
              <p>Based in Bali. Available internationally.</p>
              <ul className="rd-plain-list">
                {credentials.map((item) => <li key={item}>{item}</li>)}
              </ul>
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
