import { bookCallHref, SOLAS_LETTER_SIGNUP_FORM_URL } from "@/lib/membership-content";
import { guideEmail } from "@/lib/public-journeys";

/** Programme conversations use the enquiry section on the programmes page. */
export const discussProgrammeHref = "/programmes#enquire";

export const redesignInstagramHref = "https://www.instagram.com/solasguide/";

export const redesignTitle = "The Solas Guide | Trusted Wellness Practitioners & Bespoke Programmes";
export const redesignDescription =
  "The Solas Guide independently reviews wellness practitioners and brings their expertise together to design bespoke programmes for leadership teams, professional groups and retreat organisers.";

export const plannedRoutes = [
  { href: "/leadership-programmes", label: "Leadership & professional groups" },
  { href: "/retreat-organisers", label: "Retreat organisers & travel partners" },
  { href: "/selected-work", label: "Selected work" },
  { href: "/about", label: "About" },
  { href: "/about#standards", label: "Editorial standards" },
] as const;

export const programmeLinks = [
  { href: "/programmes", label: "Overview" },
  { href: "/leadership-programmes", label: "Leadership & professional groups" },
  { href: "/retreat-organisers", label: "Retreat organisers & travel partners" },
  { href: "/selected-work", label: "Selected work" },
] as const;

export type ImageBrief = {
  reference: string;
  subject: string;
  composition: string;
  mood: string;
  orientation: string;
  aspect: string;
  crop: string;
  authentic: string;
};

export const homepageImages = {
  h01: {
    reference: "H01",
    subject: "A professional group in a facilitated discussion in a Bali setting.",
    composition: "Participants look like experienced professionals, in natural conversation, with mixed ages and backgrounds.",
    mood: "Thoughtful, warm, confident and sophisticated.",
    orientation: "Portrait",
    aspect: "4:5",
    crop: "Keep essential faces within the central 75%.",
    authentic: "Authentic photograph strongly preferred.",
  },
  h02: {
    reference: "H02",
    subject: "A small group of senior professionals in a facilitated discussion.",
    composition: "Show participation and thoughtful conversation rather than a formal conference.",
    mood: "Attentive and unforced.",
    orientation: "Landscape",
    aspect: "4:3",
    crop: "Keep faces and hands in the conversation inside the frame.",
    authentic: "Authentic photograph preferred.",
  },
  h03: {
    reference: "H03",
    subject: "An experienced facilitator working with a small group in an open-air setting.",
    composition: "Both the participants and the facilitator should be visible.",
    mood: "Calm and focused.",
    orientation: "Landscape",
    aspect: "4:3",
    crop: "Do not crop out the facilitator.",
    authentic: "Authentic photograph preferred.",
  },
  h04: {
    reference: "H04",
    subject: "An environmental portrait of an experienced practitioner in their own studio or professional space.",
    composition: "One person, natural light, quiet confidence.",
    mood: "Quiet and assured.",
    orientation: "Landscape",
    aspect: "4:3",
    crop: "Leave room around the person; avoid a tight headshot.",
    authentic: "Authentic photograph preferred.",
  },
  h05: {
    reference: "H05",
    subject: "Jitesh in conversation with a practitioner, in their working environment or an informal meeting.",
    composition: "Two people, both engaged.",
    mood: "Genuine, engaged and quietly professional.",
    orientation: "Landscape",
    aspect: "4:3",
    crop: "Keep both faces readable.",
    authentic: "Authentic photograph required.",
  },
  h06: {
    reference: "H06",
    subject: "No photograph. YPO photographs cannot be shared.",
    composition: "This card uses the YPO logo, not a photograph.",
    mood: "Neutral.",
    orientation: "Landscape",
    aspect: "4:3",
    crop: "Do not add faces or identifying details.",
    authentic: "This card uses no photo.",
  },
  h07: {
    reference: "H07",
    subject: "The Green School workshop for parents and staff, or an approved photograph of the venue.",
    composition: "The workshop itself, not a stock classroom.",
    mood: "Practical and human.",
    orientation: "Landscape",
    aspect: "4:3",
    crop: "Use an approved frame only.",
    authentic: "Authentic photograph required. No photo is available for this preview.",
  },
  h08: {
    reference: "H08",
    subject: "The Human Library at the Ubud Writers & Readers Festival.",
    composition: "Meaningful conversation between participants.",
    mood: "Attentive and unposed.",
    orientation: "Landscape",
    aspect: "4:3",
    crop: "Use an approved frame only.",
    authentic: "Authentic photograph required. No photo is available yet.",
  },
  h09: {
    reference: "H09",
    subject: "Practitioners connecting over a meal at The Solas Table.",
    composition: "Genuine conversation, laughter or attentive listening.",
    mood: "Warm, relaxed and connected.",
    orientation: "Landscape",
    aspect: "4:3",
    crop: "Keep the table and faces in frame.",
    authentic: "Authentic photograph required.",
  },
} as const satisfies Record<string, ImageBrief>;

export const selectedWorkPageNotes = {
  ypo: "[PLACEHOLDER: case study not yet written]",
  greenSchool: "[PLACEHOLDER: case study not yet written]",
  ubud: "[PLACEHOLDER: case study not yet written. No photograph is available yet.]",
} as const;

export const redesignContact = {
  email: guideEmail,
  call: bookCallHref,
  newsletter: SOLAS_LETTER_SIGNUP_FORM_URL,
} as const;
