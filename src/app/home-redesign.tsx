import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/redesign/blocks";
import { RedesignShell } from "@/components/redesign/shell";
import { SiteSlot } from "@/components/redesign/site-slot";
import { discussProgrammeHref, redesignDescription } from "@/lib/redesign-content";
import { getAbsoluteUrl } from "@/lib/site-config";
import { getSiteImageMap, siteSlot } from "@/lib/site-images";
import { getFeaturedPractitioners, getPublishedPractitioners, portraitObjectPosition, type Practitioner } from "@/lib/practitioners";

const HOMEPAGE_FEATURED_LIMIT = 8;

function picture(id: string, images: Awaited<ReturnType<typeof getSiteImageMap>>) {
  const defined = siteSlot(id);
  if (!defined) return null;
  return <SiteSlot slot={defined} image={images[id]} />;
}

function YpoQuote({ quote }: { quote: string }) {
  return (
    <figure className="rd-quote">
      <blockquote>
        <p>{quote}</p>
      </blockquote>
      <figcaption>— YPO Retreat Leadership Team</figcaption>
      <p className="rd-quote-note">Feedback on two sessions delivered by the retreat facilitation team.</p>
    </figure>
  );
}

export async function HomeRedesign() {
  const images = await getSiteImageMap();
  const result = await getPublishedPractitioners();
  const featured = result.data ? getFeaturedPractitioners(result.data).slice(0, HOMEPAGE_FEATURED_LIMIT) : [];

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
            email: "jitesh@solassolas.com",
            description: redesignDescription,
          }),
        }}
      />
      <main id="main-content">
        <section className="rd-frame rd-hero" aria-labelledby="hero-heading">
          <div>
            <p className="rd-edition">Volume 1 | Bali</p>
            <h1 id="hero-heading" className="rd-display">
              Trusted practitioners.
              <br />
              Thoughtfully designed programmes.
            </h1>
            <p className="rd-body" style={{ marginTop: "1.25rem" }}>
              We independently review wellness practitioners and bring their expertise together to create bespoke programmes for leadership teams, professional groups and retreat organisers.
            </p>
            <div className="rd-actions">
              <Link className="rd-button rd-button-primary" href={discussProgrammeHref}>Discuss your programme</Link>
              <Link className="rd-button rd-button-secondary" href="/practitioners">Explore the Guide</Link>
            </div>
          </div>
          {picture("01", images)}
        </section>

        <section className="rd-frame rd-section" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="rd-eyebrow" style={{ margin: 0 }}>
            Selected experience
          </h2>
          <div className="rd-logo-strip">
            <figure className="rd-logo-item">
              <span className="rd-org-logo">
                <Image src="/brand/proof/ypo.png" alt="YPO" width={253} height={96} />
              </span>
              <figcaption>Facilitation &amp; practitioner curation</figcaption>
            </figure>
            <figure className="rd-logo-item">
              <span className="rd-org-logo">
                <Image src="/brand/proof/green-school.png" alt="Green School Bali" width={196} height={96} />
              </span>
              <figcaption>Relationship workshops</figcaption>
            </figure>
            <figure className="rd-logo-item">
              <span className="rd-org-logo rd-org-logo-stack">
                <Image src="/brand/proof/ubud-writers-festival-wordmark.png" alt="Ubud Writers & Readers Festival" width={127} height={122} />
              </span>
              <figcaption>Human Library collaboration</figcaption>
            </figure>
          </div>
          <YpoQuote quote="“Two of the best sessions we’ve ever had in YPO.”" />
        </section>

        <section className="rd-frame rd-section" aria-label="Bespoke programmes and the practitioner guide">
          <div className="rd-features">
            <article>
              {picture("02", images)}
              <h3 className="rd-display">Bespoke programmes</h3>
              <p>Programme design, practitioner selection and coordination for professional groups and retreat organisers.</p>
              <p><Link className="rd-text-link" href="/programmes">Explore programmes</Link></p>
            </article>
            <article>
              {picture("03", images)}
              <h3 className="rd-display">The practitioner guide</h3>
              <p>Discover practitioners whose experience, training and approach we have independently reviewed.</p>
              <p><Link className="rd-text-link" href="/practitioners">Explore the Guide</Link></p>
            </article>
          </div>
        </section>

        <section className="rd-split rd-section" aria-labelledby="approach-heading">
          <div className="rd-frame">
            <p className="rd-eyebrow">Our approach</p>
            <h2 id="approach-heading" className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>
              Finding someone isn&apos;t difficult.
              <br />
              Knowing who to trust is.
            </h2>
            <p className="rd-body" style={{ marginTop: "1rem" }}>
              We get to know each practitioner, review their professional experience and verify relevant credentials before publishing their profile. This informs who we recommend and how we design our programmes.
            </p>
            <p style={{ marginTop: "1.25rem" }}>
              <Link className="rd-button rd-button-on-dark" href="/about#editorial-standards">Our editorial approach</Link>
            </p>
          </div>
        </section>

        <Featured featured={featured} unavailable={result.error} />

        <section className="rd-frame rd-section" aria-labelledby="community-heading">
          <div className="rd-split-inner">
            {picture("04", images)}
            <div>
              <p className="rd-eyebrow">Our community</p>
              <h2 id="community-heading" className="rd-display" style={{ margin: "0.75rem 0 0", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>
                A community beyond the Guide.
              </h2>
              <p className="rd-body" style={{ marginTop: "1rem" }}>
                Through The Solas Table, professional development workshops and collaborations, we bring practitioners together to learn about one another&apos;s work and build professional relationships.
              </p>
              <p style={{ marginTop: "1.25rem" }}>
                <Link className="rd-button rd-button-primary" href="/membership">Explore membership</Link>
              </p>
            </div>
          </div>
        </section>

        <Closing title="It starts with a conversation.">
          <p>Tell us about your group, your plans and what you would like to achieve.</p>
        </Closing>
      </main>
    </RedesignShell>
  );
}

function Featured({ featured, unavailable }: { featured: Practitioner[]; unavailable: boolean }) {
  return (
    <section className="rd-frame rd-section" aria-label="Featured practitioners">
      <h2 className="rd-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>
        Meet the people behind the work.
      </h2>
      {unavailable ? (
        <p className="rd-note">[PLACEHOLDER: practitioner profiles could not be loaded.]</p>
      ) : (
        <div className="rd-people">
          {featured.map((practitioner) => (
            <article key={practitioner.slug}>
              <Link href={`/practitioners/${practitioner.slug}`}>
                <div className="rd-portrait">
                  {practitioner.image ? (
                    <Image
                      src={practitioner.image}
                      alt={practitioner.imageAlt ?? ""}
                      fill
                      className="object-cover"
                      style={{ objectPosition: portraitObjectPosition(practitioner.imageFocalX, practitioner.imageFocalY) }}
                      sizes="(max-width: 1023px) 46vw, 24vw"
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
        <Link className="rd-button rd-button-secondary" href="/practitioners">Explore the full Guide</Link>
      </p>
    </section>
  );
}
