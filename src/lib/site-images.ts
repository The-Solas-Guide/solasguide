import { createClient } from "@supabase/supabase-js";
import type { ImageBrief } from "@/lib/redesign-content";

export type SitePage = "Homepage" | "Programmes" | "Membership" | "About";

export type SitePlacement = {
  page: SitePage;
  section: string;
  href: string;
  order: number;
};

export type SiteSlot = ImageBrief & {
  page: string;
  title: string;
  placements: SitePlacement[];
  defaultSrc?: string;
  note?: string;
  placeholderTitle?: string;
  placeholderDescription?: string;
  placeholderAspect?: string;
};

const slot = (
  reference: string,
  page: string,
  subject: string,
  composition: string,
  aspect: string,
  authentic: string,
  orientation = aspect === "4:5" ? "Portrait" : "Landscape",
): Omit<SiteSlot, "title" | "placements"> => ({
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
      "An experienced facilitator working with a small group of professionals in a refined Bali setting.",
      "Genuine conversation, participation and natural interaction. Warm, sophisticated documentary photography. Avoid posed corporate imagery and conventional yoga retreat imagery.",
      "4:5",
      "Authentic photograph preferred.",
    ),
    defaultSrc: "/images/editorial/solas-hero-pavilion.webp",
    note: "IMAGE 01 is the intended final photograph. This frame currently shows the live homepage hero.",
    title: "Professional group experience",
    placeholderTitle: "IMAGE 01 — Professional group experience",
    placeholderDescription:
      "An experienced facilitator working with a small group of professionals in a refined Bali setting. Genuine conversation, participation and natural interaction. Warm, sophisticated documentary photography. Avoid posed corporate imagery and conventional yoga retreat imagery.",
    placeholderAspect: "Aspect ratio: 4:5 portrait. Authentic photograph preferred.",
    placements: [
      { page: "Homepage", section: "Trusted practitioners. Thoughtfully designed programmes.", href: "/", order: 1 },
    ],
  },
  {
    ...slot(
      "02",
      "Homepage",
      "An experienced facilitator actively working with a professional group.",
      "Show participants listening, contributing or interacting rather than simply watching a presenter.",
      "4:3",
      "Authentic photograph preferred. Natural documentary photography.",
    ),
    title: "Facilitator with a professional group",
    placements: [
      { page: "Homepage", section: "Bespoke programmes", href: "/", order: 2 },
    ],
  },
  {
    ...slot(
      "03",
      "Homepage and about",
      "An environmental portrait of an established Solas Guide practitioner in their own professional setting.",
      "Natural light, individual character and quiet confidence. Approved existing practitioner photography may be used.",
      "4:3",
      "Authentic photograph preferred. Reuse existing approved practitioner photography where appropriate.",
    ),
    title: "Practitioner portrait",
    placeholderTitle: "IMAGE 03 — Practitioner portrait",
    placeholderDescription:
      "An environmental portrait of an established Solas Guide practitioner in their own professional setting. Natural light, individual character and quiet confidence. Approved existing practitioner photography may be used.",
    placeholderAspect: "Aspect ratio: 4:3 landscape.",
    placements: [
      { page: "Homepage", section: "The practitioner guide", href: "/", order: 3 },
      { page: "About", section: "Wellness has grown. Trust needs to keep pace.", href: "/about", order: 1 },
    ],
  },
  {
    ...slot(
      "04",
      "Homepage and membership",
      "An authentic photograph from an actual Solas Table gathering.",
      "Practitioners engaged in genuine conversation over a shared meal. Warm, relaxed and connected.",
      "4:3",
      "Authentic photograph required.",
    ),
    title: "Solas Table",
    placements: [
      { page: "Homepage", section: "A community beyond the Guide.", href: "/", order: 4 },
      { page: "Membership", section: "For practitioners committed to the quality of their work.", href: "/membership", order: 1 },
    ],
  },
  {
    ...slot(
      "05",
      "Programmes",
      "A wide photograph of a professional group participating in a facilitated experience in a beautiful setting.",
      "Include people, architecture and a sense of place. The environment should feel refined but not ostentatious. Ensure an appropriate mobile crop.",
      "16:7",
      "Authentic photograph preferred.",
    ),
    title: "Programmes top banner",
    placements: [
      { page: "Programmes", section: "Programmes designed around your group.", href: "/programmes", order: 1 },
    ],
  },
  {
    ...slot(
      "06",
      "Programmes",
      "An experienced practitioner facilitating a small group in a refined natural setting.",
      "Show the experience and interaction rather than simply the location.",
      "4:3",
      "Authentic photograph preferred. Natural editorial photography.",
    ),
    title: "Retreat organisers & travel partners",
    placements: [
      { page: "Programmes", section: "Retreat organisers & travel partners", href: "/programmes#retreat-organisers", order: 3 },
    ],
  },
  {
    ...slot(
      "07",
      "Programmes",
      "An original photograph of Jitesh facilitating the couples connection session or participants engaged in the actual experience.",
      "The photograph should demonstrate professional facilitation and genuine participant involvement.",
      "4:3",
      "Authentic photograph required.",
    ),
    title: "YPO engagement",
    placeholderTitle: "IMAGE 07 — YPO engagement",
    placeholderDescription:
      "An original photograph of Jitesh facilitating the couples connection session or participants engaged in the actual experience. The photograph should demonstrate professional facilitation and genuine participant involvement.",
    placeholderAspect: "Aspect ratio: 4:3 landscape. Authentic photograph required.",
    placements: [
      { page: "Programmes", section: "YPO", href: "/programmes#selected-experience", order: 4 },
    ],
  },
  {
    ...slot(
      "08",
      "Programmes",
      "A speaker addressing a professional group in a facilitated session.",
      "Show the speaker and participants in a professional setting. Keep essential faces within the central area for cropping.",
      "4:3",
      "Authentic photograph preferred.",
    ),
    title: "Programmes — Leadership & professional groups",
    placements: [
      { page: "Programmes", section: "Leadership & professional groups", href: "/programmes#leadership", order: 2 },
    ],
  },
  {
    ...slot(
      "10",
      "Programmes and about",
      "A professional environmental portrait of Jitesh Patel.",
      "Natural light, understated clothing, relaxed but confident posture and an approachable expression. The setting should feel refined but natural.",
      "4:5",
      "Authentic photograph required.",
    ),
    title: "Jitesh Patel portrait",
    placements: [
      { page: "Programmes", section: "Your point of contact", href: "/programmes#enquire", order: 5 },
      { page: "About", section: "Jitesh Patel", href: "/about", order: 2 },
    ],
  },
  {
    ...slot(
      "11a",
      "Membership",
      "An authentic photograph from an earlier Solas Table.",
      "Practitioners engaged in conversation over a shared meal.",
      "4:3",
      "Authentic photograph required.",
    ),
    title: "Solas Table gathering",
    placeholderTitle: "IMAGE 11A — Solas Table gathering",
    placeholderDescription:
      "An authentic photograph from an earlier Solas Table. Practitioners engaged in conversation over a shared meal.",
    placeholderAspect: "Aspect ratio: 4:3 landscape.",
    placements: [
      { page: "Membership", section: "The Solas Table", href: "/membership", order: 2 },
    ],
  },
  {
    ...slot(
      "11b",
      "Membership",
      "An authentic photograph from another gathering, showing different practitioners interacting naturally.",
      "Different practitioners interacting naturally.",
      "4:3",
      "Authentic photograph required.",
    ),
    title: "Solas Table gathering",
    placeholderTitle: "IMAGE 11B — Solas Table gathering",
    placeholderDescription:
      "An authentic photograph from another gathering, showing different practitioners interacting naturally.",
    placeholderAspect: "Aspect ratio: 4:3 landscape.",
    placements: [
      { page: "Membership", section: "The Solas Table", href: "/membership", order: 3 },
    ],
  },
  {
    ...slot(
      "11c",
      "Membership",
      "An authentic photograph from the December charity gathering showing the shared table, participants and atmosphere.",
      "The shared table, participants and atmosphere.",
      "4:3",
      "Authentic photograph required.",
    ),
    title: "Solas Table at Sari Hati School",
    placeholderTitle: "IMAGE 11C — Solas Table at Sari Hati School",
    placeholderDescription:
      "An authentic photograph from the December charity gathering showing the shared table, participants and atmosphere.",
    placeholderAspect: "Aspect ratio: 4:3 landscape.",
    placements: [
      { page: "Membership", section: "The Solas Table", href: "/membership", order: 4 },
    ],
  },
  {
    ...slot(
      "12",
      "Membership",
      "An original photograph from a Solas Guide professional development gathering or learning event.",
      "Practitioners in conversation or a learning session in progress. Do not imply a specific workshop unless the photograph is from that event.",
      "4:3",
      "Authentic photograph required.",
    ),
    title: "Professional development",
    placements: [
      { page: "Membership", section: "Learning from one another.", href: "/membership", order: 5 },
    ],
  },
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

