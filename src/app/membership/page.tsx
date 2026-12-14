import type { Metadata } from "next";
import Link from "next/link";
import { SolasTableBooking } from "@/components/membership/solas-table-booking";
import { MembershipDisclosure } from "@/components/membership/disclosure";
import { PageHero, SectionTitle } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { WhatsAppMessage } from "@/components/contact/whatsapp-message";
import {
  applyHref,
  bookCallHref,
  learningOffer,
  membershipBenefits,
  membershipCommunityLead,
  membershipDescription,
  membershipFaqs,
  membershipFeeLine,
  membershipPromiseClose,
  membershipPromises,
  membershipSteps,
  membershipTitle,
} from "@/lib/membership-content";
import { getSiteImageMap, siteSlot } from "@/lib/site-images";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: membershipTitle },
  description: membershipDescription,
  alternates: { canonical: "/membership" },
  openGraph: { title: membershipTitle, description: membershipDescription, url: "/membership" },
};

export default async function MembershipPage() {
  const images = await getSiteImageMap();
  return (
    <RedesignShell>
      <main id="main-content">
        <PageHero
          eyebrow="The practitioner community"
          title="For practitioners committed to the quality of their work."
          imageId="M01"
          images={images}
          primary={{ href: "#membership-terms", label: "Explore membership" }}
        >
          <p>{membershipCommunityLead}</p>
          <p>You see and approve your profile before you pay.</p>
        </PageHero>
        <section className="rd-frame rd-section">
          <SectionTitle title="More than a listing." />
          <div className="rd-features" style={{ marginTop: "2rem" }}>
            {membershipBenefits.map((benefit) => (
              <article key={benefit.title}>
                <h3 className="rd-display">{benefit.title}</h3>
                <p>{benefit.copy}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="rd-frame rd-section" id="membership-terms">
          <p className="rd-body">{membershipFeeLine}</p>
          <div style={{ marginTop: "2.75rem" }}>
            <p className="rd-display" style={{ margin: 0, fontSize: "1.75rem" }}>USD 350 a year, about USD 29 a month.</p>
          </div>
          <div style={{ marginTop: "2.75rem" }}>
            <h2 className="rd-display" style={{ margin: 0, fontSize: "2rem" }}>Our promise</h2>
            <ul style={{ marginTop: "1rem", paddingLeft: "1.1rem" }}>
              {membershipPromises.map((promise) => <li key={promise} style={{ marginTop: "0.75rem" }}>{promise}</li>)}
            </ul>
            <p style={{ marginTop: "1.25rem" }}>{membershipPromiseClose}</p>
            <p style={{ marginTop: "1.5rem" }}><Link className="rd-button rd-button-primary" href={applyHref}>Apply now</Link></p>
          </div>
        </section>
        <section className="rd-band">
          <div className="rd-frame rd-section">
            <SectionTitle title="A space for practitioners to connect.">
              <p>The Solas Table brings practitioners together over a meal. There is no regular table price on this page.</p>
            </SectionTitle>
            <div style={{ marginTop: "1.5rem" }}>
              <SolasTableBooking />
            </div>
          </div>
        </section>
        <section className="rd-frame rd-section">
          {siteSlot("M02") ? <SiteSlot slot={siteSlot("M02")!} image={images.M02} /> : null}
        </section>
        <section className="rd-frame rd-section" id="join">
          <SectionTitle title="A clear process. You pay last." />
          <ol className="rd-features" style={{ listStyle: "none", padding: 0 }}>
            {membershipSteps.map(([number, title, copy]) => (
              <li key={number}><p className="rd-eyebrow">{number}</p><h3 className="rd-display">{title}</h3><p>{copy}</p></li>
            ))}
          </ol>
          <div>
            {membershipFaqs.map((item) => (
              <MembershipDisclosure key={item.question} title={item.question}><p>{item.answer}</p></MembershipDisclosure>
            ))}
          </div>
          <p>{learningOffer} <Link href="/working-in-bali">Working in Bali briefing</Link></p>
          <div className="rd-actions">
            <a className="rd-button rd-button-secondary" href={bookCallHref} target="_blank" rel="noopener noreferrer">Book a call with Jitesh</a>
            <WhatsAppMessage className="rd-button rd-button-secondary">WhatsApp</WhatsAppMessage>
          </div>
        </section>
      </main>
    </RedesignShell>
  );
}
