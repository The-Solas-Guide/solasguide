import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { selectedWorkPageNotes } from "@/lib/redesign-content";

export const metadata: Metadata = {
  title: "Selected work",
  description: "Programmes, workshops and collaborations that reflect how Solas brings people and experiences together.",
  alternates: { canonical: "/selected-work" },
};

const studies = [
  {
    href: "/selected-work/ypo",
    title: "YPO",
    copy: "Jitesh-led workshop facilitation and practitioner sourcing for a YPO leadership retreat.",
    logo: "/brand/proof/ypo.png",
    note: selectedWorkPageNotes.ypo,
  },
  {
    href: "/selected-work/green-school",
    title: "Green School",
    copy: "Jitesh-led workshop facilitation for Green School parents and staff.",
    logo: "/brand/proof/green-school.png",
    note: selectedWorkPageNotes.greenSchool,
  },
  {
    href: "/selected-work/ubud-writers-festival",
    title: "Ubud Writers & Readers Festival",
    copy: "The Solas Guide hosted the Human Library, with members Kartika Alexandra and Ibu Ida Resi Alit.",
    logo: "/brand/proof/ubud-writers-festival-wordmark.png",
    stack: true,
    note: selectedWorkPageNotes.ubud,
  },
] as const;

export default function SelectedWorkPage() {
  return (
    <RedesignShell>
      <main id="main-content" className="rd-frame rd-section">
        <p className="rd-eyebrow">Selected work</p>
        <h1 className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(2.25rem, 6vw, 4rem)" }}>Our work in practice.</h1>
        <p className="rd-body">Examples of programmes, workshops and collaborations. Where the detail is not yet confirmed, it is marked as a placeholder.</p>
        <div className="rd-features" style={{ marginTop: "2.5rem" }}>
          {studies.map((study) => (
            <article key={study.href}>
              <span className={`rd-org-logo${"stack" in study && study.stack ? " rd-org-logo-stack" : ""}`}>
                <Image src={study.logo} alt={study.title} width={240} height={120} />
              </span>
              <p>{study.copy}</p>
              <p className="rd-note">{study.note}</p>
              <p><Link className="rd-text-link" href={study.href}>Read case study</Link></p>
            </article>
          ))}
        </div>
      </main>
      <Closing title="Planning something for your group?">
        <p>We would be happy to explore how we can help.</p>
      </Closing>
    </RedesignShell>
  );
}
