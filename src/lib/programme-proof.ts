export type ProgrammeProof = {
  line: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

export const programmeProof: readonly ProgrammeProof[] = [
  {
    src: "/brand/proof/ypo.png",
    alt: "YPO",
    line: "YPO leadership retreat: workshop facilitation and practitioner sourcing",
    width: 253,
    height: 96,
  },
  {
    src: "/brand/proof/green-school.png",
    alt: "Green School",
    line: "Workshop facilitation for Green School parents and staff",
    width: 196,
    height: 96,
  },
  {
    src: "/brand/proof/ubud-writers-festival-wordmark.png",
    alt: "Ubud Writers & Readers Festival",
    line: "Ubud Writers & Readers Festival, with Solas Guide members",
    width: 127,
    height: 122,
  },
  {
    line: "YPO members at our first Solas Table, on how they'd use the Guide",
  },
];

export const programmeOffers = [
  ["Group programmes", "Retreats, leadership groups and professional communities, designed, staffed and run on site."],
  ["Private work", "Individuals, couples and families, discreetly arranged."],
  ["Workshops and talks", "For organisations, festivals and conferences."],
] as const;
