import type { Metadata } from "next";
import Link from "next/link";
import { Closing, PageHero, SectionTitle } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { bookCallHref } from "@/lib/membership-content";
import { getSiteImageMap, siteSlot } from "@/lib/site-images";

export const metadata: Metadata = {
  title: "Leadership and professional group programmes",
  description: "Bespoke programmes for leadership teams, YPO chapters, forums and professional communities.",
  alternates: { canonical: "/leadership-programmes" },
};

export const dynamic = "force-dynamic";

const themes = [
  ["Leadership and personal development", "Explore leadership styles, self-awareness, values and the challenges of leading others."],
  ["Connection and group dynamics", "Stronger relationships, more open conversations and a better understanding of one another."],
  ["Resilience and sustainable performance", "Practical approaches to pressure, perspective and personal wellbeing."],
  ["Reflection and renewal", "Space to step away from routine and consider what matters."],
  ["Experiential learning", "Ideas explored through the group, not only through presentations."],
  ["Cultural and wellness experiences", "Practices chosen because they complement the programme."],
] as const;

export default async function LeadershipPage() {
  const images = await getSiteImageMap();
  const picture = (id: string) => {
    const slot = siteSlot(id);
    return slot ? <SiteSlot slot={slot} image={images[id]} /> : null;
  };
  return (
    <RedesignShell>
      <main id="main-content">
        <PageHero eyebrow="Leadership and professional groups" title="Meaningful experiences for leadership groups." imageId="L01" images={images}>
          <p>Bespoke programmes for leadership teams, YPO chapters, forums and professional communities looking to spend their time together differently.</p>
          <p>We bring together experienced practitioners and facilitators around your group’s objectives, challenges and interests.</p>
        </PageHero>
        <section className="rd-frame rd-section">
          <SectionTitle title="Time away from the everyday.">
            <p>Leadership groups rarely step away from their usual responsibilities without the pressures of everyday business. A well-designed programme can make that time more useful. The right environment and the right facilitators matter.</p>
          </SectionTitle>
        </section>
        <section className="rd-frame rd-section">
          <SectionTitle title="Designed around what matters to your group." />
          <div className="rd-features" style={{ marginTop: "2rem" }}>
            {themes.map(([title, copy]) => (
              <article key={title}><h3 className="rd-display">{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </section>
        <section className="rd-frame rd-section">
          <div className="rd-split-inner">
            <div>
              <SectionTitle title="Expertise beyond wellness.">
                <p>Depending on the group, a programme may draw on leadership development, coaching, psychology, relationships, movement, breathwork and other relevant practices. Practitioners are selected for their suitability to the group, not simply the modality they offer. Introductions are considered, not guaranteed.</p>
              </SectionTitle>
              <p><Link className="rd-text-link" href="/practitioners">Explore our practitioner network</Link></p>
            </div>
            {picture("L02")}
          </div>
        </section>
        <section className="rd-frame rd-section">
          <SectionTitle title="Different ways to work together." />
          <div className="rd-features" style={{ marginTop: "2rem" }}>
            <article>{picture("L03")}<h3 className="rd-display">A single experience</h3><p>A facilitated conversation, workshop or distinctive experience within an existing programme.</p></article>
            <article>{picture("L04")}<h3 className="rd-display">A full-day programme</h3><p>Complementary sessions around a specific theme or objective.</p></article>
            <article>{picture("L05")}<h3 className="rd-display">A multi-day retreat</h3><p>More time for development, reflection, connection and restoration.</p></article>
          </div>
          <p className="rd-body">The format is flexible. The starting point is what you want the experience to achieve.</p>
        </section>
        <section className="rd-frame rd-section">
          <SectionTitle eyebrow="Selected work" title="Working with professional groups.">
            <p>Jitesh-led workshop facilitation and practitioner sourcing for a YPO leadership retreat. [PLACEHOLDER: the brief, the group and any approved participant comment are not yet written. No YPO photographs will be used.]</p>
          </SectionTitle>
          <p><Link className="rd-text-link" href="/selected-work/ypo">Read the case study</Link></p>
        </section>
        <section className="rd-frame rd-section">
          <div className="rd-split-inner">
            <div>
              <SectionTitle title="A personal approach.">
                <p>The Solas Guide was founded by Jitesh Patel. He works directly with organisers to understand what they need and to shape the programme. [PLACEHOLDER: a fuller biography needs Jitesh’s approved wording.]</p>
              </SectionTitle>
              <p><a className="rd-button rd-button-secondary" href={bookCallHref} target="_blank" rel="noopener noreferrer">Arrange a conversation</a></p>
            </div>
            {picture("L07")}
          </div>
        </section>
        <Closing title="What would you like your group to experience?">
          <p>Tell us what you are planning. We can help you explore the possibilities.</p>
        </Closing>
      </main>
    </RedesignShell>
  );
}
