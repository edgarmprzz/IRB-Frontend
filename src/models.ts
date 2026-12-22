export type Availability = "instant" | "request" | "unavailable";
export type Policy =
  | "Allowed"
  | "Conditional"
  | "Approval required"
  | "Prohibited"
  | "Unspecified";
export interface Property {
  id: string;
  name: string;
  city: string;
  region: string;
  neighborhood: string;
  address: string;
  operator: string;
  description: string;
  timezone: string;
  amenities: string[];
  parking: {
    type: "dedicated" | "shared" | "nearby" | "unknown";
    certainty: "confirmed" | "estimated" | "unknown";
    count?: number;
    description: string;
  };
}
export interface Space {
  id: string;
  name: string;
  property: Property;
  type: string;
  description: string;
  photos: string[];
  seated: number;
  standing: number;
  area: number;
  distance: number;
  indoor: boolean;
  accessible: boolean;
  amenities: string[];
  rate: number | null;
  fee: number;
  securityDeposit: number;
  minimumHours: number;
  availability: Availability;
  unavailableDate?: string;
  food: Policy;
  catering: Policy;
  foodNote: string;
  noise: string;
  permittedSound: {
    level: "conversation" | "moderate" | "amplified" | "unknown";
    note: string;
  };
  music: Policy;
  rules: string[];
  cancellation: string;
  position: [number, number];
}
export interface SearchCriteria {
  location: string;
  date: string;
  start: string;
  end: string;
  attendees: number;
  occasion: string;
}
export interface Filters {
  maxPrice: string;
  type: string;
  access: boolean;
  food: boolean;
  instant: boolean;
  sound: "" | Space["permittedSound"]["level"];
  parking: string;
  keyword: string;
  radius: number;
}
export interface SpaceRepository {
  search(criteria: SearchCriteria, signal?: AbortSignal): Promise<Space[]>;
}
