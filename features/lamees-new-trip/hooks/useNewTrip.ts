import { useLocalSearchParams } from "expo-router";
import type { Place, Point } from "@/lib/types";

export type NewTripParams = { destination: string; lat?: string; lng?: string; start?: string; end?: string };

export function useNewTripParams() {
  const params = useLocalSearchParams<NewTripParams>();
  const location: Point | null =
    params.lat && params.lng ? { latitude: Number(params.lat), longitude: Number(params.lng) } : null;
  return { ...params, location };
}

export function useFinishTrip() {
  const params = useNewTripParams();

  async function finish(highlights: Place[]): Promise<{ id: string }> {
    throw new Error(`Saving trips isn't connected yet (${highlights.length} highlights picked)`);
  }

  return { params, finish, saving: false };
}
