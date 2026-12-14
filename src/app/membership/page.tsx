import type { Metadata } from "next";
import Link from "next/link";
import { MembershipDisclosure } from "@/components/membership/disclosure";
import { PageHero } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { applyHref, membershipPromiseClose, membershipPromises } from "@/lib/membership-content";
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
    answer: "Practitioners with relevant training, experience and a professional approach who would like to be considered for inclusion in The Solas Guide.",
  },
  {
    question: "How are practitioners reviewed?",
    answer: "We review relevant professional experience, training, credentials and the practitioner's approach. The precise process depends on the nature of their work.",
  },
  {
    question: "Does membership guarantee publication or work?",
    answer: "No. Publication remains subject to independent editorial review, and membership does not guarantee introductions, bookings or employment.",
  },
  {
    question: "What happens if my application is unsuccessful?",
    answer: `${membershipPromises[0]} ${membershipPromises[1]} ${membershipPromiseClose}`,
  },
  {
    question: "Can I apply if I am based outside Bali?",
    answer: "You can apply if your practice is based in Bali, or you live elsewhere and reliably practise or facilitate work in Bali. The Working in Bali briefing is general information, not personal advice. Solas does not provide immigration, legal or permit services. Where the work fits, members can host events and retreats and practise through our Indonesian company, PT PMA Lejit Connections Bali. We discuss this on a call.",
  },
] as const;

export default async function MembershipPage() {
  const images = await getSiteImageMap();
  const gathering = siteSlot("11");
  const workshop = siteSlot("12");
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
        >
          <p>The Solas Guide brings together experienced practitioners through independent editorial recognition, professional connections and opportunities to learn, collaborate and develop their practice.</p>
        </PageHero>

        <section id="included" className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>More than a listing.</h2>
          <div className="rd-features" style={{ marginTop: "2rem" }}>
            <article>
              <h3 className="rd-display">Independent editorial recognition</h3>
              <p>An editorial profile reflecting your experience, training and approach, independently researched and reviewed.</p>
            </article>
            <article>
              <h3 className="rd-display">Professional opportunities</h3>
              <p>Consideration for relevant programmes, introductions and collaborations aligned with your expertise.</p>
            </article>
            <article>
              <h3 className="rd-display">Professional community</h3>
              <p>Connections with fellow practitioners through The Solas Table and other opportunities to meet and collaborate.</p>
            </article>
            <article>
              <h3 className="rd-display">Learning &amp; development</h3>
              <p>Relevant workshops, conversations and practical support for developing a sustainable practice.</p>
            </article>
          </div>
        </section>

        <section className="rd-frame rd-section">
          <p className="rd-eyebrow">Our community in practice</p>
          <h2 className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>The Solas Table</h2>
          <p className="rd-body">Bringing together practitioners from different disciplines to share experiences, learn about one another&apos;s work and build professional relationships.</p>
          <p className="rd-body">Over a shared meal, conversations happen that might not otherwise take place.</p>
          <p className="rd-note">[PLACEHOLDER: add verified captions for the last three Solas Tables from the attendance records. Do not list attendees or contact details. Do not show a table price.]</p>
          <div style={{ marginTop: "1.5rem" }}>
            {gathering ? <SiteSlot slot={gathering} image={images["11"]} /> : null}
          </div>
          <h3 className="rd-display" style={{ marginTop: "2.5rem" }}>Supporting the people who support others.</h3>
          <p>Through workshops, guest speakers and professional conversations, we create opportunities for practitioners to learn from people with relevant experience and from one another.</p>
          <p>Nikki Heyder’s Business Sustainability Blueprint workshop is one example.</p>
          {workshop ? <div style={{ marginTop: "1.25rem" }}><SiteSlot slot={workshop} image={images["12"]} /></div> : null}
        </section>

        <section className="rd-frame rd-section" id="membership-terms">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Becoming part of The Solas Guide.</h2>
          <p className="rd-body">Membership is intended for practitioners with relevant training, professional experience and a commitment to the quality of their work.</p>
          <p className="rd-body">Every application is considered individually.</p>
          <ol className="rd-steps rd-steps-3">
            <li><h3 className="rd-display">Apply</h3><p>Tell us about your work. There is nothing to pay at this stage.</p></li>
            <li><h3 className="rd-display">Approve your profile</h3><p>We review your experience and write your profile. You see it and approve it before you pay.</p></li>
            <li><h3 className="rd-display">Pay, then we publish</h3><p>If you are happy with the profile, you pay USD $350 for the year and we publish it.</p></li>
          </ol>
          <p className="rd-display" style={{ marginTop: "2.5rem", fontSize: "1.75rem" }}>USD $350 per year</p>
          <p>Membership supports our independent editorial work, practitioner community and professional opportunities.</p>
          <p>It does not guarantee publication, favourable editorial coverage, introductions or work.</p>
          <ul style={{ marginTop: "1rem", paddingLeft: "1.1rem" }}>
            {membershipPromises.map((promise) => <li key={promise} style={{ marginTop: "0.75rem" }}>{promise}</li>)}
          </ul>
          <p style={{ marginTop: "1rem" }}>{membershipPromiseClose}</p>
          <p style={{ marginTop: "1.5rem" }}><Link className="rd-button rd-button-primary" href={applyHref}>Apply for membership</Link></p>
        </section>

        <section className="rd-frame rd-section">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>Questions</h2>
          <div style={{ marginTop: "1rem" }}>
            {faqs.map((item) => (
              <MembershipDisclosure key={item.question} title={item.question}><p>{item.answer}</p></MembershipDisclosure>
            ))}
          </div>
          <p className="rd-body" style={{ marginTop: "1rem" }}>
            <Link href="/working-in-bali">Working in Bali briefing</Link>
          </p>
        </section>

        <section className="rd-on-dark rd-section">
          <div className="rd-frame">
            <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>Interested in becoming part of The Solas Guide?</h2>
            <p className="rd-body" style={{ marginTop: "1rem" }}>We would love to learn more about you and the work you do.</p>
            <p style={{ marginTop: "1.5rem" }}>
              <Link className="rd-button rd-button-on-dark" href={applyHref}>Apply for membership</Link>
            </p>
          </div>
        </section>
      </main>
    </RedesignShell>
  );
}
