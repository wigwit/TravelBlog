export type TravelStory = {
  id: string;
  title: string;
  /** e.g. "March 2025" */
  date: string;
  teaser: string;
  paragraphs: string[];
};

/** Edit or add your travel stories here */
export const travelStories: TravelStory[] = [
  {
    id: "rainy-market",
    title: "Wrong umbrella, right alley",
    date: "March 2025",
    teaser: "Four strangers, one typhoon warning, and a breakfast I still think about.",
    paragraphs: [
      "They wanted the famous market from a listicle. I took them one block east instead, because the covered alley keeps you dry and the stalls don't care about influencer hours.",
      "We ate standing up. Nobody spoke much English; nobody needed to. One of them said it felt like being invited into someone's routine, not a performance.",
      "That's the walk I keep repeating when the forecast says rain.",
    ],
  },
  {
    id: "late-train",
    title: "The 11:47 train home",
    date: "January 2025",
    teaser: "What I learned after missing the last convenient line by three minutes.",
    paragraphs: [
      "I had timed everything for a family with two kids and one stroller. We stayed ten minutes too long for photos at the shrine steps.",
      "The platform wasn't angry — just empty in that specific way that tells you the day is done. We took a taxi for the last leg. Expensive, but the kids were asleep by the second light.",
      "Now I build every evening tour backward from last train, not from sunset.",
    ],
  },
  {
    id: "quiet-temple",
    title: "Tuesday at the neighborhood temple",
    date: "November 2024",
    teaser: "No crowd, one gardener, and a question about shoes I finally understood.",
    paragraphs: [
      "A guest asked why locals seem to move slower near the gate. I don't have a poetic answer — it's practical. You're adjusting sound, pace, and where your eyes go.",
      "We watched an older man rinse his hands without performing for anyone. My guest later said that was the most 'local' ten minutes of the trip, and we hadn't bought anything.",
    ],
  },
];
