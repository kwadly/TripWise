
import { notify } from "@/components/ui/notify";
import { errorMessage } from "@/lib/errors";
import type { Place } from "@/lib/types";
import { useFetch } from "@/hooks/useFetch";
import { refresh } from "@/hooks/useRefreshStore";
import { listSaved, savePlace, unsavePlace } from "@/services/savedPlaceService";

export function useSavedPlaces() {
  const saved = useFetch(listSaved, [], { refreshOn: ["saved"] });
  const savedIds = new Set(saved.data?.map((p) => p.place_id));

  async function toggle(place: Place) {
    try {
      if (savedIds.has(place.id)) await unsavePlace(place.id);
      else await savePlace(place);
      refresh("saved");
    } catch (e) {
      notify("Couldn't update saved places", errorMessage(e));
    }
  }

  return { ...saved, isSaved: (id: string) => savedIds.has(id), toggle };
}
