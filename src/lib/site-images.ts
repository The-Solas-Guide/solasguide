import { createClient } from "@supabase/supabase-js";
import type { ImageBrief } from "@/lib/redesign-content";

export type SiteSlot = ImageBrief & {
  page: string;
  defaultSrc?: string;
  note?: string;
};

const slot = (
  reference: string,
  page: string,
  subject: string,
  composition: string,
  aspect: string,
  authentic: string,
  orientation = aspect === "4:5" ? "Portrait" : "Landscape",
): SiteSlot => ({
  reference,
  page,
  subject,
  composition,
  mood: "Natural light, documentary, restrained.",
  orientation,
  aspect,
  crop: composition,
  authentic,
});

export const siteSlots: readonly SiteSlot[] = [
  {
    ...slot(
      "01",
      "Homepage",
      "A small group of experienced professionals engaged in a facilitated conversation in a beautiful Bali setting.",
      "Natural interaction, mature participants, thoughtful expressions and understated surroundings. Keep essential faces within the central area for cropping.",
      "4:5",
      "Authentic photograph preferred.",
    ),
    defaultSrc: "/images/editorial/solas-hero-pavilion.webp",
    note: "IMAGE 01 is the intended final photograph. This frame currently shows the live homepage hero.",
  },
  slot(
    "02",
    "Homepage and programmes",
    "An experienced facilitator actively working with a professional group.",
    "Show participants listening, contributing or interacting rather than simply watching a presenter.",
    "4:3",
    "Authentic photograph preferred. Natural documentary photography.",
  ),
  slot(
    "03",
    "Homepage and about",
    "An environmental portrait of an experienced practitioner in their working space.",
    "Natural light, individual character and quiet professional confidence.",
    "4:3",
    "Authentic photograph preferred. Reuse existing approved practitioner photography where appropriate.",
  ),
  slot(
    "04",
    "Homepage and membership",
    "An authentic photograph from an actual Solas Table gathering.",
    "Practitioners engaged in genuine conversation over a shared meal. Warm, relaxed and connected.",
    "4:3",
    "Authentic photograph required.",
  ),
  slot(
    "05",
    "Programmes",
    "A wide photograph of a professional group participating in a facilitated experience in a beautiful setting.",
    "Include people, architecture and a sense of place. The environment should feel refined but not ostentatious. Ensure an appropriate mobile crop.",
    "16:7",
    "Authentic photograph preferred.",
  ),
  slot(
    "06",
    "Programmes",
    "An experienced practitioner facilitating a small group in a refined natural setting.",
    "Show the experience and interaction rather than simply the location.",
    "4:3",
    "Authentic photograph preferred. Natural editorial photography.",
  ),
  slot(
    "07",
    "Programmes",
    "An original approved photograph of Jitesh facilitating the couples connection session, or participants engaged in the actual YPO experience.",
    "The photograph should be from the actual engagement. No YPO photograph is on file yet.",
    "4:3",
    "Authentic photograph required.",
  ),
  slot(
    "08",
    "Programmes",
    "An original photograph from one of the Green School workshops, or an approved photograph of the relevant venue.",
    "The workshop itself, not a stock classroom.",
    "4:3",
    "Authentic photograph required.",
  ),
  slot(
    "09",
    "Programmes",
    "An original photograph from the Human Library, featuring the practitioners and the audience or participants.",
    "Kartika Alexandra and Ibu Ida Resi Alit, with the people they were in conversation with.",
    "4:3",
    "Authentic photograph required.",
  ),
  slot(
    "10",
    "Programmes and about",
    "A professional environmental portrait of Jitesh Patel.",
    "Natural light, understated clothing, relaxed but confident posture and an approachable expression. The setting should feel refined but natural.",
    "4:5",
    "Authentic photograph required.",
  ),
  slot(
    "11",
    "Membership",
    "An authentic photograph from one of the previous Solas Table gatherings.",
    "Genuine conversations, shared meals and practitioner interaction. Do not show private contact details.",
    "4:3",
    "Authentic photograph required.",
  ),
  slot(
    "12",
    "Membership",
    "An original photograph or approved screenshot from the Nikki Heyder Business Sustainability Blueprint workshop, or another relevant Solas Guide learning event.",
    "The workshop in progress, or an approved still from it.",
    "4:3",
    "Authentic photograph required.",
  ),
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
