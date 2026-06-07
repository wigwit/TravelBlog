export type RecommendedPlace = {
  id: string;
  name: string;
  category: "food" | "view" | "culture" | "nature" | "stay";
  lat: number;
  lng: number;
  blurb: string;
  /** Optional: link to your full blog post about this spot */
  postUrl?: string;
};

/** Map center — set to your main service area */
export const mapCenter = { lat: 35.6762, lng: 139.6503 };

export const recommendedPlaces: RecommendedPlace[] = [
  {
    id: "1",
    name: "Morning Market Alley",
    category: "food",
    lat: 35.712,
    lng: 139.774,
    blurb: "Best street breakfast before 9am. Cash only at most stalls.",
  },
  {
    id: "2",
    name: "Sunset Viewpoint",
    category: "view",
    lat: 35.658,
    lng: 139.701,
    blurb: "Arrive 45 minutes before sunset. Weekdays are quieter.",
  },
  {
    id: "3",
    name: "Neighborhood Temple",
    category: "culture",
    lat: 35.689,
    lng: 139.692,
    blurb: "Free entry. Remove shoes at the inner gate. Photography allowed outside only.",
  },
];

export const categoryLabels: Record<RecommendedPlace["category"], string> = {
  food: "Food",
  view: "Viewpoint",
  culture: "Culture",
  nature: "Nature",
  stay: "Stay",
};
