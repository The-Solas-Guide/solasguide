import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/redesign/blocks";
import { EnquireForm } from "@/components/redesign/enquire-form";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { bookCallHref } from "@/lib/membership-content";
import { redesignContact } from "@/lib/redesign-content";
import { getSiteImageMap, siteSlot } from "@/lib/site-images";

export const metadata: Metadata = {
  title: { absolute: "Leadership Retreats & Bespoke Wellness Programmes in Bali | The Solas Guide" },
  description: "From a single facilitated session to a multi-day retreat, we design programmes around your group's objectives and bring together experienced practitioners.",
  alternates: { canonical: "/programmes" },
  openGraph: {
    title: "Leadership Retreats & Bespoke Wellness Programmes in Bali | The Solas Guide",
    description: "From a single facilitated session to a multi-day retreat, we design programmes around your group's objectives and bring together experienced practitioners.",
    url: "/programmes",
  },
};

export const dynamic = "force-dynamic";

function picture(id: string, images: Awaited<ReturnType<typeof getSiteImageMap>>) {
  const defined = siteSlot(id);
  if (!defined) return null;
  return <SiteSlot slot={defined} image={images[id]} />;
}

const expertise = [
  ["Leadership & personal development", "Leadership styles, values and self-awareness."],
  ["Relationships & group dynamics", "Communication, connection and facilitated conversations."],
  ["Resilience & wellbeing", "Managing pressure, recovery and sustainable performance."],
  ["Experiential learning", "Facilitated group activities and opportunities to explore new perspectives."],
  ["Mind-body practices", "Movement, breathwork and meditation."],
  ["Cultural experiences", "Selected experiences rooted in Bali's culture and traditions."],
] as const;

