import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionTitle } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { discussProgrammeHref } from "@/lib/redesign-content";
import { getSiteImageMap, siteSlot } from "@/lib/site-images";

export const metadata: Metadata = {
  title: "For retreat organisers and travel partners",
  description: "Local knowledge, experienced practitioners and programme design for organisers bringing groups together.",
  alternates: { canonical: "/retreat-organisers" },
};

export const dynamic = "force-dynamic";

export default async function RetreatOrganisersPage() {
  const images = await getSiteImageMap();
  const picture = (id: string) => {
    const slot = siteSlot(id);
    return slot ? <SiteSlot slot={slot} image={images[id]} /> : null;
  };
  return (
    <RedesignShell>
      <main id="main-content">
        <PageHero
          eyebrow="For retreat organisers and travel partners"
          title="A trusted partner for your next retreat."
          imageId="R01"
          images={images}
          primary={{ href: discussProgrammeHref, label: "Discuss your retreat" }}
        >
          <p>Local knowledge, experienced practitioners and thoughtfully designed programmes, shaped around your guests and your vision.</p>
          <p>Whether you need a particular practitioner or support with a wider programme, we can help bring the right people and experiences together.</p>
        </PageHero>
        <section className="rd-frame rd-section">
          <SectionTitle title="Finding the right people takes time.">
            <p>Bali offers an extraordinary range of practitioners and experiences. For organisers working from overseas, understanding who is suitable for a particular group can be difficult. Our relationships with practitioners allow us to make more considered recommendations. Introductions are considered, not guaranteed.</p>
          </SectionTitle>
        </section>
        <section className="rd-frame rd-section">
          <SectionTitle title="How we can help" />
          <div className="rd-features" style={{ marginTop: "2rem" }}>
            {[
              ["Programme design", "Develop a coherent programme that reflects your retreat’s purpose, audience and desired experience."],
              ["Practitioner selection", "Identify and brief practitioners whose expertise and approach complement your programme."],
              ["Experience sourcing", "Introduce relevant cultural, wellness and personal development experiences."],
              ["Programme coordination", "Coordinate agreed elements and practitioner delivery, with support matched to the retreat."],
            ].map(([title, copy]) => (
              <article key={title}><h3 className="rd-display">{title}</h3><p>{copy}</p></article>
            ))}
          </div>
          <p className="rd-body">We can contribute to selected parts of your retreat or work with you on the wider programme.</p>
        </section>
        <section className="rd-frame rd-section">
          <SectionTitle title="Local knowledge. A wider perspective.">
            <p>Based in Bali, we work with people who understand the island and the experiences it can offer. We also understand the expectations of international organisers and their guests.</p>
          </SectionTitle>
          <div className="rd-features" style={{ marginTop: "1.5rem" }}>{picture("R02")}{picture("R03")}</div>
        </section>
        <section className="rd-frame rd-section">
          <SectionTitle title="People you can trust.">
            <p>Our recommendations are informed by the Guide’s editorial review of practitioners: their experience, training and approach.</p>
          </SectionTitle>
          <p><Link className="rd-button rd-button-secondary" href="/practitioners">Explore the Guide</Link></p>
        </section>
        <section className="rd-on-dark rd-section">
          <div className="rd-frame">
            <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(2rem, 5vw, 3rem)" }}>Tell us about your retreat.</h2>
            <p className="rd-body">Share your plans, the people you are bringing together and what you want them to experience.</p>
            <p><Link className="rd-button rd-button-on-dark" href={discussProgrammeHref}>Start a conversation</Link></p>
          </div>
        </section>
      </main>
    </RedesignShell>
  );
}
