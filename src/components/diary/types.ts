export type DiarySectionId = "before-going" | "places" | "stories" | "book";

export type DiarySection = {
  id: DiarySectionId;
  label: string;
  /** Tab button label */
  tab: string;
  /** Shorter label on very small screens (optional) */
  tabShort?: string;
};

export const diarySections: DiarySection[] = [
  { id: "before-going", label: "Before going", tab: "Before going", tabShort: "Before" },
  { id: "places", label: "Places", tab: "Places" },
  { id: "stories", label: "Stories", tab: "Stories" },
  {
    id: "book",
    label: "Book a tour with me",
    tab: "Book a tour with me",
    tabShort: "Book",
  },
];
