export type StoryHighlight = {
  year: string;
  title: string;
  description: string;
};

export const guideStory = {
  headline: "Ten years showing visitors the city I grew up in",
  intro:
    "I started as a backpacker who got lost on day one — and fell in love with the chaos. Now I design half-day and full-day walks for travelers who want stories, not just selfies.",
  photoUrl:
    "https://images.unsplash.com/photo-1529156069898-ac326ed4a8c8?w=800&q=80",
  highlights: [
    {
      year: "2014",
      title: "Moved here & learned the hard way",
      description:
        "First month: wrong train, no data, rain. That frustration became my checklist for every guest I guide today.",
    },
    {
      year: "2018",
      title: "Licensed local guide",
      description:
        "Formal training in history, accessibility, and group safety. I still prefer small groups (max 6).",
    },
    {
      year: "2023",
      title: "500+ tours & counting",
      description:
        "Food walks, night photography routes, family-friendly days. Repeat clients are my best metric.",
    },
  ] satisfies StoryHighlight[],
  credentials: [
    "Licensed tour guide",
    "First aid certified",
    "Fluent in English & [your language]",
    "Insured for commercial guiding",
  ],
};
