import { useMemo, useState } from "react";
import { formatDayChip, tripDays } from "@/lib/dates";
import type { Point } from "@/lib/types";
import { routeLegs } from "@/services/placeService";
import { useFetch } from "@/hooks/useFetch";
import { useItineraryActions, useItineraryItems } from "@/hooks/useItinerary";
import { useNearbyPlaces } from "@/hooks/usePlaces";
import { useCurrentTrip, useTripId } from "@/hooks/useTrips";
import type { ItineraryDay } from "@/features/khaled-itinerary/types";

export function useDayRoute(points: Point[]) {
  const key = points.map((p) => `${p.latitude.toFixed(5)},${p.longitude.toFixed(5)}`).join("|");
  const route = useFetch(() => routeLegs(points), [key], { enabled: points.length >= 2 });
  return { legs: route.data, loading: route.loading && points.length >= 2, error: route.error };
}

export function useItineraryView() {
  const tripId = useTripId();
  const trip = useCurrentTrip();
  const items = useItineraryItems(tripId);
  const actions = useItineraryActions(tripId);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showRecommended, setShowRecommended] = useState(true);

  const days: ItineraryDay[] = useMemo(() => {
    if (!trip.data) return [];
    return tripDays(trip.data.start_date, trip.data.end_date).map((date) => ({
      date,
      chip: formatDayChip(date),
      title: formatDayChip(date),
      items: (items.data ?? []).filter((i) => i.day === date),
    }));
  }, [trip.data, items.data]);

  const center = trip.data?.latitude != null && trip.data.longitude != null
    ? { latitude: trip.data.latitude, longitude: trip.data.longitude }
    : null;
  const nearby = useNearbyPlaces(center);
  const addedIds = new Set(items.data?.map((i) => i.place_id));

  return {
    tripId,
    days,
    loading: trip.loading || items.loading,
    error: trip.error ?? items.error,
    retry: () => {
      trip.reload();
      items.reload();
    },
    expanded: expanded ?? days[0]?.date ?? null,
    setExpanded,
    showRecommended,
    toggleRecommended: () => setShowRecommended((v) => !v),
    recommended: (nearby.data ?? []).filter((p) => !addedIds.has(p.id)),
    recommendedLoading: nearby.loading,
    addPlace: actions.add,
    removeItem: actions.remove,
  };
}
