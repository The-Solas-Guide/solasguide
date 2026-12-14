import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/redesign/blocks";
import { EnquireForm } from "@/components/redesign/enquire-form";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { getSiteImageMap, previewImagesAllowed, siteSlot } from "@/lib/site-images";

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

function Quote({ quote }: { quote: string }) {
  return (
    <figure className="rd-quote" data-verification="pending">
      <blockquote><p>{quote}</p></blockquote>
      <figcaption>— YPO Retreat Leadership Team</figcaption>
      {previewImagesAllowed() ? <p className="rd-verify">Publication permission pending</p> : null}
    </figure>
  );
}

export default async function ProgrammesPage() {
  const images = await getSiteImageMap();
  return (
    <RedesignShell>
      <main id="main-content">
        <PageHero
          eyebrow="Bespoke programmes"
          title="Bespoke programmes for professional groups."
          imageId="05"
          images={images}
          primary={{ href: "#enquire", label: "Discuss your programme" }}
        >
          <p>From a single facilitated session to a multi-day retreat, we design programmes around your group&apos;s objectives, bringing together experienced practitioners and facilitators suited to the people taking part.</p>
        </PageHero>

        <section className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Who we work with.</h2>
          <article id="leadership" style={{ marginTop: "2rem" }}>
            <div className="rd-split-inner">
              <div>
                <h3 className="rd-display" style={{ fontSize: "clamp(1.5rem, 2vw, 2rem)" }}>Leadership &amp; professional groups</h3>
                <p>For YPO chapters and forums, leadership teams, corporate groups and professional communities.</p>
                <p>We design programmes that create space for personal development, stronger connections, new perspectives and conversations that are difficult to make time for in everyday life.</p>
                <p>Each programme is shaped around the group&apos;s objectives and dynamics.</p>
                <p><Link className="rd-text-link" href="#enquire">Discuss your group&apos;s plans</Link></p>
              </div>
              {picture("02", images)}
            </div>
          </article>
          <article id="retreat-organisers" style={{ marginTop: "3rem" }}>
            <div className="rd-split-inner">
              {picture("06", images)}
              <div>
                <h3 className="rd-display" style={{ fontSize: "clamp(1.35rem, 2vw, 1.75rem)" }}>Retreat organisers &amp; travel partners</h3>
                <p>For retreat organisers, travel advisors and hospitality partners seeking trusted practitioners and distinctive experiences.</p>
                <p>We can help design your programme, select suitable practitioners and coordinate agreed elements of the experience.</p>
                <p>Whether you need support with one session or a wider programme, we shape our involvement around your needs.</p>
                <p><Link className="rd-text-link" href="#enquire">Discuss your retreat</Link></p>
              </div>
            </div>
          </article>
        </section>

        <section className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>The right expertise for your group.</h2>
          <div className="rd-split-inner" style={{ marginTop: "1.5rem" }}>
            <div>
              <p>Depending on your objectives, a programme may draw on expertise across:</p>
              <ul className="rd-plain-list">
                <li>Leadership and personal development.</li>
                <li>Relationships and group dynamics.</li>
                <li>Resilience and sustainable performance.</li>
                <li>Reflection and renewal.</li>
                <li>Mind-body practices.</li>
                <li>Cultural and experiential learning.</li>
              </ul>
            </div>
            <div>
              <p>The focus is not simply on filling a schedule. Each experience should contribute to what the group wants to achieve.</p>
              <p style={{ marginTop: "1.25rem" }}>Single experiences · Full-day programmes · Multi-day retreats</p>
            </div>
          </div>
        </section>

        <section className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>How we work.</h2>
          <ol className="rd-steps rd-steps-4">
            <li><p className="rd-eyebrow">01</p><h3 className="rd-display">Understand</h3><p>We start by understanding your group, your plans and what you want to achieve.</p></li>
            <li><p className="rd-eyebrow">02</p><h3 className="rd-display">Design</h3><p>We shape a programme around your objectives, considering its structure, experiences and pace.</p></li>
            <li><p className="rd-eyebrow">03</p><h3 className="rd-display">Select</h3><p>We identify practitioners and facilitators whose expertise and approach are appropriate to the group.</p></li>
            <li><p className="rd-eyebrow">04</p><h3 className="rd-display">Bring it together</h3><p>We brief practitioners, coordinate agreed elements and provide the level of support required.</p></li>
          </ol>
          <p className="rd-body" style={{ marginTop: "2rem" }}>We know the people behind the programmes.</p>
          <p className="rd-body">Our recommendations are informed by the time we spend getting to know practitioners, reviewing their experience and understanding how they work.</p>
          <p className="rd-body">This allows us to select people for their suitability to your group, rather than simply the services they offer.</p>
          <p style={{ marginTop: "1.25rem" }}><Link className="rd-text-link" href="/practitioners">Explore our practitioners</Link></p>
        </section>

        <section id="selected-experience" className="rd-frame rd-section">
          <p className="rd-eyebrow">Selected experience</p>
          <h2 className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Our work in practice.</h2>
          <p className="rd-body">Selected facilitation, programme contributions and collaborations by our founder and The Solas Guide.</p>
          <article style={{ marginTop: "2.5rem" }}>
            <div className="rd-split-inner">
              {picture("07", images)}
              <div>
                <p className="rd-eyebrow">Professional groups</p>
                <h3 className="rd-display" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)" }}>YPO</h3>
                <p>Facilitation &amp; practitioner curation</p>
                <p>Working with the retreat organisers, Jitesh facilitated a couples connection session and sourced specialist practitioners to contribute to the wider programme.</p>
                <p>The experience brought relationship education and personal development into a professional retreat setting.</p>
                <Quote quote="“There are absolutely wonderful comments on our group, even from the sceptics.”" />
              </div>
            </div>
          </article>
          <div className="rd-features" style={{ marginTop: "2.5rem" }}>
            <article>
              {picture("08", images)}
              <p className="rd-eyebrow">Relationships &amp; community</p>
              <h3 className="rd-display">Green School Bali</h3>
              <p>Lovers &amp; Fighters · Are We Good?</p>
              <p>Jitesh designed and facilitated two relationship workshops for the Green School community, combining research-informed relationship tools with practical exercises to help couples better understand one another, navigate conflict and strengthen their connection.</p>
              <p>These were community contributions, not commercial Solas Guide engagements.</p>
            </article>
            <article>
              {picture("09", images)}
              <p className="rd-eyebrow">Cultural &amp; professional collaboration</p>
              <h3 className="rd-display">Ubud Writers &amp; Readers Festival</h3>
              <p data-verification="session-title">Human Library · October 2026</p>
              {previewImagesAllowed() ? <p className="rd-verify">Check the session title against the approved festival listing</p> : null}
              <p>Jitesh hosted Human Library conversations at the festival, bringing together Solas Guide members Kartika Alexandra and Ibu Ida Resi Alit for What We Learn From Each Other, exploring their different approaches to wellness and what practitioners can learn from one another.</p>
              <p>This was a festival contribution, not a commercial client engagement.</p>
            </article>
          </div>
        </section>

        <section id="enquire" className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Discuss your next programme.</h2>
          <p className="rd-body">Whether you have a clear brief or are still exploring ideas, we would be happy to discuss what might work for your group.</p>
          <div style={{ marginTop: "1.5rem" }}>
            <EnquireForm />
          </div>
          <div className="rd-split-inner" style={{ marginTop: "3rem" }}>
            {picture("10", images)}
            <div>
              <p className="rd-eyebrow">Your point of contact</p>
              <p>Jitesh Patel, founder of The Solas Guide, brings over 20 years of business and organisational change experience, including work with Chanel and leading international law firms.</p>
              <p>A certified Gottman Seven Principles Leader and experienced facilitator, he combines his corporate background with an independently reviewed practitioner network to design programmes around the needs of professional groups.</p>
              <p>Jitesh works directly with organisers from the initial conversation through to programme design and agreed delivery.</p>
            </div>
          </div>
        </section>
      </main>
    </RedesignShell>
  );
}