function versionToken(file: {
  updated_at?: string | null;
  created_at?: string | null;
  metadata?: { eTag?: string } | null;
}) {
  const stamp = file.updated_at || file.created_at || "";
  const parsed = Date.parse(stamp);
  const etag = file.metadata?.eTag?.replace(/[^a-zA-Z0-9]/g, "") ?? "";
  if (Number.isFinite(parsed) && etag) return `${parsed}${etag}`;
  if (Number.isFinite(parsed)) return String(parsed);
  if (etag) return etag;
  return String(Date.now());
}

function publicObjectUrl(path: string, version?: string) {
  const base = supabaseUrl();
  if (!base) return "";
  const url = `${base}/storage/v1/object/public/site-images/${path}`;
  return version ? `${url}?v=${version}` : url;
}

function objectName(slotId: string, ext: string, focal: Focal) {
  return focal === "center" ? `${slotId}.${ext}` : `${slotId}.${focal}.${ext}`;
}

function parseSlotFile(name: string) {
  const match = /^(11[abc]|0[1-9]|1[0-2])(?:\.(top|bottom))?\.(jpg|png|webp)$/.exec(name);
  if (!match) return null;
  const focal: Focal = match[2] === "top" || match[2] === "bottom" ? match[2] : "center";
  return { id: match[1], ext: match[3], focal };
}

