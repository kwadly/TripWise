import { useState } from "react";
import { notify } from "@/components/ui/notify";
import { errorMessage } from "@/lib/errors";
import type { Place } from "@/lib/types";
import { useFetch } from "@/hooks/useFetch";
import { refresh } from "@/hooks/useRefreshStore";
import { addItem, listItems, removeItem } from "@/services/itineraryService";

export const useItineraryItems = (tripId: string | undefined) =>
  useFetch(() => listItems(tripId!), [tripId], { enabled: !!tripId, refreshOn: ["itinerary"] });

export function useItineraryActions(tripId?: string) {
  const [adding, setAdding] = useState(false);

  async function add(day: string, place: Place, target = tripId) {
    try {
      setAdding(true);
      await addItem(target!, day, place);
      refresh("itinerary", "trips");
      return true;
    } catch (e) {
      notify("Couldn't add place", errorMessage(e));
      return false;
    } finally {
      setAdding(false);
    }
  }

  async function remove(id: string) {
    try {
      await removeItem(id);
      refresh("itinerary", "trips");
    } catch (e) {
      notify("Couldn't remove place", errorMessage(e));
    }
  }

  return { add, remove, adding };
}
