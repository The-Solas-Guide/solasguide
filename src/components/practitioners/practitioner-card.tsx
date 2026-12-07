import Image from "next/image";
import Link from "next/link";
import { EmphasisText } from "@/components/practitioners/emphasis";
import { portraitObjectPosition, type Practitioner } from "@/lib/practitioners";
import { isBreakNote, practitionerCardStatus } from "@/lib/practitioner-status";
import { cn } from "@/lib/utils";

type PractitionerCardProps = {
  practitioner: Practitioner;
  variant?: "directory" | "registry";
};

export function PractitionerCard({
  practitioner,
  variant = "directory",
}: PractitionerCardProps) {
  const Heading = variant === "registry" ? "h3" : "h2";
  const content = (
    <>
      <div
        className={cn(
          "relative overflow-hidden bg-muted",
          "aspect-[4/5] sm:aspect-[3/4] xl:aspect-[4/5]",
        )}
      >
        {practitioner.image ? (
          <Image
            src={practitioner.image}
            alt={practitioner.imageAlt ?? ""}
            fill
            className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.025]"
            style={{
              objectPosition: portraitObjectPosition(
                practitioner.imageFocalX,
                practitioner.imageFocalY,
              ),
            }}
            sizes={
              variant === "registry"
                ? "(max-width: 767px) 100vw, 25vw"
                : "(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 28vw"
            }
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        {practitioner.location ? (
          <p className="max-w-full text-[0.62rem] font-semibold uppercase leading-4 tracking-[0.14em] text-pretty text-muted-foreground">
            {practitioner.location}
          </p>
        ) : null}
        <Heading className="mt-2 font-display text-xl leading-[1.08] text-balance">
          {practitioner.name}
        </Heading>
        {practitionerCardStatus[practitioner.slug] ? (
          <p className="mt-3 inline-flex w-fit border border-border px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {practitionerCardStatus[practitioner.slug]}
          </p>
        ) : null}
        {practitioner.summary &&
        !(practitionerCardStatus[practitioner.slug] && isBreakNote(practitioner.summary)) ? (
          <p className="mt-2.5 min-h-[3.75rem] line-clamp-3 text-sm leading-5 text-muted-foreground">
            <EmphasisText text={practitioner.summary} />
          </p>
        ) : null}
        <div className="mt-4 min-h-8 border-t border-border/80 pt-3">
          {practitioner.modalities.length > 0 ? (
            <>
              <span className="sr-only">Primary modality</span>
              <p className="text-[0.68rem] leading-4 text-muted-foreground">
                {[
                  practitioner.primaryModality ?? practitioner.modalities[0],
                  ...practitioner.modalities.filter(
                    (modality) =>
                      modality !==
                      (practitioner.primaryModality ?? practitioner.modalities[0]),
                  ),
                ]
                  .slice(0, 3)
                  .join(" · ")}
              </p>
            </>
          ) : null}
        </div>
      </div>
    </>
  );

  return (
    <article className="group h-full min-w-0 overflow-hidden border border-border/75 bg-muted/20 transition-colors duration-300 hover:border-accent/55 hover:bg-muted/30">
      {practitioner.hasPublishedProfile ? (
        <Link
          href={`/practitioners/${practitioner.slug}`}
          className="flex h-full min-w-0 flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
        >
          {content}
        </Link>
      ) : (
        <div className="flex h-full min-w-0 flex-col">{content}</div>
      )}
    </article>
  );
}
