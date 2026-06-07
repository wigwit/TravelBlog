export type TravelTip = {
  id: string;
  title: string;
  items: { label: string; value: string; href?: string }[];
};

/** Practical local setup info visitors need before they land */
export const travelTips: TravelTip[] = [
  {
    id: "emergency",
    title: "Emergency & safety",
    items: [
      { label: "Police", value: "110" },
      { label: "Ambulance / fire", value: "119" },
      { label: "Tourist hotline (example)", value: "+81 50-3816-2787" },
    ],
  },
  {
    id: "connectivity",
    title: "Phone & internet",
    items: [
      {
        label: "eSIM providers I recommend",
        value: "Airalo, Ubigi — buy before you fly",
      },
      {
        label: "Pocket WiFi pickup",
        value: "Airport arrivals hall, counters 3–7",
      },
      { label: "Public WiFi", value: "Look for “Free_WiFi” at stations & konbini" },
    ],
  },
  {
    id: "money",
    title: "Money & transport",
    items: [
      { label: "ATMs that accept foreign cards", value: "7-Eleven, Japan Post" },
      { label: "Transit card", value: "Get a Suica/PASMO at any station machine" },
      {
        label: "Taxi app",
        value: "GO Taxi",
        href: "https://go.goinc.jp/",
      },
    ],
  },
  {
    id: "customs",
    title: "Quick etiquette",
    items: [
      { label: "Trash", value: "Carry a small bag — few public bins" },
      { label: "Trains", value: "Quiet cars; no phone calls" },
      { label: "Tipping", value: "Not expected; can offend if forced" },
    ],
  },
];
