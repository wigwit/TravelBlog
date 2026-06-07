"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import {
  categoryLabels,
  recommendedPlaces,
  type RecommendedPlace,
} from "@/data/places";

const PlacesMap = dynamic(
  () => import("@/components/PlacesMap").then((m) => m.PlacesMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] items-center justify-center font-hand text-lg text-ink-muted">
        opening map…
      </div>
    ),
  },
);

type CategoryFilter = "all" | RecommendedPlace["category"];

const categoryOrder: RecommendedPlace["category"][] = [
  "food",
  "view",
  "culture",
  "nature",
  "stay",
];

const categoryChip: Record<
  RecommendedPlace["category"],
  { active: string; idle: string; dot: string }
> = {
  food: {
    active: "border-amber-500 bg-amber-100 text-amber-900 ring-1 ring-amber-400/50",
    idle: "border-amber-300/60 bg-paper text-amber-800 hover:bg-amber-50",
    dot: "bg-amber-500",
  },
  view: {
    active: "border-accent-blue bg-tab-idle text-accent-blue-deep ring-1 ring-accent-blue/40",
    idle: "border-accent-blue/30 bg-paper text-accent-blue-deep hover:bg-tab-idle/60",
    dot: "bg-accent-blue",
  },
  culture: {
    active: "border-indigo-500 bg-indigo-100 text-indigo-900 ring-1 ring-indigo-400/50",
    idle: "border-indigo-300/60 bg-paper text-indigo-800 hover:bg-indigo-50",
    dot: "bg-indigo-500",
  },
  nature: {
    active: "border-sky-500 bg-sky-100 text-sky-900 ring-1 ring-sky-400/50",
    idle: "border-sky-300/60 bg-paper text-sky-800 hover:bg-sky-50",
    dot: "bg-sky-500",
  },
  stay: {
    active: "border-yellow-500 bg-yellow-100 text-yellow-900 ring-1 ring-yellow-400/50",
    idle: "border-yellow-400/60 bg-paper text-yellow-800 hover:bg-yellow-50",
    dot: "bg-yellow-500",
  },
};

export function PlacesContent() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredPlaces = useMemo(() => {
    if (category === "all") return recommendedPlaces;
    return recommendedPlaces.filter((p) => p.category === category);
  }, [category]);

  const selected = filteredPlaces.find((p) => p.id === selectedId) ?? null;

  const handleCategoryChange = (next: CategoryFilter) => {
    setCategory(next);
    setSelectedId((current) => {
      if (!current) return null;
      if (next === "all") return current;
      const stillVisible = recommendedPlaces.some(
        (p) => p.id === current && p.category === next,
      );
      return stillVisible ? current : null;
    });
  };

  return (
    <div className="space-y-5 pb-4">
      <p className="diary-note -mt-2">
        Explore the map — filter by tag, then tap a pin or name below.
      </p>

      <div>
        <p className="mb-2 font-hand text-sm text-ink-faint">Filter by tag</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Place categories">
          <FilterChip
            label="All"
            active={category === "all"}
            onClick={() => handleCategoryChange("all")}
            className={
              category === "all"
                ? "border-ink/30 bg-ink text-paper ring-1 ring-ink/20"
                : "border-ink/15 bg-paper text-ink-muted hover:bg-tab-idle/50"
            }
          />
          {categoryOrder.map((cat) => (
            <FilterChip
              key={cat}
              label={categoryLabels[cat]}
              active={category === cat}
              onClick={() => handleCategoryChange(cat)}
              dotClass={categoryChip[cat].dot}
              className={
                category === cat ? categoryChip[cat].active : categoryChip[cat].idle
              }
            />
          ))}
        </div>
      </div>

      <div className="overflow-hidden border-2 border-accent-blue/25 shadow-page">
        <PlacesMap
          places={filteredPlaces}
          selectedId={selectedId}
          onSelect={setSelectedId}
          fitBounds
        />
      </div>

      {filteredPlaces.length === 0 ? (
        <p className="journal-card font-diary text-sm text-ink-muted">
          No places in this category yet — try another tag or add spots in{" "}
          <code className="text-xs">src/data/places.ts</code>.
        </p>
      ) : (
        <ul className="space-y-2" role="list">
          {filteredPlaces.map((place) => {
            const active = place.id === selectedId;
            return (
              <li key={place.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(place.id)}
                  className={`journal-card flex w-full items-start gap-3 text-left transition ${
                    active
                      ? "ring-2 ring-accent-yellow border-accent-blue/30"
                      : "hover:ring-2 hover:ring-accent-yellow/60"
                  }`}
                >
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${categoryChip[place.category].dot}`}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1">
                    <span className="font-hand text-lg text-ink">{place.name}</span>
                    <span className="ml-2 font-hand text-sm text-ink-faint">
                      {categoryLabels[place.category]}
                    </span>
                    <p className="mt-0.5 font-diary text-sm leading-relaxed text-ink-muted">
                      {place.blurb}
                    </p>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {selected && (
        <div className="journal-card border-l-4 border-l-accent-yellow">
          <p className="font-hand text-sm text-ink-faint">
            {categoryLabels[selected.category]}
          </p>
          <h3 className="font-hand text-2xl text-ink">{selected.name}</h3>
          <p className="mt-2 font-diary text-sm leading-relaxed text-ink-muted">
            {selected.blurb}
          </p>
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
  className,
  dotClass,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  className: string;
  dotClass?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-hand text-sm transition ${className}`}
    >
      {dotClass && (
        <span className={`h-2 w-2 rounded-full ${dotClass}`} aria-hidden />
      )}
      {label}
    </button>
  );
}
