import type { Metadata } from "next";
import Link from "next/link";
import { ProgrammeEnquiryForm } from "@/components/enquiry/programme-enquiry-form";
import { Closing, PageHero, SectionTitle } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { getSiteImageMap, siteSlot } from "@/lib/site-images";

export const metadata: Metadata = {
  title: "Bespoke programmes",
  description: "Programmes that bring together practitioners and facilitators for leadership groups, organisations and retreat organisers.",
  alternates: { canonical: "/programmes" },
};

export const dynamic = "force-dynamic";

export default async function ProgrammesPage() {
  const images = await getSiteImageMap();
  const picture = (id: string) => {
    const slot = siteSlot(id);
    return slot ? <SiteSlot slot={slot} image={images[id]} /> : null;
  };
  return (
    <RedesignShell>
      <main id="main-content">
        <PageHero eyebrow="Bespoke programmes" title="Designed around your group." imageId="P01" images={images}>
          <p>We design programmes that bring together the right people, practices and experiences around your group’s needs.</p>
          <p>From a single facilitated session to a multi-day retreat, we help shape the programme, select the right practitioners and bring it together.</p>
        </PageHero>
        <section className="rd-frame rd-section">
          <SectionTitle title="Different groups. Different needs.">
            <p>Every group comes with its own objectives, expectations and dynamics. We start there.</p>
          </SectionTitle>
          <div className="rd-features" style={{ marginTop: "2.5rem" }}>
            <article>
              {picture("P02")}
              <h3 className="rd-display">Leadership and professional groups</h3>
              <p>For YPO chapters, forums, leadership teams and professional communities. Programmes that create space for reflection, connection and conversations that are difficult to make time for in everyday life.</p>
              <p><Link className="rd-text-link" href="/leadership-programmes">Explore leadership programmes</Link></p>
            </article>
            <article>
              {picture("P03")}
              <h3 className="rd-display">Retreat organisers</h3>
              <p>For organisers developing a retreat with experienced practitioners and a coherent programme. We can contribute to selected elements or support the wider design.</p>
              <p><Link className="rd-text-link" href="/retreat-organisers">Explore retreat support</Link></p>
            </article>
            <article>
              {picture("P04")}
              <h3 className="rd-display">Travel and hospitality partners</h3>
              <p>For travel advisors and hospitality teams seeking private wellness and personal development experiences suited to their guests.</p>
              <p><Link className="rd-text-link" href="/enquire">Discuss a collaboration</Link></p>
            </article>
          </div>
        </section>
        <section className="rd-frame rd-section" id="method">
          <SectionTitle eyebrow="How we work" title="From the brief to delivery." />
          <ol className="rd-features" style={{ marginTop: "2rem", listStyle: "none", padding: 0 }}>
            {[
              ["01", "Understand", "We start with a conversation about your group, what you are planning and what you want the experience to achieve."],
              ["02", "Design", "We shape a programme around your objectives, considering the structure, pace, experiences and people involved."],
              ["03", "Select", "We identify practitioners and facilitators whose expertise and approach are appropriate to the group."],
              ["04", "Bring it together", "We brief the practitioners, coordinate agreed elements and provide the level of support required."],
            ].map(([number, title, copy]) => (
              <li key={number}>
                <p className="rd-eyebrow">{number}</p>
                <h3 className="rd-display">{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="rd-frame rd-section">
          <SectionTitle eyebrow="How a programme can be shaped" title="What could a programme look like?">
            <p>A leadership gathering might move through three themes. This is not a timetable and not a fixed package. Each programme is shaped around the group.</p>
          </SectionTitle>
          <div className="rd-features" style={{ marginTop: "2rem" }}>
            <article><h3 className="rd-display">Arrive and connect</h3><p>Settle, reconnect and agree why the group is together.</p></article>
            <article><h3 className="rd-display">Explore and develop</h3><p>New perspectives, self-awareness and the questions the group actually faces.</p></article>
            <article><h3 className="rd-display">Reflect and integrate</h3><p>What to carry back into ordinary life.</p></article>
          </div>
          <div style={{ marginTop: "1.5rem" }}>{picture("P05")}</div>
        </section>
        <section className="rd-frame rd-section">
          <div className="rd-split-inner">
            <div>
              <SectionTitle title="The quality of the people matters.">
                <p>A well-designed programme depends on the people delivering it. Our work with the Guide gives us a deeper understanding of practitioners and how they work, so recommendations are considered rather than whoever happens to be available.</p>
              </SectionTitle>
              <p><Link className="rd-button rd-button-secondary" href="/practitioners">Meet our practitioners</Link></p>
            </div>
            {picture("P06")}
          </div>
        </section>
        <section className="rd-frame rd-section">
          <SectionTitle title="Experience informs our approach.">
            <p>Jitesh-led workshop facilitation and practitioner sourcing for a YPO leadership retreat. Jitesh-led workshop facilitation for Green School parents and staff. The Solas Guide hosted the Human Library with Kartika Alexandra and Ibu Ida Resi Alit.</p>
          </SectionTitle>
          <p><Link className="rd-text-link" href="/selected-work">Explore selected work</Link></p>
        </section>
        <section id="contact" className="rd-frame rd-section">
          <p><Link href="#contact">Tell us about your plans</Link></p>
          <SectionTitle eyebrow="Enquire about a programme" title="Tell us about your retreat or group.">
            <p>Share your group size, possible dates and what you want to achieve. You don’t need a finished plan.</p>
          </SectionTitle>
          <div id="programme-enquiry" style={{ marginTop: "1.5rem", maxWidth: "40rem" }}>
            <ProgrammeEnquiryForm />
          </div>
        </section>
        <Closing title="Ready when you are.">
          <p>Whether you have a clear brief or are still exploring ideas, we would be happy to discuss what might work for your group.</p>
        </Closing>
      </main>
    </RedesignShell>
  );
}
