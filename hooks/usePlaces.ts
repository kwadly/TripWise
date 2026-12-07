import { useEffect, useState } from "react";
import type { Point } from "@/lib/types";
import { useFetch } from "@/hooks/useFetch";
import { getCurrentLocation } from "@/services/locationService";
import { nearbyPlaces, searchPlaces } from "@/services/placeService";

export function useDebounced<T>(value: T, ms = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return debounced;
}

export function usePlaceSearch(query: string, { near, type }: { near?: Point | null; type?: string } = {}) {
  const term = useDebounced(query.trim());
  return useFetch(() => searchPlaces(term, near, type), [term, near?.latitude, near?.longitude, type], {
    enabled: term.length >= 2,
  });
}

export const useCurrentLocation = (enabled = true) => useFetch(getCurrentLocation, [], { enabled });

export const useNearbyPlaces = (near: Point | null | undefined) =>
  useFetch(() => nearbyPlaces(near!), [near?.latitude.toFixed(3), near?.longitude.toFixed(3)], { enabled: !!near });
