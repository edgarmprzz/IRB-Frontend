export interface Occasion {
  id: string;
  label: string;
  suggestions: string[];
}
export const occasionGroups: { label: string; occasions: Occasion[] }[] = [
  {
    label: "Business",
    occasions: [
      {
        id: "business-meeting",
        label: "Business meeting",
        suggestions: ["Wi-Fi", "Projector"],
      },
      {
        id: "workshop-training",
        label: "Workshop or training",
        suggestions: ["Whiteboard", "Tables & chairs"],
      },
      {
        id: "conference-seminar",
        label: "Conference or seminar",
        suggestions: ["Projector", "Step-free access"],
      },
      {
        id: "team-retreat",
        label: "Team retreat",
        suggestions: ["Wi-Fi", "Covered terrace"],
      },
      {
        id: "networking",
        label: "Networking event",
        suggestions: ["Tables & chairs", "Outside food allowed"],
      },
      {
        id: "corporate-celebration",
        label: "Corporate celebration",
        suggestions: ["In-house catering", "Step-free access"],
      },
    ],
  },
  {
    label: "Social",
    occasions: [
      {
        id: "birthday",
        label: "Birthday celebration",
        suggestions: ["Outside food allowed", "Kitchenette", "Tables & chairs"],
      },
      {
        id: "wedding-reception",
        label: "Wedding or reception",
        suggestions: ["Step-free access", "Covered terrace"],
      },
      {
        id: "baby-bridal-shower",
        label: "Baby or bridal shower",
        suggestions: ["Tables & chairs", "Kitchenette"],
      },
      {
        id: "family-gathering",
        label: "Family gathering",
        suggestions: ["Outside food allowed", "Tables & chairs"],
      },
      {
        id: "private-dining",
        label: "Private dining",
        suggestions: ["In-house catering", "Dining tables"],
      },
    ],
  },
  {
    label: "Community",
    occasions: [
      {
        id: "community-gathering",
        label: "Community gathering",
        suggestions: [
          "Tables & chairs",
          "Covered terrace",
          "Outside food allowed",
        ],
      },
      {
        id: "faith-gathering",
        label: "Faith or religious gathering",
        suggestions: ["Wi-Fi", "Tables & chairs"],
      },
      {
        id: "fundraiser",
        label: "Fundraiser or charity event",
        suggestions: ["Step-free access", "Projector"],
      },
      {
        id: "memorial",
        label: "Memorial or celebration of life",
        suggestions: ["Tables & chairs", "Step-free access"],
      },
    ],
  },
  {
    label: "Creative & activities",
    occasions: [
      {
        id: "dance-fitness",
        label: "Dance or fitness class",
        suggestions: ["Sprung floor", "Mirrors", "Speaker"],
      },
      {
        id: "rehearsal-performance",
        label: "Rehearsal or performance",
        suggestions: ["Sprung floor", "Speaker"],
      },
      {
        id: "photo-video",
        label: "Photo or video shoot",
        suggestions: ["Loading entrance", "Wi-Fi"],
      },
      {
        id: "screening-presentation",
        label: "Screening or presentation",
        suggestions: ["Projector", "Tables & chairs"],
      },
      {
        id: "pop-up-launch",
        label: "Pop-up or product launch",
        suggestions: ["Loading entrance", "Step-free access"],
      },
    ],
  },
];
const all = [
  ...occasionGroups.flatMap((g) => g.occasions),
  { id: "other", label: "Other occasion", suggestions: [] },
];
const legacy: Record<string, string> = {
  "Meeting or workshop": "business-meeting",
  "Birthday or family gathering": "birthday",
  "Dance rehearsal": "rehearsal-performance",
  "Bible study or discussion": "faith-gathering",
  "Picnic or outdoor gathering": "community-gathering",
};
export function normalizeOccasion(value: unknown): string {
  if (typeof value !== "string") return "";
  return (
    legacy[value] ??
    all.find((o) => o.id === value || o.label === value)?.id ??
    ""
  );
}
export const occasionLabel = (id: string) =>
  all.find((o) => o.id === normalizeOccasion(id))?.label ??
  "Occasion not specified";
export const occasionSuggestions = (id: string) =>
  all.find((o) => o.id === normalizeOccasion(id))?.suggestions ?? [];
