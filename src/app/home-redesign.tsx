import Image from "next/image";
import Link from "next/link";
import { ImagePlaceholder } from "@/components/redesign/image-placeholder";
import { RedesignShell } from "@/components/redesign/shell";
import { discussProgrammeHref, homepageImages, redesignDescription } from "@/lib/redesign-content";
import { getAbsoluteUrl } from "@/lib/site-config";
import { selectProgrammeSessionLeads } from "@/lib/programme-practitioners";
import { getPublishedPractitioners, portraitObjectPosition, type Practitioner } from "@/lib/practitioners";

const work = [
  {
    title: "YPO",
    copy: "Jitesh led workshop facilitation and practitioner sourcing for a YPO leadership retreat. This was founder-led work, not a membership placement.",
    href: "/selected-work#ypo",
    image: homepageImages.h06,
    placeholder: "[PLACEHOLDER: case study not yet written]",
  },
  {
    title: "Green School",
    copy: "Jitesh led workshop facilitation for Green School parents and staff.",
    href: "/selected-work#green-school",
    image: homepageImages.h07,
    placeholder: "[PLACEHOLDER: case study not yet written]",
  },
  {
    title: "Ubud Writers & Readers Festival",
    copy: "The Solas Guide hosted the Human Library, with members Kartika Alexandra and Ibu Ida Resi Alit.",
    href: "/selected-work#ubud-writers-festival",
    image: homepageImages.h08,
    placeholder: "[PLACEHOLDER: case study not yet written. No photograph is available yet.]",
  },
] as const;

export async function HomeRedesign() {
  const result = await getPublishedPractitioners();
  const featured = result.error ? [] : selectProgrammeSessionLeads(result.data);

  return (
    <RedesignShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "The Solas Guide",
            url: getAbsoluteUrl("/"),
            email: "info@solassolas.com",
            description: redesignDescription,
          }),
        }}
      />
      <main id="main-content">
        <section className="rd-frame rd-hero" aria-labelledby="hero-heading">
          <div>
            <p className="rd-eyebrow">Bali · Southeast Asia</p>
            <h1 id="hero-heading" className="rd-display">
              Trusted practitioners.
              <br />
              Thoughtfully designed programmes.
            </h1>
            <p className="rd-body" style={{ marginTop: "1.25rem" }}>
              The Solas Guide brings together independently reviewed wellness practitioners and designs bespoke programmes for leadership groups, organisations and retreat organisers.
            </p>
            <div className="rd-actions">
              <Link className="rd-button rd-button-primary" href={discussProgrammeHref}>
                Discuss your programme
              </Link>
              <Link className="rd-button rd-button-secondary" href="/practitioners">
                Explore the Guide
              </Link>
            </div>
          </div>
          <ImagePlaceholder image={homepageImages.h01} />
        </section>

        <section className="rd-frame rd-proof" aria-label="Selected work and collaborations">
          <h2 className="rd-display" style={{ margin: 0, fontSize: "1.35rem" }}>
            Selected work and collaborations
          </h2>
          <ul>
            <li className="rd-wordmark">YPO</li>
            <li>
              <Image
                src="/brand/proof/green-school.png"
                alt="Green School"
                width={196}
                height={96}
                style={{ height: "2rem", width: "auto" }}
              />
            </li>
            <li className="rd-wordmark">Ubud Writers & Readers Festival</li>
          </ul>
        </section>

        <section className="rd-frame rd-section" aria-labelledby="what-we-do">
          <p className="rd-eyebrow">What we do</p>
          <h2 id="what-we-do" className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>
            The right people. The right experience.
          </h2>
          <p className="rd-body" style={{ marginTop: "1rem" }}>
            Finding the right people can make all the difference to a programme. We bring together experienced practitioners and facilitators, selecting those best suited to your group and what you want to achieve.
          </p>
          <div className="rd-features" style={{ marginTop: "2.5rem" }}>
            <article className="rd-feature">
              <ImagePlaceholder image={homepageImages.h02} />
              <h3 className="rd-display">Leadership & professional groups</h3>
              <p>Bespoke experiences for leadership teams, YPO chapters, forums and professional communities looking to connect, reflect and learn together.</p>
              <p style={{ marginTop: "1rem" }}>
                <Link className="rd-text-link" href="/leadership-programmes">Explore leadership programmes</Link>
              </p>
            </article>
            <article className="rd-feature">
              <ImagePlaceholder image={homepageImages.h03} />
              <h3 className="rd-display">Retreat organisers & travel partners</h3>
              <p>Trusted practitioners, distinctive experiences and programme support for organisers bringing groups to Bali.</p>
              <p style={{ marginTop: "1rem" }}>
                <Link className="rd-text-link" href="/retreat-organisers">Work with Solas</Link>
              </p>
            </article>
            <article className="rd-feature">
              <ImagePlaceholder image={homepageImages.h04} />
              <h3 className="rd-display">The practitioner guide</h3>
              <p>Discover practitioners whose experience, training and approach we have taken the time to review.</p>
              <p style={{ marginTop: "1rem" }}>
                <Link className="rd-text-link" href="/practitioners">Explore the Guide</Link>
              </p>
            </article>
          </div>
        </section>

        <section className="rd-split rd-section" aria-labelledby="approach-heading">
          <div className="rd-frame rd-split-inner">
            <div>
              <p className="rd-eyebrow">Our approach</p>
              <h2 id="approach-heading" className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>
                Finding someone isn&apos;t difficult.
                <br />
                Knowing who to trust is.
              </h2>
              <p className="rd-body" style={{ marginTop: "1rem" }}>
                The Solas Guide was created to make it easier to find people doing good work.
              </p>
              <p className="rd-body" style={{ marginTop: "0.75rem" }}>
                We take the time to understand our practitioners, review their professional experience and verify relevant credentials.
              </p>
              <p className="rd-body" style={{ marginTop: "0.75rem" }}>
                That knowledge informs both the Guide and the programmes we create.
              </p>
              <p style={{ marginTop: "1.25rem" }}>
                <Link className="rd-button rd-button-on-dark" href="/about#standards">
                  How we review practitioners
                </Link>
              </p>
            </div>
            <ImagePlaceholder image={homepageImages.h05} />
          </div>
        </section>

        <section className="rd-frame rd-section" aria-labelledby="work-heading">
          <p className="rd-eyebrow">Selected work</p>
          <h2 id="work-heading" className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>
            Our work in practice.
          </h2>
          <p className="rd-body" style={{ marginTop: "1rem" }}>
            Examples of the programmes, workshops and collaborations that inform our approach.
          </p>
          <div className="rd-work" style={{ marginTop: "2.5rem" }}>
            {work.map((item) => (
              <article key={item.title}>
                <ImagePlaceholder image={item.image} />
                <h3 className="rd-display">{item.title}</h3>
                <p>{item.copy}</p>
                <p className="rd-note">{item.placeholder}</p>
                <p style={{ marginTop: "1rem" }}>
                  <Link className="rd-text-link" href={item.href}>Read about our work</Link>
                </p>
              </article>
            ))}
          </div>
        </section>

        <Featured featured={featured} unavailable={result.error} />

        <section className="rd-frame rd-section" aria-labelledby="community-heading">
          <div className="rd-split-inner">
            <ImagePlaceholder image={homepageImages.h09} />
            <div>
              <p className="rd-eyebrow">Our practitioner community</p>
              <h2 id="community-heading" className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>
                Good work deserves to be recognised.
              </h2>
              <p className="rd-body" style={{ marginTop: "1rem" }}>
                The Solas Guide is also a professional community.
              </p>
              <p className="rd-body" style={{ marginTop: "0.75rem" }}>
                Through The Solas Table, workshops and opportunities to collaborate, we bring practitioners together to share experiences, learn from one another and support the development of their work.
              </p>
              <p style={{ marginTop: "1.25rem" }}>
                <Link className="rd-button rd-button-primary" href="/membership">
                  Explore membership
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="rd-on-dark rd-section" aria-labelledby="close-heading">
          <div className="rd-frame">
            <h2 id="close-heading" className="rd-display" style={{ margin: 0, fontSize: "clamp(2rem, 5vw, 3.25rem)" }}>
              It starts with a conversation.
            </h2>
            <p className="rd-body" style={{ marginTop: "1rem" }}>
              Tell us about your group, your plans and what you would like to achieve.
            </p>
            <p className="rd-body">We&apos;ll explore how we can help.</p>
            <p style={{ marginTop: "1.5rem" }}>
              <Link className="rd-button rd-button-on-dark" href={discussProgrammeHref}>
                Discuss your programme
              </Link>
            </p>
          </div>
        </section>
      </main>
    </RedesignShell>
  );
}

