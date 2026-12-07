import { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { useProfile } from "@/hooks/useAuth";
import { useGuides } from "@/features/mohammed-guide/hooks/useGuides";
import { useVisitedCountries } from "@/features/aya-travel-map/hooks/useVisitedCountries";

export const USER_TABS = ["Guides", "Countries"] as const;
export type UserTab = (typeof USER_TABS)[number];

export function useUserProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const profile = useProfile(id);
  const guides = useGuides(id);
  const countries = useVisitedCountries(id);
  const [tab, setTab] = useState<UserTab>("Guides");
  return { profile, guides, countries, tab, setTab };
}