function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}

type StorageClient = NonNullable<ReturnType<typeof adminClient>>;

async function listSlotFiles(client: StorageClient) {
  const listed = await client.storage.from("site-images").list("", { limit: 100 });
  if (listed.error || !listed.data) return [];
  return listed.data.flatMap((file) => {
    const parsed = parseSlotFile(file.name);
    return parsed ? [{ ...parsed, name: file.name, version: versionToken(file) }] : [];
  });
}

export async function getSiteImageMap(): Promise<Record<string, SiteImageRecord>> {
  const client = adminClient();
  if (!client) return {};
  const files = await listSlotFiles(client);
  const map: Record<string, SiteImageRecord> = {};
  for (const file of files) {
    if (!siteSlot(file.id)) continue;
    map[file.id] = { url: publicObjectUrl(file.name, file.version), focal: file.focal };
  }
  return map;
}

export async function saveSiteImage(slotId: string, file: File, focal: Focal) {
  if (!previewImagesAllowed()) return { error: "Image uploads are not available on the production site." };
  if (!siteSlot(slotId)) return { error: "That image slot does not exist." };
  if (!allowedTypes.has(file.type)) return { error: "Use a JPG, PNG, or WebP image." };
  if (file.size <= 0 || file.size > MAX_BYTES) return { error: "Images must be under 10MB." };
  const client = adminClient();
  if (!client) return { error: "Image storage is not configured. The preview needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, and the site-images bucket." };
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const name = objectName(slotId, ext, focal);
  const existing = await listSlotFiles(client);
  const stale = existing.filter((item) => item.id === slotId && item.name !== name).map((item) => item.name);
  if (stale.length) await client.storage.from("site-images").remove(stale);
  const uploaded = await client.storage.from("site-images").upload(name, Buffer.from(await file.arrayBuffer()), {
    contentType: file.type,
    upsert: true,
  });
  if (uploaded.error) return { error: "The image could not be stored. The site-images bucket may not exist yet." };
  return { ok: true as const };
}

export async function removeSiteImage(slotId: string) {
  if (!previewImagesAllowed()) return { error: "Image uploads are not available on the production site." };
  if (!siteSlot(slotId)) return { error: "That image slot does not exist." };
  const client = adminClient();
  if (!client) return { error: "Image storage is not configured on this preview." };
  const existing = await listSlotFiles(client);
  const names = existing.filter((item) => item.id === slotId).map((item) => item.name);
  if (names.length) await client.storage.from("site-images").remove(names);
  return { ok: true as const };
}
