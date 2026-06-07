"use client";

import { useState } from "react";
import { travelStories, type TravelStory } from "@/data/stories";
import { PostageStamp } from "./PostageStamp";
import { WaveDivider } from "./WaveDivider";

export function StoriesContent() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = travelStories.find((s) => s.id === selectedId) ?? null;

  if (!selected) {
    return (
      <div className="space-y-4 pb-4">
        <p className="diary-note -mt-2">
          Notes from the road — pick a story to read the full page.
        </p>

        <ul className="space-y-3" role="list">
          {travelStories.map((story) => (
            <li key={story.id}>
              <StoryCard
                story={story}
                onOpen={() => setSelectedId(story.id)}
              />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <article className="space-y-5 pb-4">
      <button
        type="button"
        onClick={() => setSelectedId(null)}
        className="font-hand text-lg text-accent-blue-deep underline decoration-dotted decoration-accent-yellow underline-offset-4 hover:text-accent-blue"
      >
        ← all stories
      </button>

      <header>
        <PostageStamp>
          <span className="block text-xs uppercase tracking-widest text-ink-faint/80">
            posted
          </span>
          {selected.date}
        </PostageStamp>
        <h3 className="mt-4 font-hand text-3xl leading-snug text-ink">
          {selected.title}
        </h3>
      </header>

      <WaveDivider />

      <div className="space-y-4">
        {selected.paragraphs.map((para) => (
          <p
            key={para.slice(0, 24)}
            className="diary-note text-base leading-loose"
          >
            {para}
          </p>
        ))}
      </div>
    </article>
  );
}

function StoryCard({
  story,
  onOpen,
}: {
  story: TravelStory;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="journal-card w-full text-left transition hover:ring-2 hover:ring-accent-yellow/80"
    >
      <PostageStamp className="mb-2">{story.date}</PostageStamp>
      <h4 className="font-hand text-xl text-ink">{story.title}</h4>
      <p className="mt-2 font-diary text-sm leading-relaxed text-ink-muted">
        {story.teaser}
      </p>
      <p className="mt-2 font-hand text-sm text-accent-blue-deep">read →</p>
    </button>
  );
}
