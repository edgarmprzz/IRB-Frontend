import type {
  Property,
  SearchCriteria,
  Space,
  SpaceRepository,
} from "./models";
const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;
export const images = {
  loft: photo("photo-1519167758481-83f550bb49b3"),
  meeting: photo("photo-1497366754035-f200968a6e72"),
  garden: photo("photo-1519225421980-715cb0215aed"),
  studio: photo("photo-1497366811353-6870744d04b2"),
  dining: photo("photo-1414235077428-338989a2e8c0"),
  room: photo("photo-1497366811353-6870744d04b2"),
};
const east: Property = {
  id: "east",
  name: "Eastside Assembly",
  city: "Austin",
  region: "Texas, United States",
  neighborhood: "East Austin",
  address: "Sample location · East 6th Street",
  operator: "Eastside Assembly team",
  description:
    "A neighborhood gathering place in a converted warehouse. The shared courtyard and entrance serve several independently rented rooms.",
  timezone: "America/Chicago",
  amenities: ["Shared courtyard", "Restrooms", "Loading entrance"],
  parking: {
    type: "shared",
    certainty: "estimated",
    count: 40,
    description:
      "About 40 shared spots · availability varies; no spaces reserved",
  },
};
const grove: Property = {
  id: "grove",
  name: "The Grove House",
  city: "Austin",
  region: "Texas, United States",
  neighborhood: "South Austin",
  address: "Sample location · South Congress Avenue",
  operator: "Grove House events",
  description:
    "An intimate event property with a garden, covered terrace, and indoor gathering room. Garden access depends on the space rented.",
  timezone: "America/Chicago",
  amenities: ["Restrooms", "Covered arrival", "Garden paths"],
  parking: {
    type: "dedicated",
    certainty: "confirmed",
    count: 24,
    description: "24 dedicated spots included · confirmed sample count",
  },
};
const common: Property = {
  id: "common",
  name: "Common Ground",
  city: "Austin",
  region: "Texas, United States",
  neighborhood: "Downtown",
  address: "Sample location · West 5th Street",
  operator: "Common Ground workspace",
  description:
    "A public rental workspace with a staffed lobby and shared lounge. Meeting rooms have their own equipment and capacities.",
  timezone: "America/Chicago",
  amenities: ["Staffed lobby", "Shared lounge", "Elevator"],
  parking: {
    type: "nearby",
    certainty: "unknown",
    description: "Paid public garage nearby · parking count unknown",
  },
};
const base = {
  minimumHours: 2,
  indoor: true,
  accessible: true,
  fee: 35,
  securityDeposit: 150,
  unavailableDate: "2026-12-20",
  food: "Allowed" as const,
  catering: "Approval required" as const,
  foodNote: "Outside food allowed. Outside caterers require host approval.",
  noise:
    "Usually quiet · host-reported. Shared courtyard activity may be audible.",
  music: "Conditional" as const,
  rules: [
    "Setup and cleanup must fit inside your rental time.",
    "No smoking or confetti.",
    "Amplified music ends at 9 p.m.; keep doors closed.",
  ],
  cancellation:
    "Sample terms: cancel at least 7 days before the event for a full rental refund. Later cancellations are non-refundable.",
};
export const spaces: Space[] = [
  {
    ...base,
    id: "sunlit-loft",
    name: "The Sunlit Loft",
    property: east,
    type: "Event loft",
    description:
      "Tall warehouse windows, warm timber, and room to make it your own. Arrange a long-table celebration, a creative workshop, or a relaxed team gathering.",
    photos: [images.loft, images.room, images.dining],
    seated: 40,
    standing: 60,
    area: 1200,
    distance: 1.8,
    amenities: ["Wi-Fi", "Tables & chairs", "Projector"],
    rate: 95,
    fee: 45,
    availability: "instant",
    permittedSound: {
      level: "amplified",
      note: "Until 9 p.m.; keep doors closed.",
    },
    position: [61, 36],
  },
  {
    ...base,
    id: "garden-room",
    name: "Garden Room & Terrace",
    property: grove,
    type: "Garden & terrace",
    description:
      "An airy gathering room opening onto a covered terrace. A welcoming setting for family celebrations, small receptions, and an afternoon together.",
    photos: [images.garden, images.dining, images.loft],
    seated: 50,
    standing: 70,
    area: 1600,
    distance: 3.2,
    indoor: false,
    amenities: ["Tables & chairs", "Kitchenette", "Covered terrace"],
    rate: 120,
    fee: 60,
    availability: "request",
    permittedSound: {
      level: "amplified",
      note: "Until 9 p.m.; keep doors closed.",
    },
    food: "Conditional",
    foodNote:
      "Birthday cakes allowed. Other outside food requires approval; licensed caterers only.",
    position: [38, 69],
  },
  {
    ...base,
    id: "boardroom",
    name: "The Workshop Room",
    property: common,
    type: "Meeting room",
    description:
      "A bright, focused room for thoughtful work. A large display, movable tables, and a whiteboard make it easy to switch from presentation to collaboration.",
    photos: [images.meeting, images.room],
    seated: 24,
    standing: 30,
    area: 650,
    distance: 0.6,
    amenities: ["Wi-Fi", "Projector", "Whiteboard"],
    rate: 55,
    fee: 20,
    securityDeposit: 0,
    availability: "instant",
    music: "Prohibited",
    permittedSound: {
      level: "conversation",
      note: "Conversation and presentations only; no amplified music.",
    },
    noise: "Quiet enclosed room · host-reported.",
    rules: [
      "Conversation and presentations only; amplified music prohibited.",
      "Setup and cleanup are included in your booked time.",
    ],
    position: [44, 44],
  },
  {
    ...base,
    id: "movement-studio",
    name: "Movement Studio",
    property: east,
    type: "Dance studio",
    description:
      "An open studio for rehearsal and movement, with a sprung wood floor and a full mirror wall. Seating is available along the perimeter.",
    photos: [images.studio, images.room],
    seated: 20,
    standing: 35,
    area: 900,
    distance: 2.4,
    amenities: ["Sprung floor", "Mirrors", "Speaker"],
    rate: 65,
    fee: 25,
    availability: "request",
    music: "Allowed",
    permittedSound: {
      level: "amplified",
      note: "Until 9 p.m.; keep doors closed.",
    },
    food: "Prohibited",
    foodNote:
      "Water only in the studio. Food and catering prohibited on the dance floor.",
    catering: "Prohibited",
    position: [74, 47],
  },
  {
    ...base,
    id: "private-dining",
    name: "The Table Room",
    property: grove,
    type: "Private dining",
    description:
      "A private dining setting for an unhurried dinner or a small celebration. The host creates a catering proposal based on your event.",
    photos: [images.dining, images.garden],
    seated: 32,
    standing: 40,
    area: 800,
    distance: 3.5,
    amenities: ["Dining tables", "In-house catering", "Restrooms"],
    rate: null,
    fee: 0,
    availability: "request",
    permittedSound: {
      level: "moderate",
      note: "Conversation and unamplified music; no speakers.",
    },
    music: "Prohibited",
    rules: [
      "Moderate conversation and unamplified music allowed; amplified music prohibited.",
      "Setup and cleanup must fit inside your rental time.",
      "No smoking or confetti.",
    ],
    food: "Prohibited",
    foodNote:
      "In-house catering required. Minimum spend and all fees are quoted by the host; no rental estimate available.",
    catering: "Prohibited",
    position: [29, 76],
  },
  {
    ...base,
    id: "community-hall",
    name: "Lakeside Gathering Hall",
    property: {
      ...grove,
      id: "lake",
      name: "Lakeside Commons",
      city: "Chicago",
      region: "Illinois, United States",
      neighborhood: "Uptown",
      address: "Sample location · North Broadway",
      operator: "Lakeside Commons team",
      parking: {
        type: "unknown",
        certainty: "unknown",
        description: "Parking details not provided · ask the host",
      },
    },
    type: "Community hall",
    description:
      "A flexible neighborhood hall for workshops, Bible study and other faith or community discussion groups, and family gatherings.",
    photos: [images.room, images.loft],
    seated: 80,
    standing: 100,
    area: 2100,
    distance: 2,
    amenities: ["Tables & chairs", "Wi-Fi"],
    rate: 85,
    fee: 40,
    availability: "request",
    food: "Unspecified",
    catering: "Unspecified",
    foodNote:
      "Food and catering policies unspecified. Ask the host before making plans.",
    noise: "Noise level unknown.",
    permittedSound: {
      level: "unknown",
      note: "Ask the host before planning sound or music.",
    },
    music: "Unspecified",
    rules: [
      "Sound and music permissions are unspecified; ask the host.",
      "Setup and cleanup must fit inside your rental time.",
      "No smoking or confetti.",
    ],
    position: [55, 50],
  },
];
export function hours(c: SearchCriteria) {
  return (
    (Number(c.end.split(":")[0]) * 60 +
      Number(c.end.split(":")[1]) -
      Number(c.start.split(":")[0]) * 60 -
      Number(c.start.split(":")[1])) /
    60
  );
}
export function total(s: Space, c: SearchCriteria) {
  return s.rate === null ? null : s.rate * hours(c) + s.fee;
}
export function availability(s: Space, c: SearchCriteria) {
  return c.date === s.unavailableDate || hours(c) < s.minimumHours
    ? "unavailable"
    : s.availability;
}
export const demoRepository: SpaceRepository = {
  async search(criteria, signal) {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(resolve, 350);
      signal?.addEventListener(
        "abort",
        () => {
          clearTimeout(timer);
          reject(new DOMException("Aborted", "AbortError"));
        },
        { once: true },
      );
    });
    if (new URLSearchParams(window.location.search).get("demoError") === "1")
      throw new Error("Demo catalog could not load.");
    const query = criteria.location.trim().toLowerCase();
    return spaces.filter((s) =>
      [
        s.property.city,
        s.property.neighborhood,
        s.property.region,
        s.property.city === "Austin" ? "78701 78702 78704" : "60640",
      ].some((v) => v.toLowerCase().includes(query)),
    );
  },
};
