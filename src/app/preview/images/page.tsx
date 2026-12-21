import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ImageManager } from "@/components/redesign/image-manager";
import { RedesignShell } from "@/components/redesign/shell";
import { getSiteImageMap, previewImagesAllowed, siteSlots } from "@/lib/site-images";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { absolute: "Preview images" },
  robots: { index: false, follow: false },
};

export default async function PreviewImagesPage() {
  if (!previewImagesAllowed()) notFound();
  const images = await getSiteImageMap();
  return (
    <RedesignShell>
      <main id="main-content" className="rd-frame rd-section">
        <h1 className="rd-display" style={{ margin: 0, fontSize: "clamp(2rem, 5vw, 3.25rem)" }}>Add photographs</h1>
        <div className="rd-body" style={{ marginTop: "1rem" }}>
          <p>Each photograph is labelled IMAGE 01 to IMAGE 12, and the same number is used on the website.</p>
          <p>Upload a JPG, PNG, or WebP under 10MB, and the site uses it wherever that image appears.</p>
        </div>
        <ImageManager
          slots={siteSlots.map((slot) => {
            const uploaded = Boolean(images[slot.reference]?.url);
            return {
              reference: slot.reference,
              title: slot.title,
              subject: slot.subject,
              aspect: slot.aspect,
              orientation: slot.orientation,
              placements: slot.placements,
              url: images[slot.reference]?.url ?? slot.defaultSrc ?? "",
              focal: images[slot.reference]?.focal ?? "center",
              status: uploaded ? "Uploaded" : slot.defaultSrc ? "Default hero" : "Placeholder",
            };
          })}
        />
      </main>
    </RedesignShell>
  );
}
