import Image from "next/image";
import Link from "next/link";
import { PreviewNote } from "@/components/redesign/preview-note";
import { ImagePlaceholder } from "@/components/redesign/image-placeholder";
import { previewImagesAllowed, type SiteImageRecord, type SiteSlot as Slot } from "@/lib/site-images";

const position = { center: "center", top: "center top", bottom: "center bottom" } as const;

export function SiteSlot({
  slot,
  image,
  className,
  sizes = "(max-width: 900px) 100vw, 50vw",
}: {
  slot: Slot;
  image?: SiteImageRecord;
  className?: string;
  sizes?: string;
}) {
  const src = image?.url || slot.defaultSrc;
  const upload = previewImagesAllowed();
  const ratio = slot.aspect.replace(":", " / ");
  return (
    <div className={className} style={{ position: "relative" }}>
      {src ? (
        <div className="rd-slot-frame" style={{ position: "relative", width: "100%", aspectRatio: ratio, overflow: "hidden", background: "var(--muted)" }}>
          <Image
            src={src}
            alt=""
            fill
            priority={slot.reference === "01"}
            className="object-cover"
            style={{ objectPosition: position[image?.focal ?? "center"] }}
            sizes={sizes}
          />
        </div>
      ) : (
        <ImagePlaceholder image={slot} />
      )}
      {upload && slot.note ? <PreviewNote>{slot.note}</PreviewNote> : null}
      {upload ? (
        <Link href={`/preview/images#${slot.reference}`} className="rd-text-link" style={{ display: "inline-flex", minHeight: "2.75rem", alignItems: "center", fontSize: "0.8125rem" }}>
          Upload
        </Link>
      ) : null}
    </div>
  );
}
