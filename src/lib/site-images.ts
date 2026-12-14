import { createClient } from "@supabase/supabase-js";
import { homepageImages, type ImageBrief } from "@/lib/redesign-content";

export type SiteSlot = ImageBrief & {
  page: string;
  defaultSrc?: string;
};

const extra = (reference: string, page: string, subject: string, aspect = "4:3", orientation = "Landscape"): SiteSlot => ({
  reference,
  page,
  subject,
  composition: subject,
  mood: "Natural light, documentary, restrained.",
  orientation,
  aspect,
  crop: "Keep the subject inside the frame.",
  authentic: "Authentic photograph preferred. Until then this slot shows a description.",
});

export const siteSlots: readonly SiteSlot[] = [
  { ...homepageImages.h01, page: "Homepage", defaultSrc: "/images/editorial/solas-hero-pavilion.webp" },
  { ...homepageImages.h02, page: "Homepage" },
  { ...homepageImages.h03, page: "Homepage" },
  { ...homepageImages.h04, page: "Homepage" },
  { ...homepageImages.h05, page: "Homepage" },
  { ...homepageImages.h06, page: "Homepage" },
  { ...homepageImages.h07, page: "Homepage" },
  { ...homepageImages.h08, page: "Homepage" },
  { ...homepageImages.h09, page: "Homepage" },
  extra("P01", "Programmes", "Wide photograph of a small professional group in a facilitated experience.", "16:7"),
  extra("P02", "Programmes", "Experienced business leaders in a facilitated conversation."),
  extra("P03", "Programmes", "A practitioner working with a small retreat group."),
  extra("P04", "Programmes", "A private experience in an elegant Bali property."),
  extra("P05", "Programmes", "A retreat room arranged for a small facilitated group.", "16:9"),
  extra("P06", "Programmes", "A practitioner facilitating a small group, photographed from the side."),
  extra("L01", "Leadership programmes", "A professional group in a facilitated conversation.", "4:5", "Portrait"),
  extra("L02", "Leadership programmes", "A facilitator with business leaders in a workshop."),
  extra("L03", "Leadership programmes", "A small group in one focused session."),
  extra("L04", "Leadership programmes", "Professionals in experiential group learning outdoors."),
  extra("L05", "Leadership programmes", "A small group in a refined retreat setting."),
  extra("L06", "Leadership programmes", "No YPO photograph. This slot stays empty of people."),
  extra("L07", "Leadership programmes", "Environmental portrait of Jitesh Patel.", "4:5", "Portrait"),
  extra("R01", "Retreat organisers", "A practitioner facilitating a small group in a natural setting.", "16:7"),
  extra("R02", "Retreat organisers", "A refined pavilion with natural light and greenery."),
  extra("R03", "Retreat organisers", "A practitioner facilitating a session."),
  extra("M01", "Membership", "Practitioners in conversation at a Solas Table.", "4:5", "Portrait"),
  extra("M02", "Membership", "A Solas Table meal.", "16:9"),
  extra("M03", "Membership", "A Solas learning workshop, such as Nikki Heyder’s session, if a suitable photograph exists."),
  extra("M04", "Membership", "A member contributing to a public conversation, such as the Human Library."),
  extra("A01", "About", "An environmental portrait of a practitioner at work.", "4:5", "Portrait"),
  extra("A02", "About", "Environmental portrait of Jitesh Patel.", "4:5", "Portrait"),
  extra("C01", "Selected work", "No YPO photograph."),
  extra("C02", "Selected work", "The Green School workshop, or an approved view of the venue."),
  extra("C03", "Selected work", "The Human Library. No photograph is available yet."),
  extra("E01", "Enquiry", "Portrait of Jitesh Patel.", "1:1"),
];

export type Focal = "center" | "top" | "bottom";
export type SiteImageRecord = { url: string; focal: Focal };

const MAX_BYTES = 10 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export function previewImagesAllowed() {
  return process.env.VERCEL_ENV !== "production";
}

export function siteSlot(id: string) {
  return siteSlots.find((slot) => slot.reference === id);
}

function supabaseUrl() {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "") ?? "";
}

function publicObjectUrl(path: string) {
  const base = supabaseUrl();
  if (!base) return "";
  return `${base}/storage/v1/object/public/site-images/${path}`;
}

export async function getSiteImageMap(): Promise<Record<string, SiteImageRecord>> {
  const url = publicObjectUrl("manifest.json");
  if (!url) return {};
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) return {};
    const body = await response.json() as Record<string, { ext?: string; focal?: Focal }>;
    const map: Record<string, SiteImageRecord> = {};
    for (const [id, record] of Object.entries(body)) {
      if (!siteSlot(id) || !record.ext) continue;
      map[id] = {
        url: publicObjectUrl(`${id}.${record.ext}`),
        focal: record.focal === "top" || record.focal === "bottom" ? record.focal : "center",
      };
    }
    return map;
  } catch {
    return {};
  }
}

function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}

async function readManifest(client: NonNullable<ReturnType<typeof adminClient>>) {
  const downloaded = await client.storage.from("site-images").download("manifest.json");
  if (downloaded.error || !downloaded.data) return {} as Record<string, { ext: string; focal: Focal }>;
  try {
    return JSON.parse(await downloaded.data.text()) as Record<string, { ext: string; focal: Focal }>;
  } catch {
    return {};
  }
}

export async function saveSiteImage(slotId: string, file: File, focal: Focal) {
  if (!previewImagesAllowed()) return { error: "Image uploads are not available on the production site." };
  if (!siteSlot(slotId)) return { error: "That image slot does not exist." };
  if (!allowedTypes.has(file.type)) return { error: "Use a JPG, PNG, or WebP image." };
  if (file.size <= 0 || file.size > MAX_BYTES) return { error: "Images must be under 10MB." };
  const client = adminClient();
  if (!client) return { error: "Image storage is not configured. The preview needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, and the site-images bucket." };
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const manifest = await readManifest(client);
  const previous = manifest[slotId];
  if (previous && previous.ext !== ext) {
    await client.storage.from("site-images").remove([`${slotId}.${previous.ext}`]);
  }
  const uploaded = await client.storage.from("site-images").upload(`${slotId}.${ext}`, Buffer.from(await file.arrayBuffer()), {
    contentType: file.type,
    upsert: true,
  });
  if (uploaded.error) return { error: "The image could not be stored. The site-images bucket may not exist yet." };
  manifest[slotId] = { ext, focal };
  const saved = await client.storage.from("site-images").upload("manifest.json", JSON.stringify(manifest), {
    contentType: "application/json",
    upsert: true,
  });
  if (saved.error) return { error: "The image was stored, but the preview list could not be updated." };
  return { ok: true as const };
}

export async function removeSiteImage(slotId: string) {
  if (!previewImagesAllowed()) return { error: "Image uploads are not available on the production site." };
  if (!siteSlot(slotId)) return { error: "That image slot does not exist." };
  const client = adminClient();
  if (!client) return { error: "Image storage is not configured on this preview." };
  const manifest = await readManifest(client);
  const current = manifest[slotId];
  if (current) {
    await client.storage.from("site-images").remove([`${slotId}.${current.ext}`]);
    delete manifest[slotId];
    await client.storage.from("site-images").upload("manifest.json", JSON.stringify(manifest), {
      contentType: "application/json",
      upsert: true,
    });
  }
  return { ok: true as const };
}
