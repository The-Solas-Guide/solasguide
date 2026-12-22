import type { Metadata } from "next";
import Link from "next/link";
import { MembershipDisclosure } from "@/components/membership/disclosure";
import { PageHero } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { applyHref } from "@/lib/membership-content";
import { getSiteImageMap, siteSlot } from "@/lib/site-images";

const title = "Wellness Practitioner Membership & Community | The Solas Guide";
const description =
  "A selective professional community for experienced practitioners. Independent editorial recognition, consideration for relevant work, and USD $350 per year. You approve your profile before you pay.";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/membership" },
  openGraph: { title, description, url: "/membership" },
};

const faqs = [
  {
    question: "Who is membership for?",
    answer: "Practitioners with relevant training, professional experience and a commitment to the quality of their work who would like to be considered for inclusion in The Solas Guide.",
  },
  {
    question: "How are practitioners reviewed?",
    answer: "We review relevant professional experience, training, credentials and the practitioner's approach. The precise process depends on the nature of their work.",
  },
  {
    question: "Does membership guarantee publication or work?",
    answer: "Publication is subject to successful editorial review. Membership does not guarantee paid work, bookings or commercial introductions.",
  },
  {
    question: "What happens if my application is unsuccessful?",
    answer: "There is nothing to pay when applying. If your application is unsuccessful, you will not be charged a membership fee.",
  },
  {
    question: "Can I apply if I am based outside Bali?",
    answer: "Practitioners based outside Bali are welcome to get in touch about eligibility. Opportunities to participate in programmes and events are considered individually and are subject to the relevant requirements.",
  },
] as const;

export default async function MembershipPage() {
  const images = await getSiteImageMap();
  const tableSlot = siteSlot("11");
  const baliBriefing = siteSlot("12a");
  const nikkiWorkshop = siteSlot("12b");
  return (
    <RedesignShell>
      <main id="main-content">
        <PageHero
          eyebrow="The practitioner community"
          title="For practitioners committed to the quality of their work."
          imageId="04"
          images={images}
          primary={{ href: applyHref, label: "Apply for membership" }}
          secondary={{ href: "#included", label: "What's included" }}
          footnote="Free to apply. Review your profile before committing to membership."
        >
          <p>Join a professional community built around independent editorial recognition, professional connections and opportunities to develop your practice.</p>
        </PageHero>

        <section id="included" className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>More than a listing.</h2>
          <div className="rd-features" style={{ marginTop: "2rem" }}>
            <article>
              <h3 className="rd-display">Editorial recognition</h3>
              <p>An independently researched editorial profile reflecting your experience, training and approach.</p>
            </article>
            <article>
              <h3 className="rd-display">Professional opportunities</h3>
              <p>Consideration for suitable retreats, programmes, introductions and collaborations.</p>
            </article>
            <article>
              <h3 className="rd-display">Practitioner community</h3>
              <p>Connect with fellow practitioners through The Solas Table and other professional gatherings.</p>
            </article>
            <article>
              <h3 className="rd-display">Learning &amp; development</h3>
              <p>Access workshops and conversations addressing the practical challenges of running an independent practice.</p>
            </article>
          </div>
        </section>

        <section className="rd-frame rd-section">
          <div className="rd-table-split">
            {tableSlot ? <SiteSlot slot={tableSlot} image={images["11"]} sizes="(max-width: 767px) 100vw, 50vw" /> : null}
            <div>
              <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>The Solas Table</h2>
              <p className="rd-body">We&apos;ve been bringing practitioners from different disciplines together over a shared meal to connect, learn about one another&apos;s work and build professional relationships.</p>
            </div>
          </div>
        </section>

        <section className="rd-frame rd-section">
          <p className="rd-eyebrow">Professional development</p>
          <h2 className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Developing your practice.</h2>
          <p className="rd-body">Being good at what you do and building a sustainable practice require different skills. We bring in people with relevant expertise to help practitioners navigate both.</p>
          <div className="rd-events">
            <article className="rd-event">
              {baliBriefing ? <SiteSlot slot={baliBriefing} image={images["12a"]} sizes="(max-width: 767px) 100vw, 50vw" /> : null}
              <p className="rd-event-date">September 2026</p>
              <h3 className="rd-display">Practising in Bali</h3>
              <p>Exploring the practical and regulatory considerations of working as a wellness practitioner in Bali.</p>
            </article>
            <article className="rd-event">
              {nikkiWorkshop ? <SiteSlot slot={nikkiWorkshop} image={images["12b"]} sizes="(max-width: 767px) 100vw, 50vw" /> : null}
              <p className="rd-event-date">November 2026</p>
              <h3 className="rd-display">The Business Sustainability Blueprint</h3>
              <p className="rd-event-with">With Nikki Heyder</p>
              <p>Practical approaches to building a sustainable wellness business, from positioning and pricing to attracting and retaining clients.</p>
            </article>
          </div>
        </section>

        <section className="rd-frame rd-section" id="membership-terms">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Becoming part of The Solas Guide.</h2>
          <p className="rd-body">Membership is intended for practitioners with relevant training, professional experience and a commitment to the quality of their work. Every application is considered individually.</p>
          <p className="rd-display" style={{ marginTop: "1.75rem", fontSize: "1.75rem" }}>USD 350 per year</p>
          <ol className="rd-steps rd-steps-4">
            <li><p className="rd-eyebrow">01</p><h3 className="rd-display">Apply</h3><p>Tell us about your work. There is nothing to pay at this stage.</p></li>
            <li><p className="rd-eyebrow">02</p><h3 className="rd-display">Review</h3><p>We review your professional background, experience and relevant credentials to determine suitability for inclusion.</p></li>
            <li><p className="rd-eyebrow">03</p><h3 className="rd-display">Approve</h3><p>If accepted, review and approve your proposed editorial profile.</p></li>
            <li><p className="rd-eyebrow">04</p><h3 className="rd-display">Join</h3><p>Pay your annual membership fee and we publish your profile.</p></li>
          </ol>
          <p style={{ marginTop: "1.75rem" }}>Membership supports our independent editorial work, practitioner community and professional opportunities.</p>
          <p>Membership does not guarantee paid work, bookings or commercial introductions.</p>
          <p style={{ marginTop: "1rem" }}>If you&apos;ve paid and we can&apos;t publish a profile you&apos;re happy with, we refund your fee in full within seven days.</p>
          <p style={{ marginTop: "1.5rem" }}><Link className="rd-button rd-button-primary" href={applyHref}>Apply for membership</Link></p>
        </section>

        <section className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>Questions</h2>
          <div className="rd-faq-list" style={{ marginTop: "1rem" }}>
            {faqs.map((item) => (
              <MembershipDisclosure key={item.question} title={item.question}>
                <p>{item.answer}</p>
                {item.question === "Can I apply if I am based outside Bali?" ? (
                  <p>Further information is available in our <Link className="rd-text-link" href="/working-in-bali">Working in Bali briefing</Link>.</p>
                ) : null}
              </MembershipDisclosure>
            ))}
          </div>
        </section>

        <section className="rd-on-dark rd-section">
          <div className="rd-frame">
            <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Interested in becoming part of The Solas Guide?</h2>
            <p className="rd-body" style={{ marginTop: "1rem" }}>Tell us about yourself, your experience and the work you do.</p>
            <p style={{ marginTop: "1.5rem" }}>
              <Link className="rd-button rd-button-on-dark" href={applyHref}>Apply for membership</Link>
            </p>
          </div>
        </section>
      </main>
    </RedesignShell>
  );
}
