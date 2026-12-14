import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Closing } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { discussProgrammeHref } from "@/lib/redesign-content";

const studies = {
  ypo: {
    title: "YPO leadership retreat",
    category: "Leadership and professional groups",
    summary: "Jitesh-led workshop facilitation and practitioner sourcing for a YPO leadership retreat.",
    role: "Jitesh facilitated a workshop and sourced practitioners. This was his work with the group, not a membership benefit and not the whole retreat.",
    photo: "No YPO photographs will be published.",
  },
  "green-school": {
    title: "Green School workshop",
    category: "Workshop facilitation",
    summary: "Jitesh-led workshop facilitation for Green School parents and staff.",
    role: "Jitesh facilitated a workshop for parents and staff.",
    photo: "[PLACEHOLDER: an approved photograph of the workshop or venue is not on file.]",
  },
  "ubud-writers-festival": {
    title: "Human Library",
    category: "Ubud Writers & Readers Festival",
    summary: "The Solas Guide hosted the Human Library, with members Kartika Alexandra and Ibu Ida Resi Alit.",
    role: "The Guide hosted the Human Library. Kartika Alexandra and Ibu Ida Resi Alit took part as members.",
    photo: "[PLACEHOLDER: no photograph of the Human Library is available yet.]",
  },
} as const;

type Slug = keyof typeof studies;

export function generateStaticParams() {
  return Object.keys(studies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = studies[slug as Slug];
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    robots: { index: false, follow: false },
    alternates: { canonical: `/selected-work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = studies[slug as Slug];
  if (!study) notFound();
  const rows = [
    ["The brief", "[PLACEHOLDER: the client’s brief is not yet written.]"],
    ["Our role", study.role],
    ["The approach", "[PLACEHOLDER: how the session was shaped is not yet written.]"],
    ["The experience", "[PLACEHOLDER: a description of what happened, without invented outcomes.]"],
    ["Feedback", "[PLACEHOLDER: no approved quote is on file. If one is added, credit it only as “a YPO retreat participant” when it is from that retreat.]"],
    ["Photographs", study.photo],
  ];
  return (
    <RedesignShell>
      <main id="main-content" className="rd-frame rd-section">
        <p className="rd-eyebrow">{study.category}</p>
        <h1 className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(2.25rem, 6vw, 3.5rem)" }}>{study.title}</h1>
        <p className="rd-body">{study.summary}</p>
        {rows.map(([heading, copy]) => (
          <section key={heading} style={{ marginTop: "1.75rem" }}>
            <h2 className="rd-display" style={{ fontSize: "1.5rem" }}>{heading}</h2>
            <p>{copy}</p>
          </section>
        ))}
        <p style={{ marginTop: "2rem" }}><Link className="rd-text-link" href="/selected-work">All selected work</Link></p>
        <p><Link className="rd-button rd-button-primary" href={discussProgrammeHref}>Discuss your programme</Link></p>
      </main>
      <Closing title="Planning something for your group?">
        <p>We would be happy to explore how we can help.</p>
      </Closing>
    </RedesignShell>
  );
}