function Featured({
  featured,
  unavailable,
}: {
  featured: Practitioner[];
  unavailable: boolean;
}) {
  return (
    <section className="rd-frame rd-section" aria-label="Featured practitioners">
      <p className="rd-eyebrow">The Guide</p>
      <h2 id="guide-heading" className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>
        Meet the people behind the work.
      </h2>
      <p className="rd-body" style={{ marginTop: "1rem" }}>
        Our practitioners bring different perspectives, disciplines and experiences. What connects them is their commitment to the quality of their work.
      </p>
      {unavailable ? (
        <p className="rd-note">[PLACEHOLDER: practitioner profiles could not be loaded.]</p>
      ) : (
        <div className="rd-people" style={{ marginTop: "2.5rem" }}>
          {featured.map((practitioner) => (
            <article key={practitioner.slug}>
              <Link href={`/practitioners/${practitioner.slug}`} style={{ display: "block" }}>
                <div style={{ position: "relative", aspectRatio: "4 / 5", background: "var(--muted)", overflow: "hidden" }}>
                  {practitioner.image ? (
                    <Image
                      src={practitioner.image}
                      alt={practitioner.imageAlt ?? ""}
                      fill
                      sizes="(max-width: 900px) 100vw, 30vw"
                      style={{
                        objectFit: "cover",
                        objectPosition: portraitObjectPosition(practitioner.imageFocalX, practitioner.imageFocalY),
                      }}
                    />
                  ) : (
                    <p className="rd-note">[PLACEHOLDER: existing portrait not available]</p>
                  )}
                </div>
                <h3 className="rd-display">{practitioner.name}</h3>
              </Link>
              {practitioner.summary ? <p>{practitioner.summary}</p> : null}
            </article>
          ))}
        </div>
      )}
      <p style={{ marginTop: "1.75rem" }}>
        <Link className="rd-button rd-button-secondary" href="/practitioners">
          Explore the full Guide
        </Link>
      </p>
    </section>
  );
}
