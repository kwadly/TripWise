import { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { tripDays } from "@/lib/dates";
import type { Place, Point } from "@/lib/types";
import { refresh } from "@/hooks/useRefreshStore";
import { createTrip } from "@/services/tripService";

export type NewTripParams = {
  destination: string;
  lat?: string;
  lng?: string;
  start?: string;
  end?: string;
};

export function useNewTripParams() {
  const params = useLocalSearchParams<NewTripParams>();
  const location: Point | null =
    params.lat && params.lng
      ? {
          latitude: Number(params.lat),
          longitude: Number(params.lng),
        }
      : null;

  return { ...params, location };
}

export function useFinishTrip() {
  const params = useNewTripParams();
  const [saving, setSaving] = useState(false);

  async function finish(highlights: Place[]) {
    try {
      setSaving(true);

      const trip = await createTrip({
        destination: params.destination,
        startDate: params.start!,
        endDate: params.end!,
        location: params.location,
        highlights,
        days: tripDays(params.start!, params.end!),
      });

      refresh("trips");
      return trip;
    } finally {
      setSaving(false);
    }
  }

  return { params, finish, saving };
}