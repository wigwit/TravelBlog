"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import type { RecommendedPlace } from "@/data/places";
import { categoryLabels, mapCenter } from "@/data/places";

const categoryColors: Record<RecommendedPlace["category"], string> = {
  food: "#f59e0b",
  view: "#2563eb",
  culture: "#4f46e5",
  nature: "#0ea5e9",
  stay: "#eab308",
};

function makeIcon(category: RecommendedPlace["category"], selected: boolean) {
  const color = categoryColors[category];
  const size = selected ? 18 : 14;
  const anchor = size / 2;
  return L.divIcon({
    className: "custom-marker",
    html: `<span style="
      display:block;width:${size}px;height:${size}px;
      background:${color};border:2px solid white;
      border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.35);
      ${selected ? "outline:2px solid #facc15;outline-offset:1px;" : ""}
    "></span>`,
    iconSize: [size, size],
    iconAnchor: [anchor, anchor],
  });
}

function FlyToPlace({
  place,
  trigger,
}: {
  place: RecommendedPlace | null;
  trigger: number;
}) {
  const map = useMap();
  useEffect(() => {
    if (!place) return;
    map.flyTo([place.lat, place.lng], 15, { duration: 0.8 });
  }, [place, trigger, map]);
  return null;
}

function FitBoundsToPlaces({
  places,
  placeKey,
}: {
  places: RecommendedPlace[];
  placeKey: string;
}) {
  const map = useMap();
  useEffect(() => {
    if (places.length === 0) {
      map.flyTo([mapCenter.lat, mapCenter.lng], 12, { duration: 0.6 });
      return;
    }
    if (places.length === 1) {
      map.flyTo([places[0].lat, places[0].lng], 14, { duration: 0.6 });
      return;
    }
    const bounds = L.latLngBounds(
      places.map((p) => [p.lat, p.lng] as [number, number]),
    );
    map.flyToBounds(bounds, { padding: [48, 48], duration: 0.6, maxZoom: 14 });
  }, [placeKey, places, map]);
  return null;
}

type PlacesMapProps = {
  places: RecommendedPlace[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  /** Refit map when the filtered place set changes */
  fitBounds?: boolean;
};

export function PlacesMap({
  places,
  selectedId,
  onSelect,
  fitBounds = false,
}: PlacesMapProps) {
  const [flyTrigger, setFlyTrigger] = useState(0);
  const selected = useMemo(
    () => places.find((p) => p.id === selectedId) ?? null,
    [places, selectedId],
  );

  const placeKey = places.map((p) => p.id).join(",");

  useEffect(() => {
    if (selectedId) setFlyTrigger((n) => n + 1);
  }, [selectedId]);

  const icons = useMemo(() => {
    const cache = new Map<string, L.DivIcon>();
    return (category: RecommendedPlace["category"], isSelected: boolean) => {
      const key = `${category}-${isSelected}`;
      if (!cache.has(key)) cache.set(key, makeIcon(category, isSelected));
      return cache.get(key)!;
    };
  }, []);

  return (
    <MapContainer
      center={[mapCenter.lat, mapCenter.lng]}
      zoom={12}
      scrollWheelZoom
      className="h-full min-h-[320px] w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {fitBounds && !selectedId && (
        <FitBoundsToPlaces places={places} placeKey={placeKey} />
      )}
      <FlyToPlace place={selected} trigger={flyTrigger} />
      {places.map((place) => {
        const isSelected = place.id === selectedId;
        return (
          <Marker
            key={place.id}
            position={[place.lat, place.lng]}
            icon={icons(place.category, isSelected)}
            eventHandlers={{
              click: () => onSelect(place.id),
            }}
          >
            <Popup>
              <p className="font-semibold text-ink">{place.name}</p>
              <p className="mt-1 text-xs text-ink-muted">
                {categoryLabels[place.category]}
              </p>
              <p className="mt-2 text-sm">{place.blurb}</p>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
