"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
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
      <div className="flex h-[360px] items-center justify-center rounded-xl bg-sand-100 text-forest-700">
        Loading map…
      </div>
    ),
  },
);

const categoryBadge: Record<RecommendedPlace["category"], string> = {
  food: "bg-orange-100 text-orange-800",
  view: "bg-emerald-100 text-emerald-800",
  culture: "bg-purple-100 text-purple-800",
  nature: "bg-green-100 text-green-800",
  stay: "bg-amber-100 text-amber-800",
};

export function RecommendedMapSection() {
  const [selectedId, setSelectedId] = useState<string | null>(
    recommendedPlaces[0]?.id ?? null,
  );

  return (
    <section id="map" className="scroll-mt-20 border-t border-sand-200 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="section-heading">Places I recommend</h2>
        <p className="section-sub">
          Tap a bookmark to fly the map there. Add your own spots in{" "}
          <code className="rounded bg-sand-100 px-1.5 py-0.5 text-sm">
            src/data/places.ts
          </code>
          .
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="overflow-hidden rounded-2xl border border-sand-200 shadow-md">
            <PlacesMap
              places={recommendedPlaces}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </div>

          <ul className="flex flex-col gap-3" role="list">
            {recommendedPlaces.map((place) => {
              const active = place.id === selectedId;
              return (
                <li key={place.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(place.id)}
                    className={`card w-full text-left transition ${
                      active
                        ? "border-terracotta-500/40 ring-2 ring-terracotta-500/30"
                        : "hover:border-sand-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-forest-900">
                        {place.name}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${categoryBadge[place.category]}`}
                      >
                        {categoryLabels[place.category]}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-forest-700/80">
                      {place.blurb}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-6 text-sm text-forest-700/60">
          Legend: colored dots match categories on the map. Uses OpenStreetMap —
          no API key required.
        </p>
      </div>
    </section>
  );
}