export default async function ProgrammesPage() {
  const images = await getSiteImageMap();
  return (
    <RedesignShell>
      <main id="main-content">
        <PageHero
          title="Programmes designed around your group."
          imageId="05"
          images={images}
          primary={{ href: "#enquire", label: "Discuss your programme" }}
          variant="banner"
        >
          <p>We design and coordinate bespoke programmes for leadership teams, YPO chapters and forums, corporate groups and retreat organisers. From a single workshop to a multi-day retreat, we bring together the expertise your group needs.</p>
        </PageHero>

        <section className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Who we work with</h2>
          <article id="leadership" style={{ marginTop: "2rem" }}>
            <div className="rd-split-inner">
              <div>
                <h3 className="rd-display" style={{ fontSize: "clamp(1.5rem, 2vw, 2rem)" }}>Leadership &amp; professional groups</h3>
                <p>For leadership teams, YPO chapters and forums, corporate groups and professional communities.</p>
                <p>We design programmes that give groups time to explore new perspectives, strengthen relationships and address the personal and professional challenges that matter to them.</p>
                <p><Link className="rd-text-link" href="#enquire">Discuss your group&apos;s plans</Link></p>
              </div>
              {picture("08", images)}
            </div>
          </article>
          <article id="retreat-organisers" className="rd-follow">
            <div className="rd-split-inner rd-split-flip">
              <div>
                <h3 className="rd-display" style={{ fontSize: "clamp(1.35rem, 2vw, 1.75rem)" }}>Retreat organisers &amp; travel partners</h3>
                <p>We help retreat organisers, travel advisors and hospitality partners find suitable practitioners and develop programmes that reflect the needs of their guests.</p>
                <p>Our involvement can range from sourcing a particular specialist to designing and coordinating the agreed programme.</p>
                <p><Link className="rd-text-link" href="#enquire">Discuss your retreat</Link></p>
              </div>
              {picture("06", images)}
            </div>
          </article>
        </section>

        <section className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>What a programme can include</h2>
          <p className="rd-body" style={{ marginTop: "1rem" }}>Depending on your group&apos;s interests and objectives, we can bring together expertise across a range of disciplines.</p>
          <div className="rd-expertise">
            {expertise.map(([heading, copy]) => (
              <article key={heading}>
                <h3 className="rd-display">{heading}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem" }}>Single experiences · Full-day programmes · Multi-day retreats</p>
        </section>

        <section className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>How we work</h2>
          <ol className="rd-steps rd-steps-4">
            <li><p className="rd-eyebrow">01</p><h3 className="rd-display">Understand</h3><p>Establish your group&apos;s objectives, requirements, dates and budget.</p></li>
            <li><p className="rd-eyebrow">02</p><h3 className="rd-display">Design</h3><p>Develop a programme around the time available and what you want to achieve.</p></li>
            <li><p className="rd-eyebrow">03</p><h3 className="rd-display">Select</h3><p>Recommend and brief practitioners suited to your group&apos;s needs.</p></li>
            <li><p className="rd-eyebrow">04</p><h3 className="rd-display">Coordinate</h3><p>Bring together the agreed programme elements and support delivery.</p></li>
          </ol>
          <div className="rd-statement">
            <p className="rd-display">We know the people behind the programmes.</p>
            <p>Our recommendations are informed by our editorial review of practitioners, our conversations with them and our understanding of how they work.</p>
            <p>We select people for their suitability to your group, not simply the services they offer.</p>
            <p><Link className="rd-text-link" href="/practitioners">Meet our practitioners</Link></p>
          </div>
        </section>

        <section id="selected-experience" className="rd-frame rd-section">
          <p className="rd-eyebrow">Selected experience</p>
          <h2 className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Our work in practice.</h2>
          <p className="rd-body">Selected facilitation, programme contributions and collaborations by our founder and The Solas Guide.</p>
          <article className="rd-case-feature">
            <div className="rd-split-inner">
              <div>
                <p className="rd-eyebrow">Professional groups</p>
                <h3 className="rd-display">YPO</h3>
                <p>Facilitation &amp; practitioner curation</p>
                <p>Jitesh facilitated a couples connection session for 30 couples at a YPO leadership retreat. His work with YPO has also included identifying and sourcing specialist practitioners.</p>
                <figure className="rd-quote">
                  <blockquote>
                    <p>“There are absolutely wonderful comments on our group, even from the sceptics.”</p>
                  </blockquote>
                  <figcaption>— YPO Retreat Leadership Team</figcaption>
                </figure>
              </div>
              {picture("07", images)}
            </div>
          </article>
          <div className="rd-support-cases">
            <article>
              <p className="rd-eyebrow">Community &amp; relationships</p>
              <h3 className="rd-display">Green School Bali</h3>
              <p>Lovers &amp; Fighters · Are We Good?</p>
              <p>Jitesh designed and facilitated two relationship workshops for the Green School community, exploring communication, conflict and connection through research-informed tools and practical exercises.</p>
            </article>
            <article>
              <p className="rd-eyebrow">Cultural collaboration</p>
              <h3 className="rd-display">Ubud Writers &amp; Readers Festival</h3>
              <p>Human Library · October 2026</p>
              <p>Jitesh hosted Human Library conversations featuring Solas Guide members Kartika Alexandra and Ibu Ida Resi Alit, bringing their different perspectives and practices to the festival audience.</p>
            </article>
          </div>
        </section>

        <section id="enquire" className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Discuss your programme.</h2>
          <p className="rd-body">Whether you have a clear brief or are still exploring ideas, we&apos;d be happy to discuss what might work for your group.</p>
          <div style={{ marginTop: "1.5rem" }}>
            <EnquireForm />
          </div>
          <p style={{ marginTop: "1.25rem" }}>
            Prefer to speak directly?{" "}
            <a className="rd-text-link" href={bookCallHref} target="_blank" rel="noopener noreferrer">Book a discovery call.</a>
          </p>
          <div className="rd-direct-contact">
            <a className="rd-button rd-button-secondary" href="https://wa.me/6281330631030" target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
            <a className="rd-button rd-button-secondary" href={`mailto:${redesignContact.email}`}>Email Jitesh</a>
          </div>
          <div className="rd-split-inner rd-contact-split">
            {picture("10", images)}
            <div>
              <p className="rd-eyebrow">Your point of contact</p>
              <h3 className="rd-display">Jitesh Patel</h3>
              <p>Founder, The Solas Guide</p>
              <p>Jitesh brings over 20 years of experience in business and organisational change, having worked with international organisations across multiple sectors.</p>
              <p>A Gottman Seven Principles Leader with experience in facilitation and practitioner curation, he combines his corporate background with an independently reviewed practitioner network.</p>
              <p>He works directly with organisers from the initial conversation through to programme design and agreed delivery.</p>
            </div>
          </div>
        </section>
      </main>
    </RedesignShell>
  );
}
