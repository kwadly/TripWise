import { create } from "zustand";

export type DataKey = "trips" | "itinerary" | "expenses" | "saved" | "guides" | "profile" | "visited";

type RefreshState = {
  versions: Record<DataKey, number>;
  refresh: (...keys: DataKey[]) => void;
};

export const useRefreshStore = create<RefreshState>((set) => ({
  versions: { trips: 0, itinerary: 0, expenses: 0, saved: 0, guides: 0, profile: 0, visited: 0 },
  refresh: (...keys) =>
    set((state) => {
      const versions = { ...state.versions };
      keys.forEach((key) => (versions[key] += 1));
      return { versions };
    }),
}));

export const refresh = (...keys: DataKey[]) => useRefreshStore.getState().refresh(...keys);
