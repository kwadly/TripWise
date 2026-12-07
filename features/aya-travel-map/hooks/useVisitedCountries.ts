import { notify } from "@/components/ui/notify";
import { useFetch } from "@/hooks/useFetch";
import type { VisitedCountry } from "@/lib/types";

export const useVisitedCountries = (userId: string | undefined) => useFetch(async () => [] as VisitedCountry[], [userId]);

export function useMyVisitedCountries() {
  const visited = useVisitedCountries(undefined);
  const codes = new Set<string>();

  const toggle = (_code: string, name: string, _onAdded?: (c: VisitedCountry) => void) =>
    notify("Not connected yet", `Saving ${name} isn't connected yet.`);

  return { visited, codes, toggle, adding: undefined as string | undefined };
}
