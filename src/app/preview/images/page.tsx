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
          <p>Choose a slot from IMAGE 01 to IMAGE 12, then upload a JPG, PNG, or WebP under 10MB. The site uses that photograph wherever the slot appears. Remove it to return to the description. IMAGE 01 returns to the current homepage hero.</p>
          <p>This page works on the preview only. It does not change practitioner portraits.</p>
          <p>If an upload says storage is not configured, the site-images bucket still needs to be created from the migration in this branch, and the preview needs its Supabase service role.</p>
        </div>
        <ImageManager
          slots={siteSlots.map((slot) => ({
            reference: slot.reference,
            page: slot.page,
            subject: slot.subject,
            aspect: slot.aspect,
            orientation: slot.orientation,
            url: images[slot.reference]?.url ?? slot.defaultSrc ?? "",
            focal: images[slot.reference]?.focal ?? "center",
          }))}
        />
      </main>
    </RedesignShell>
  );
}
