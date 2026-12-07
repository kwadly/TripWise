import { useLocalSearchParams } from "expo-router";
import { useFetch } from "@/hooks/useFetch";
import { refresh } from "@/hooks/useRefreshStore";
import { deleteTrip, getTrip, listTrips } from "@/services/tripService";

export const useTrips = () => useFetch(listTrips, [], { refreshOn: ["trips"] });

export const useTrip = (id: string | undefined) =>
  useFetch(() => getTrip(id!), [id], { enabled: !!id, refreshOn: ["trips"] });

export const useTripId = () => useLocalSearchParams<{ id: string }>().id;

export const useCurrentTrip = () => useTrip(useTripId());

export async function removeTrip(id: string) {
  await deleteTrip(id);
  refresh("trips");
}
