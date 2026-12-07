import { useState } from "react";
import type { Place, Point } from "@/lib/types";
import { useCurrentLocation, useNearbyPlaces, usePlaceSearch } from "@/hooks/usePlaces";
import { useSavedPlaces } from "@/hooks/useSavedPlaces";
import { useGuides } from "@/features/mohammed-guide/hooks/useGuides";
import type { Category } from "@/features/khaled-explore/types";

export const CATEGORIES: Category[] = [
  { id: "restaurants", label: "Restaurants", emoji: "🍽️", query: "restaurants", type: "restaurant" },
  { id: "attractions", label: "Attractions", emoji: "📍", query: "attractions", type: "tourist_attraction" },
  { id: "cafes", label: "Cafes", emoji: "☕", query: "cafes", type: "cafe" },
  { id: "photo", label: "Photo spots", emoji: "📷", query: "best photo spots" },
];

export type ExploreTarget = { destination: string; near: Point | null; tripId?: string };

export function useExplore({ destination, near, tripId }: ExploreTarget) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | null>(null);
  const [useLocation, setUseLocation] = useState(false);
  const [selected, setSelected] = useState<Place | null>(null);

  const term = category ? `${category.query} in ${destination}` : !near && destination && query.trim() ? `${query} in ${destination}` : query;
  const results = usePlaceSearch(term, { near, type: category?.type });
  const attractions = usePlaceSearch(destination ? `top sights in ${destination}` : "", { near });
  const location = useCurrentLocation(useLocation);
  const nearby = useNearbyPlaces(location.data);
  const guides = useGuides();
  const saved = useSavedPlaces();

  return {
    tripId,
    destination,
    query,
    setQuery: (q: string) => {
      setCategory(null);
      setQuery(q);
    },
    category,
    pickCategory: (c: Category) => {
      setQuery("");
      setCategory(category?.id === c.id ? null : c);
    },
    searching: !!category || query.trim().length >= 2,
    results,
    attractions,
    nearMe: {
      enabled: useLocation,
      enable: () => setUseLocation(true),
      locating: location.loading,
      error: location.error ?? nearby.error,
      places: nearby.data,
      loading: nearby.loading && !!location.data,
      retry: () => (location.error ? location.reload() : nearby.reload()),
    },
    guides: (guides.data ?? []).filter((g) => tripId || matches(g.destination, destination)).slice(0, 4),
    saved,
    selected,
    select: setSelected,
  };
}

const matches = (a: string, b: string) => {
  const [x, y] = [a.toLowerCase(), b.toLowerCase()];
  return !!y && (x.includes(y) || y.includes(x.split(",")[0].trim()));
};
