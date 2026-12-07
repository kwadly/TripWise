import { notify } from "@/components/ui/notify";
import type { Place, SavedPlace } from "@/lib/types";
import { useFetch } from "@/hooks/useFetch";

export function useSavedPlaces() {
  const saved = useFetch(async () => [] as SavedPlace[], []);

  const toggle = (place: Place) => notify("Not connected yet", `Saving ${place.name} isn't connected yet.`);

  return { ...saved, isSaved: (_id: string) => false, toggle };
}
